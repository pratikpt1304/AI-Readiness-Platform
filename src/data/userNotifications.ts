export interface NotificationItem {
  id: string;
  type: "assessment" | "challenge" | "learning" | "system" | "interview" | "company";
  title: string;
  message: string;
  time: string;
  read: boolean;
  important: boolean;
}

export function getUserNotifications(uid?: string, userName?: string, college?: string): NotificationItem[] {
  const key = `doap_notifs_${uid || "guest"}`;
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}

  // If first time, return clean personalized welcome notifications
  const initial: NotificationItem[] = [
    {
      id: "notif-welcome",
      type: "system",
      title: "Welcome to DOAP Platform",
      message: `Welcome ${userName || "Student"}! Your AI placement readiness profile is active for ${college || "Campus Placements 2026"}.`,
      time: "Today",
      read: false,
      important: true
    },
    {
      id: "notif-diagnostic",
      type: "assessment",
      title: "Diagnostic Assessment Available",
      message: "Take the Placement Readiness Benchmark to calibrate your score across DSA, DBMS, OS, and Aptitude.",
      time: "Today",
      read: false,
      important: false
    }
  ];

  try {
    localStorage.setItem(key, JSON.stringify(initial));
  } catch {}

  return initial;
}

export function saveUserNotifications(uid: string | undefined, notifs: NotificationItem[]) {
  const key = `doap_notifs_${uid || "guest"}`;
  try {
    localStorage.setItem(key, JSON.stringify(notifs));
    window.dispatchEvent(new Event("doap_notifications_updated"));
  } catch {}
}

export function getUnreadNotificationCount(uid?: string, userName?: string, college?: string): number {
  const list = getUserNotifications(uid, userName, college);
  return list.filter(n => !n.read).length;
}
