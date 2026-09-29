import { 
  db, 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  onSnapshot 
} from "../firebase";

export interface QuestionItem {
  id: string;
  subject: string;
  topic?: string;
  difficulty: "Easy" | "Medium" | "Hard";
  question?: string;
  text?: string;
  options?: string[];
  answer?: string;
  correct?: number;
  explanation?: string;
  type?: "MCQ" | "Coding" | "Descriptive";
  usage?: number;
  tags?: string[];
  codeSnippet?: string;
  createdAt?: string;
}

export const INITIAL_CURATED_QUESTIONS: QuestionItem[] = [];

const LOCAL_STORAGE_KEY = "doap_question_bank_v3";

export function getCachedQuestions(): QuestionItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("Failed reading cached questions:", e);
  }
  return [];
}

export function cacheQuestions(items: QuestionItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

/**
 * Real-time listener for the Question Bank.
 * Syncs questions between Admin creation and Student practice.
 */
export function subscribeQuestionBank(callback: (questions: QuestionItem[]) => void): () => void {
  try {
    const collRef = collection(db, "questions");
    const unsubscribe = onSnapshot(collRef, (snapshot) => {
      const list: QuestionItem[] = [];
      snapshot.forEach(d => {
        list.push({ id: d.id, ...d.data() } as QuestionItem);
      });
      cacheQuestions(list);
      callback(list);
    }, (error) => {
      console.warn("Question bank subscription error, using cache:", error);
      callback(getCachedQuestions());
    });
    return unsubscribe;
  } catch (e) {
    console.warn("Could not setup questions listener:", e);
    callback(getCachedQuestions());
    return () => {};
  }
}

/**
 * Admin adds or updates a question in Firestore & cache.
 */
export async function saveQuestionToFirestore(question: QuestionItem): Promise<void> {
  const itemToSave = {
    ...question,
    createdAt: question.createdAt || new Date().toISOString()
  };

  const current = getCachedQuestions();
  const exists = current.some(q => q.id === question.id);
  const updated = exists ? current.map(q => q.id === question.id ? itemToSave : q) : [itemToSave, ...current];
  cacheQuestions(updated);

  try {
    const docRef = doc(db, "questions", question.id);
    await setDoc(docRef, itemToSave, { merge: true });
  } catch (err) {
    console.warn("Failed saving question to Cloud Firestore:", err);
  }
}

/**
 * Admin deletes a question from Firestore & cache.
 */
export async function deleteQuestionFromFirestore(questionId: string): Promise<void> {
  const current = getCachedQuestions();
  const updated = current.filter(q => q.id !== questionId);
  cacheQuestions(updated);

  try {
    const docRef = doc(db, "questions", questionId);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn("Failed deleting question from Firestore:", err);
  }
}

/**
 * Retrieves questions filtered for student practice labs.
 */
export function getQuestionsForPractice(subject?: string, difficulty?: string, count: number = 10): QuestionItem[] {
  const all = getCachedQuestions();
  let filtered = all;
  if (subject && subject !== "All" && subject !== "mixed") {
    filtered = filtered.filter(q => q.subject.toLowerCase() === subject.toLowerCase());
  }
  if (difficulty && difficulty !== "All") {
    filtered = filtered.filter(q => q.difficulty.toLowerCase() === difficulty.toLowerCase());
  }
  if (filtered.length === 0) filtered = all;
  return filtered.slice(0, count);
}
