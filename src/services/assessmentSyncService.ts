import { 
  db, 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  getDocs, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from "../firebase";
import { recordStudentActivity } from "../data/userActivityService";

export interface AssessmentQuestion {
  id: string;
  text: string;
  options: string[];
  correct: number; // Index 0-3
  explanation?: string;
  subject?: string;
}

export interface AssessmentItem {
  id: string;
  name: string;
  type: string;
  questions: number;
  duration: number; // minutes
  attempts: number;
  avgScore: number;
  status: "published" | "draft" | "archived";
  proctored: boolean;
  permissions?: {
    camera: boolean;
    microphone: boolean;
    fullscreen: boolean;
    tabs: boolean;
    focus: boolean;
    confidence: boolean;
  };
  questionsList?: AssessmentQuestion[];
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
}

export const DEFAULT_ASSESSMENTS: AssessmentItem[] = [];

const LOCAL_STORAGE_KEY = "doap_admin_assessments_v3";

export function getCachedAssessments(): AssessmentItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("Error reading cached assessments:", e);
  }
  return [];
}

export function cacheAssessments(items: AssessmentItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

/**
 * Real-time listener for assessments collection.
 * Invokes callback whenever an admin creates, edits, publishes or deletes an assessment.
 * Works seamlessly for both Admin and Student platforms!
 */
export function subscribeAssessments(callback: (assessments: AssessmentItem[]) => void): () => void {
  try {
    const collRef = collection(db, "assessments");
    const unsubscribe = onSnapshot(collRef, (snapshot) => {
      if (snapshot.empty) {
        // If Firestore is empty, seed defaults
        callback(getCachedAssessments());
      } else {
        const list: AssessmentItem[] = [];
        snapshot.forEach((d) => {
          list.push({ id: d.id, ...d.data() } as AssessmentItem);
        });
        cacheAssessments(list);
        callback(list);
      }
    }, (error) => {
      console.warn("Firestore assessment subscription error, falling back to cache:", error);
      callback(getCachedAssessments());
    });
    return unsubscribe;
  } catch (err) {
    console.warn("Could not setup Firestore assessment listener:", err);
    callback(getCachedAssessments());
    return () => {};
  }
}

/**
 * Saves or updates an assessment in Cloud Firestore and local cache.
 */
export async function saveAssessmentToFirestore(assessment: AssessmentItem): Promise<void> {
  const itemToSave = {
    ...assessment,
    updatedAt: new Date().toISOString(),
    status: assessment.status || "published"
  };

  // Update local cache immediately
  const current = getCachedAssessments();
  const exists = current.some(a => a.id === assessment.id);
  const updated = exists ? current.map(a => a.id === assessment.id ? itemToSave : a) : [itemToSave, ...current];
  cacheAssessments(updated);

  // Sync to Cloud Firestore
  try {
    const docRef = doc(db, "assessments", assessment.id);
    await setDoc(docRef, itemToSave, { merge: true });
  } catch (err) {
    console.error("Failed to write assessment to Cloud Firestore:", err);
    throw err;
  }
}

/**
 * Deletes an assessment from Cloud Firestore and local cache.
 */
export async function deleteAssessmentFromFirestore(assessmentId: string): Promise<void> {
  const current = getCachedAssessments();
  const updated = current.filter(a => a.id !== assessmentId);
  cacheAssessments(updated);

  try {
    const docRef = doc(db, "assessments", assessmentId);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn("Failed to delete assessment from Firestore:", err);
  }
}

/**
 * Real-time listener for all student assessment submissions.
 * Used by Admin Dashboard and Admin Reports.
 */
export function subscribeSubmissions(callback: (submissions: any[]) => void): () => void {
  try {
    const collRef = collection(db, "assessments_submissions");
    const unsubscribe = onSnapshot(collRef, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach(d => {
        list.push({ id: d.id, ...d.data() });
      });
      callback(list);
    }, (error) => {
      console.warn("Submissions subscription error:", error);
    });
    return unsubscribe;
  } catch (e) {
    console.warn("Could not subscribe to submissions:", e);
    return () => {};
  }
}
