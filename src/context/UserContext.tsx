import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, db, doc, getDoc, setDoc, onAuthStateChanged, updateProfile } from "../firebase";
import type { User } from "firebase/auth";

import { 
  StudentActivity, 
  recordStudentActivity, 
  getStudentActivities 
} from "../data/userActivityService";

export interface UserProfile {
  uid: string;
  fullName: string;
  name?: string;
  email: string;
  phone?: string;
  college: string;
  role: "student" | "admin";
  avatar: string;
  program?: string;
  year?: string;
  batch?: string;
  skills?: string[];
  readinessScore: number;
  testsCompleted: number;
  questionsSolved: number;
  interviewsCompleted: number;
  streak: number;
  xp: number;
}

const defaultProfile: UserProfile = {
  uid: "",
  fullName: "",
  email: "",
  phone: "",
  college: "",
  role: "student",
  avatar: "ST",
  program: "",
  year: "",
  batch: "",
  skills: [],
  readinessScore: 0,
  testsCompleted: 0,
  questionsSolved: 0,
  interviewsCompleted: 0,
  streak: 0,
  xp: 0,
};

interface UserContextType {
  user: User | null;
  profile: UserProfile;
  loading: boolean;
  activities: StudentActivity[];
  refreshProfile: () => Promise<void>;
  updateUserProfile: (data: Partial<UserProfile>) => Promise<void>;
  recordActivity: (activity: Omit<StudentActivity, "id" | "userId" | "studentName" | "studentEmail" | "college">) => Promise<string>;
}

const UserContext = createContext<UserContextType>({
  user: null,
  profile: defaultProfile,
  loading: true,
  activities: [],
  refreshProfile: async () => {},
  updateUserProfile: async () => {},
  recordActivity: async () => "",
});

function getInitials(name: string): string {
  if (!name) return "ST";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getStorageKey(uid: string) {
  return `doap_user_profile_${uid}`;
}

function getLocalProfile(uid: string): Partial<UserProfile> | null {
  try {
    const raw = localStorage.getItem(getStorageKey(uid));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveLocalProfile(uid: string, data: Partial<UserProfile>) {
  try {
    const existing = getLocalProfile(uid) || {};
    const merged = { ...existing, ...data };
    localStorage.setItem(getStorageKey(uid), JSON.stringify(merged));
  } catch {
    // ignore
  }
}

const MASTER_ADMIN_EMAILS = [
  "thoratpratik2323@gmail.com",
  "parthsatpute246@gmail.com",
];

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [activities, setActivities] = useState<StudentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadProfile(currentUser: User) {
    const cached = getLocalProfile(currentUser.uid) || {};
    const fallbackName = cached.fullName || currentUser.displayName || (currentUser.email ? currentUser.email.split("@")[0] : "User");

    const fallbackResolved = cached.fullName || (cached as any).name || currentUser.displayName || fallbackName;
    const isMasterAdmin = MASTER_ADMIN_EMAILS.includes((currentUser.email || "").toLowerCase().trim());
    const initialProfile: UserProfile = {
      ...defaultProfile,
      ...cached,
      uid: currentUser.uid,
      fullName: fallbackResolved,
      name: fallbackResolved,
      email: currentUser.email || cached.email || "",
      role: isMasterAdmin ? "admin" : (cached.role || "student"),
      avatar: getInitials(fallbackResolved),
    };

    // Set immediate state from cache so page refresh never resets or flashes blank
    setProfile(initialProfile);

    try {
      const docRef = doc(db, "users", currentUser.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        const resolvedName = data.fullName || (data as any).name || cached.fullName || (cached as any).name || currentUser.displayName || fallbackName;
        const merged: UserProfile = {
          uid: currentUser.uid,
          fullName: resolvedName,
          name: resolvedName,
          email: data.email || currentUser.email || cached.email || "",
          phone: data.phone ?? cached.phone ?? "",
          college: data.college ?? data.institute ?? cached.college ?? "",
          role: (isMasterAdmin || data.role === "admin" || cached.role === "admin") ? "admin" : "student",
          avatar: getInitials(resolvedName),
          program: data.program ?? cached.program ?? "",
          year: data.year ?? cached.year ?? "",
          batch: data.batch ?? cached.batch ?? "",
          skills: Array.isArray(data.skills) ? data.skills : (Array.isArray(cached.skills) ? cached.skills : []),
          readinessScore: data.readinessScore ?? cached.readinessScore ?? 0,
          testsCompleted: data.testsCompleted ?? cached.testsCompleted ?? 0,
          questionsSolved: data.questionsSolved ?? cached.questionsSolved ?? 0,
          interviewsCompleted: data.interviewsCompleted ?? cached.interviewsCompleted ?? 0,
          streak: data.streak ?? cached.streak ?? 0,
          xp: data.xp ?? cached.xp ?? 0,
        };
        setProfile(merged);
        saveLocalProfile(currentUser.uid, merged);
      } else {
        // If Firestore document doesn't exist yet, save initial profile to Firestore
        const toSave = {
          uid: currentUser.uid,
          fullName: initialProfile.fullName,
          email: initialProfile.email,
          college: initialProfile.college || "",
          phone: initialProfile.phone || "",
          program: initialProfile.program || "",
          year: initialProfile.year || "",
          batch: initialProfile.batch || "",
          skills: initialProfile.skills || [],
          role: initialProfile.role || "student",
          readinessScore: 0,
          testsCompleted: 0,
          questionsSolved: 0,
          interviewsCompleted: 0,
          streak: 0,
          xp: 0,
        };
        try {
          await setDoc(docRef, toSave, { merge: true });
        } catch (e) {
          console.warn("Could not create initial user doc in Firestore:", e);
        }
        saveLocalProfile(currentUser.uid, initialProfile);
      }
    } catch (e) {
      console.warn("Could not load user profile from Firestore:", e);
      // Keep initialProfile from cache
    }
  }

  async function updateUserProfile(data: Partial<UserProfile>) {
    setProfile(prev => {
      const updated = { ...prev, ...data };
      if (data.fullName) {
        updated.avatar = getInitials(data.fullName);
      }
      return updated;
    });

    if (auth.currentUser) {
      saveLocalProfile(auth.currentUser.uid, data);

      if (data.fullName && auth.currentUser.displayName !== data.fullName) {
        try {
          await updateProfile(auth.currentUser, { displayName: data.fullName });
        } catch (e) {
          console.warn("Could not update auth profile display name:", e);
        }
      }
      try {
        await setDoc(doc(db, "users", auth.currentUser.uid), data, { merge: true });
      } catch (e) {
        console.warn("Could not save profile to Firestore:", e);
      }
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await loadProfile(currentUser);
        getStudentActivities(currentUser.uid).then(setActivities).catch(() => {});
      } else {
        setProfile(defaultProfile);
        setActivities([]);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    function onActivityRecorded() {
      if (auth.currentUser) {
        getStudentActivities(auth.currentUser.uid).then(setActivities).catch(() => {});
      }
    }
    window.addEventListener("doap_activity_recorded", onActivityRecorded);
    return () => window.removeEventListener("doap_activity_recorded", onActivityRecorded);
  }, []);

  async function refreshProfile() {
    if (auth.currentUser) {
      await loadProfile(auth.currentUser);
      const acts = await getStudentActivities(auth.currentUser.uid);
      setActivities(acts);
    }
  }

  async function recordActivity(
    act: Omit<StudentActivity, "id" | "userId" | "studentName" | "studentEmail" | "college">
  ): Promise<string> {
    if (!auth.currentUser) return "";
    const docId = await recordStudentActivity(
      {
        ...act,
        userId: auth.currentUser.uid,
        studentName: profile.fullName || auth.currentUser.displayName || "Student",
        studentEmail: profile.email || auth.currentUser.email || "",
        college: profile.college || "",
        program: profile.program || "",
        batch: profile.batch || "",
      },
      (updates) => {
        setProfile((prev) => ({ ...prev, ...updates }));
      }
    );
    const updated = await getStudentActivities(auth.currentUser.uid);
    setActivities(updated);
    return docId;
  }

  return (
    <UserContext.Provider value={{ user, profile, loading, activities, refreshProfile, updateUserProfile, recordActivity }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}