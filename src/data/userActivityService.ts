import { 
  db, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  doc, 
  setDoc, 
  getDoc 
} from "../firebase";

export interface StudentActivity {
  id?: string;
  userId: string;
  studentName: string;
  studentEmail: string;
  college: string;
  program?: string;
  batch?: string;
  type: "assessment" | "practice" | "coding" | "interview" | "challenge";
  title: string;
  category?: string;
  score: number; // 0 - 100
  totalQuestions?: number;
  correctCount?: number;
  timeSpent?: string;
  details?: Record<string, any>;
  completedAt?: string; // ISO string
}

function getLocalActivities(userId: string): StudentActivity[] {
  try {
    const raw = localStorage.getItem(`doap_activities_${userId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalActivities(userId: string, acts: StudentActivity[]) {
  try {
    localStorage.setItem(`doap_activities_${userId}`, JSON.stringify(acts));
  } catch {}
}

/**
 * Saves a student activity permanently to Cloud Firestore
 * and updates user readinessScore, testsCompleted, questionsSolved, and XP.
 */
export async function recordStudentActivity(
  activity: Omit<StudentActivity, "id">,
  onProfileUpdated?: (updated: Record<string, any>) => void
): Promise<string> {
  const completedAt = activity.completedAt || new Date().toISOString();
  const fullActivity: StudentActivity = {
    ...activity,
    completedAt,
  };

  // 1. Save to local storage cache immediately for instantaneous UI updates
  const localList = getLocalActivities(activity.userId);
  const updatedLocal = [fullActivity, ...localList];
  saveLocalActivities(activity.userId, updatedLocal);

  let docId = `act_${Date.now()}`;

  // 2. Save to Cloud Firestore Subcollection: /users/{userId}/activities
  try {
    const actCollRef = collection(db, "users", activity.userId, "activities");
    const docRef = await addDoc(actCollRef, {
      ...fullActivity,
      createdAt: new Date().toISOString(),
    });
    docId = docRef.id;
    fullActivity.id = docId;
  } catch (err) {
    console.warn("Failed to write activity to Firestore subcollection:", err);
  }

  // 3. If Assessment or Challenge, also save to top-level collection for College/Admin analytics
  if (activity.type === "assessment" || activity.type === "challenge") {
    try {
      const subCollRef = collection(db, "assessments_submissions");
      await addDoc(subCollRef, {
        userId: activity.userId,
        studentName: activity.studentName,
        studentEmail: activity.studentEmail,
        college: activity.college,
        program: activity.program || "",
        batch: activity.batch || "",
        assessmentTitle: activity.title,
        type: activity.type,
        score: activity.score,
        totalQuestions: activity.totalQuestions || 0,
        correctCount: activity.correctCount || 0,
        submittedAt: completedAt,
      });
    } catch (err) {
      console.warn("Failed to record top-level assessment submission:", err);
    }
  }

  // 4. Update Student Profile Stats in Firestore (/users/{userId})
  try {
    const userDocRef = doc(db, "users", activity.userId);
    const snap = await getDoc(userDocRef);
    const currentData = snap.exists() ? snap.data() : {};

    const prevTests = Number(currentData.testsCompleted || 0);
    const prevQuestions = Number(currentData.questionsSolved || 0);
    const prevInterviews = Number(currentData.interviewsCompleted || 0);
    const prevXp = Number(currentData.xp || 0);
    const prevScore = Number(currentData.readinessScore || 0);

    const isTest = activity.type === "assessment" || activity.type === "challenge";
    const isInterview = activity.type === "interview";
    const isCoding = activity.type === "coding";

    const newTests = isTest ? prevTests + 1 : prevTests;
    const newQuestions = prevQuestions + (activity.totalQuestions || (isCoding ? 1 : 0));
    const newInterviews = isInterview ? prevInterviews + 1 : prevInterviews;
    
    // Earn XP: Assessment/Challenge = 50xp, Coding = 25xp, Interview = 40xp, Practice = 15xp
    const gainedXp = isTest ? 50 : isInterview ? 40 : isCoding ? 25 : 15;
    const newXp = prevXp + gainedXp;

    // Recalculate Readiness Score: Weighted moving average
    let newReadiness = prevScore;
    if (activity.score > 0) {
      if (prevScore === 0) {
        newReadiness = Math.round(activity.score);
      } else {
        newReadiness = Math.round(prevScore * 0.7 + activity.score * 0.3);
      }
    }

    const updates = {
      testsCompleted: newTests,
      questionsSolved: newQuestions,
      interviewsCompleted: newInterviews,
      readinessScore: newReadiness,
      xp: newXp,
      streak: Math.max(1, Number(currentData.streak || 1)),
      lastActive: completedAt,
    };

    await setDoc(userDocRef, updates, { merge: true });

    if (onProfileUpdated) {
      onProfileUpdated(updates);
    }
  } catch (err) {
    console.warn("Failed to update user profile metrics:", err);
  }

  // Trigger global event so all components reactively update
  window.dispatchEvent(new CustomEvent("doap_activity_recorded", { detail: fullActivity }));

  return docId;
}

/**
 * Loads all real student activities from Cloud Firestore
 */
export async function getStudentActivities(userId: string): Promise<StudentActivity[]> {
  if (!userId) return [];

  // Try fetching from Cloud Firestore
  try {
    const actCollRef = collection(db, "users", userId, "activities");
    const q = query(actCollRef, orderBy("completedAt", "desc"));
    const snap = await getDocs(q);

    // Cloud Firestore is the authoritative source of truth
    const list: StudentActivity[] = [];
    snap.forEach((d) => {
      list.push({ id: d.id, ...(d.data() as Omit<StudentActivity, "id">) });
    });
    // Immediately synchronize local storage cache with Firestore (clears stale cache if Firestore is empty)
    saveLocalActivities(userId, list);
    return list;
  } catch (err) {
    console.warn("Error fetching activities from Firestore, checking local cache:", err);
    // Fallback to local storage cache only if offline or network error
    return getLocalActivities(userId);
  }
}

export function clearLocalActivities(userId: string) {
  try {
    localStorage.removeItem(`doap_activities_${userId}`);
  } catch {}
}

/**
 * Admin view: Fetch all real student submissions across the college
 */
export async function getCollegeSubmissions(collegeFilter?: string): Promise<any[]> {
  try {
    const subCollRef = collection(db, "assessments_submissions");
    let q = query(subCollRef, orderBy("submittedAt", "desc"));
    
    if (collegeFilter) {
      q = query(subCollRef, where("college", "==", collegeFilter), orderBy("submittedAt", "desc"));
    }

    const snap = await getDocs(q);
    const list: any[] = [];
    snap.forEach((d) => {
      list.push({ id: d.id, ...d.data() });
    });
    return list;
  } catch (err) {
    console.warn("Error fetching college submissions:", err);
    return [];
  }
}
