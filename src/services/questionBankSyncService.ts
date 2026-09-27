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
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  codeSnippet?: string;
  createdAt?: string;
}

export const INITIAL_CURATED_QUESTIONS: QuestionItem[] = [
  {
    id: "Q-DSA-101",
    subject: "DSA",
    topic: "Arrays & Two Pointers",
    difficulty: "Easy",
    question: "What is the time complexity to find the maximum element in an unsorted array of size N?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(N)",
    explanation: "You must inspect every element at least once to determine the maximum value."
  },
  {
    id: "Q-DSA-102",
    subject: "DSA",
    topic: "Hash Maps",
    difficulty: "Medium",
    question: "Which collision resolution technique stores all colliding elements in a linked list at the same bucket index?",
    options: ["Linear Probing", "Quadratic Probing", "Separate Chaining", "Double Hashing"],
    answer: "Separate Chaining",
    explanation: "Separate chaining handles collisions by creating a linked list (or tree) of colliding entries at the bucket."
  },
  {
    id: "Q-DSA-103",
    subject: "DSA",
    topic: "Dynamic Programming",
    difficulty: "Hard",
    question: "What is the time complexity of solving the 0/1 Knapsack problem with N items and capacity W using DP?",
    options: ["O(2^N)", "O(N * W)", "O(N + W)", "O(W^2)"],
    answer: "O(N * W)",
    explanation: "The 2D table has dimensions (N+1) x (W+1), taking pseudo-polynomial time O(N*W)."
  },
  {
    id: "Q-DBMS-201",
    subject: "DBMS",
    topic: "Indexing & B-Trees",
    difficulty: "Medium",
    question: "Why are B+ trees preferred over B-trees for relational database indexes?",
    options: [
      "B+ trees require less memory for keys",
      "All leaf nodes are linked in a sequence facilitating fast range scans",
      "B+ trees have smaller tree height always",
      "B-trees cannot store string keys"
    ],
    answer: "All leaf nodes are linked in a sequence facilitating fast range scans",
    explanation: "B+ tree leaves form a doubly linked list, enabling O(log N) entry lookup followed by sequential leaf traversal for range queries."
  },
  {
    id: "Q-DBMS-202",
    subject: "DBMS",
    topic: "ACID Properties",
    difficulty: "Easy",
    question: "Which ACID property guarantees that all operations within a transaction are completed or none are?",
    options: ["Atomicity", "Consistency", "Isolation", "Durability"],
    answer: "Atomicity",
    explanation: "Atomicity is the 'all-or-nothing' property of database transactions."
  },
  {
    id: "Q-OS-301",
    subject: "OS",
    topic: "Synchronization",
    difficulty: "Medium",
    question: "Which condition is NOT one of the Coffman conditions required for a deadlock?",
    options: ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"],
    answer: "Preemption allowed",
    explanation: "The condition is 'No Preemption'. If resources can be preempted, deadlock cannot occur."
  },
  {
    id: "Q-OS-302",
    subject: "OS",
    topic: "Virtual Memory",
    difficulty: "Easy",
    question: "What is Belady's Anomaly in operating systems page replacement?",
    options: [
      "Page fault rate decreases with more page frames",
      "Page fault rate increases with more page frames under FIFO",
      "Thrashing happens only on dual-core CPUs",
      "LRU replacement produces deadlocks"
    ],
    answer: "Page fault rate increases with more page frames under FIFO",
    explanation: "Belady's anomaly shows that under FIFO, increasing physical frame allocation can paradoxically increase the number of page faults."
  },
  {
    id: "Q-OOPS-401",
    subject: "OOPS",
    topic: "Polymorphism",
    difficulty: "Easy",
    question: "Which type of polymorphism is achieved through method overloading at compile time?",
    options: ["Dynamic Polymorphism", "Static Polymorphism", "Runtime Polymorphism", "Virtual Polymorphism"],
    answer: "Static Polymorphism",
    explanation: "Method overloading is resolved by compiler signature matching at compile time."
  },
  {
    id: "Q-NET-501",
    subject: "Networks",
    topic: "TCP/IP Protocol",
    difficulty: "Medium",
    question: "What is the three-way handshake sequence used to initiate a TCP connection?",
    options: ["ACK -> SYN -> SYN-ACK", "SYN -> SYN-ACK -> ACK", "SYN -> ACK -> DATA", "FIN -> ACK -> FIN-ACK"],
    answer: "SYN -> SYN-ACK -> ACK",
    explanation: "Client sends SYN, Server replies with SYN-ACK, and Client completes connection with ACK."
  }
];

const LOCAL_STORAGE_KEY = "doap_question_bank_v2";

export function getCachedQuestions(): QuestionItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("Failed reading cached questions:", e);
  }
  return INITIAL_CURATED_QUESTIONS;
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
      if (snapshot.empty) {
        callback(getCachedQuestions());
      } else {
        const list: QuestionItem[] = [];
        snapshot.forEach(d => {
          list.push({ id: d.id, ...d.data() } as QuestionItem);
        });
        cacheQuestions(list);
        callback(list);
      }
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
