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

export const DEFAULT_ASSESSMENTS: AssessmentItem[] = [
  {
    id: "as-cs-core-01",
    name: "Core Computer Science & DSA Benchmark",
    type: "Benchmark",
    questions: 8,
    duration: 60,
    attempts: 42,
    avgScore: 78,
    status: "published",
    proctored: true,
    permissions: { camera: true, microphone: true, fullscreen: true, tabs: true, focus: true, confidence: true },
    questionsList: [
      { id: "q1", text: "What is the average time complexity of lookup in a hash table?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 0, subject: "DSA" },
      { id: "q2", text: "Which SQL clause filters aggregated groups?", options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], correct: 1, subject: "DBMS" },
      { id: "q3", text: "In a BST, in-order traversal returns values in which order?", options: ["Random", "Level order", "Ascending", "Descending only"], correct: 2, subject: "DSA" },
      { id: "q4", text: "Which principle hides internal implementation details?", options: ["Inheritance", "Encapsulation", "Overloading", "Recursion"], correct: 1, subject: "OOPS" },
      { id: "q5", text: "What data structure uses FIFO ordering?", options: ["Stack", "Queue", "Tree", "Graph"], correct: 1, subject: "DSA" },
      { id: "q6", text: "Which sorting algorithm has the best average-case time complexity?", options: ["Bubble Sort", "Merge Sort", "Selection Sort", "Insertion Sort"], correct: 1, subject: "DSA" },
      { id: "q7", text: "What is the purpose of normalization in databases?", options: ["Speed up queries", "Reduce redundancy", "Add more tables", "Increase storage"], correct: 1, subject: "DBMS" },
      { id: "q8", text: "Which protocol is used for secure web communication?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], correct: 2, subject: "Networks" }
    ]
  },
  {
    id: "as-fullstack-02",
    name: "Full Stack Placement Evaluation 2026",
    type: "Company",
    questions: 6,
    duration: 45,
    attempts: 28,
    avgScore: 72,
    status: "published",
    proctored: true,
    permissions: { camera: true, microphone: false, fullscreen: true, tabs: true, focus: true, confidence: true },
    questionsList: [
      { id: "fs1", text: "Which lifecycle hook is called after a React component mounts?", options: ["useEffect with empty deps []", "useMemo", "useLayoutEffect only", "useState"], correct: 0, subject: "Frontend" },
      { id: "fs2", text: "What HTTP status code is sent for a successfully created resource?", options: ["200 OK", "201 Created", "204 No Content", "202 Accepted"], correct: 1, subject: "Backend" },
      { id: "fs3", text: "Which indexing data structure does PostgreSQL commonly use for B-Tree indices?", options: ["Red-Black Tree", "B+ Tree", "AVL Tree", "Trie"], correct: 1, subject: "DBMS" },
      { id: "fs4", text: "In RESTful architecture, which method is typically idempotent?", options: ["POST", "PUT", "PATCH", "CONNECT"], correct: 1, subject: "Networks" },
      { id: "fs5", text: "Which mechanism in browsers prevents unauthorized cross-origin requests?", options: ["CSRF Token", "CORS Policy", "XSS Filter", "Service Worker"], correct: 1, subject: "Security" },
      { id: "fs6", text: "What data structure is optimal for implementing an LRU Cache?", options: ["Array and Hash Map", "Doubly Linked List and Hash Map", "Stack and Queue", "Binary Heap"], correct: 1, subject: "DSA" }
    ]
  },
  {
    id: "as-aptitude-03",
    name: "TCS / Infosys Quantitative & Reasoning Aptitude",
    type: "Company",
    questions: 5,
    duration: 30,
    attempts: 35,
    avgScore: 84,
    status: "published",
    proctored: true,
    permissions: { camera: true, microphone: true, fullscreen: true, tabs: true, focus: true, confidence: true },
    questionsList: [
      { id: "apt1", text: "A train running at 60 km/hr crosses a pole in 9 seconds. What is the length of the train?", options: ["120 metres", "180 metres", "324 metres", "150 metres"], correct: 3, subject: "Aptitude" },
      { id: "apt2", text: "Find the odd one out: 3, 5, 11, 14, 17, 21", options: ["21", "17", "14", "3"], correct: 2, subject: "Aptitude" },
      { id: "apt3", text: "If A is brother of B, B is sister of C, and C is father of D, how is D related to A?", options: ["Brother", "Sister", "Nephew/Niece", "Uncle"], correct: 2, subject: "Aptitude" },
      { id: "apt4", text: "The average of first 50 natural numbers is:", options: ["25.00", "25.50", "26.00", "26.50"], correct: 1, subject: "Aptitude" },
      { id: "apt5", text: "A person sells an article for ₹110 gaining 10%. Find the cost price:", options: ["₹100", "₹90", "₹95", "₹105"], correct: 0, subject: "Aptitude" }
    ]
  }
];

const LOCAL_STORAGE_KEY = "doap_admin_assessments";

export function getCachedAssessments(): AssessmentItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("Error reading cached assessments:", e);
  }
  return DEFAULT_ASSESSMENTS;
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
