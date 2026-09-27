import { 
  db, 
  collection, 
  doc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  limit 
} from "../firebase";

export interface ProctoringAlert {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail?: string;
  assessmentName: string;
  type: string; // e.g. "Fullscreen Exit", "Tab Switch Detected", "Multiple Faces Detected"
  severity: "low" | "medium" | "high";
  details?: string;
  timestamp: string;
  status: "active" | "resolved" | "terminated";
  resolution?: string;
}

const LOCAL_STORAGE_KEY = "doap_proctoring_alerts";

export function getCachedAlerts(): ProctoringAlert[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
}

export function cacheAlerts(alerts: ProctoringAlert[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(alerts.slice(0, 50)));
  } catch {}
}

/**
 * Report a live proctoring alert from student exam, coding test, or practice session.
 * Instantly broadcasts to Admin Proctoring dashboard!
 */
export async function reportProctoringAlert(alertData: Omit<ProctoringAlert, "id" | "timestamp" | "status">): Promise<string> {
  const newAlert: ProctoringAlert = {
    ...alertData,
    id: `inc_${Date.now()}`,
    timestamp: new Date().toISOString(),
    status: "active"
  };

  // Update local cache immediately
  const current = getCachedAlerts();
  cacheAlerts([newAlert, ...current]);

  try {
    const collRef = collection(db, "proctoring_alerts");
    const docRef = await addDoc(collRef, newAlert);
    newAlert.id = docRef.id;
    return docRef.id;
  } catch (err) {
    console.warn("Could not log proctoring alert to Firestore:", err);
    return newAlert.id;
  }
}

/**
 * Real-time listener for Admin Proctoring Dashboard.
 * Admin sees student violations and tab switches the moment they occur!
 */
export function subscribeProctoringAlerts(callback: (alerts: ProctoringAlert[]) => void): () => void {
  try {
    const collRef = collection(db, "proctoring_alerts");
    const q = query(collRef, orderBy("timestamp", "desc"), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: ProctoringAlert[] = [];
      snapshot.forEach(d => {
        list.push({ id: d.id, ...d.data() } as ProctoringAlert);
      });
      cacheAlerts(list);
      callback(list);
    }, (error) => {
      console.warn("Proctoring alerts listener error:", error);
      callback(getCachedAlerts());
    });
    return unsubscribe;
  } catch (err) {
    console.warn("Could not setup proctoring alerts listener:", err);
    callback(getCachedAlerts());
    return () => {};
  }
}

/**
 * Admin action to resolve an alert or terminate an active student session.
 */
export async function updateAlertStatus(alertId: string, status: "resolved" | "terminated", resolution: string): Promise<void> {
  const current = getCachedAlerts();
  const updated = current.map(a => a.id === alertId ? { ...a, status, resolution } : a);
  cacheAlerts(updated);

  try {
    const docRef = doc(db, "proctoring_alerts", alertId);
    await updateDoc(docRef, {
      status,
      resolution,
      resolvedAt: new Date().toISOString()
    });
  } catch (err) {
    console.warn("Failed updating alert in Firestore:", err);
  }
}
