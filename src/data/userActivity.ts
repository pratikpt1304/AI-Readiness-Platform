import { UserProfile } from "../context/UserContext";

export interface UserAssessment {
  id: string;
  name: string;
  date: string;
  score: number | null;
  status: "completed" | "upcoming";
  duration: string;
  proctored: boolean;
}

export interface UserCourse {
  id: string;
  title: string;
  progress: number;
  modules: number;
  completed: number;
  instructor: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
}

export interface UserCertificate {
  id: string;
  name: string;
  date: string;
  subject: string;
  score: number;
  credentialId: string;
}

export interface UserInterview {
  id: string;
  type: string;
  role: string;
  date: string;
  overall: number;
  technical: number | null;
  communication: number;
  confidence: number;
  duration: string;
}

export const DEFAULT_COURSES: UserCourse[] = [
  { id: "C001", title: "Complete DSA Masterclass", progress: 0, modules: 24, completed: 0, instructor: "Dr. Anjali Singh", difficulty: "Intermediate", duration: "40h" },
  { id: "C002", title: "Java & OOP Deep Dive", progress: 0, modules: 18, completed: 0, instructor: "Prof. Rohit Kumar", difficulty: "Beginner", duration: "28h" },
  { id: "C003", title: "Database Systems Mastery", progress: 0, modules: 16, completed: 0, instructor: "Dr. Meera Iyer", difficulty: "Intermediate", duration: "32h" },
  { id: "C004", title: "System Design for SDE", progress: 0, modules: 20, completed: 0, instructor: "Karan Malhotra", difficulty: "Advanced", duration: "50h" },
];

export function getUserAssessments(uid?: string, testsCompleted = 0): UserAssessment[] {
  if (!uid) return [];
  try {
    const raw = localStorage.getItem(`doap_user_assessments_${uid}`);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function recordUserAssessment(uid: string, assessment: Omit<UserAssessment, "id">) {
  if (!uid) return;
  try {
    const current = getUserAssessments(uid);
    const newAss: UserAssessment = {
      ...assessment,
      id: `A-${Date.now()}`
    };
    const updated = [newAss, ...current];
    localStorage.setItem(`doap_user_assessments_${uid}`, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function getUserCourses(uid?: string): UserCourse[] {
  if (!uid) return DEFAULT_COURSES;
  try {
    const raw = localStorage.getItem(`doap_user_courses_${uid}`);
    if (raw) return JSON.parse(raw);
  } catch {}
  return DEFAULT_COURSES;
}

export function updateUserCourseProgress(uid: string, courseId: string, completedModules: number) {
  if (!uid) return;
  try {
    const courses = getUserCourses(uid);
    const updated = courses.map(c => {
      if (c.id === courseId) {
        const completed = Math.min(c.modules, Math.max(0, completedModules));
        const progress = Math.round((completed / c.modules) * 100);
        return { ...c, completed, progress };
      }
      return c;
    });
    localStorage.setItem(`doap_user_courses_${uid}`, JSON.stringify(updated));
    return updated;
  } catch {
    return DEFAULT_COURSES;
  }
}

export function getUserCertificates(uid?: string): UserCertificate[] {
  if (!uid) return [];
  try {
    const raw = localStorage.getItem(`doap_user_certs_${uid}`);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function getUserInterviews(uid?: string): UserInterview[] {
  if (!uid) return [];
  try {
    const raw = localStorage.getItem(`doap_user_interviews_${uid}`);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function getUserAchievements(profile: UserProfile) {
  return [
    {
      id: 1,
      name: "First Assessment",
      description: "Complete your first practice test or assessment",
      icon: "🎯",
      earned: profile.testsCompleted >= 1,
      progress: `${Math.min(1, profile.testsCompleted)}/1`,
      xp: 50,
      date: profile.testsCompleted >= 1 ? "Earned" : null,
    },
    {
      id: 2,
      name: "100 Questions",
      description: "Solve 100 practice questions across topics",
      icon: "💯",
      earned: profile.questionsSolved >= 100,
      progress: `${Math.min(100, profile.questionsSolved)}/100`,
      xp: 100,
      date: profile.questionsSolved >= 100 ? "Earned" : null,
    },
    {
      id: 3,
      name: "Streak Master",
      description: "Maintain a 10-day active practice streak",
      icon: "🔥",
      earned: profile.streak >= 10,
      progress: `${Math.min(10, profile.streak)}/10d`,
      xp: 150,
      date: profile.streak >= 10 ? "Earned" : null,
    },
    {
      id: 4,
      name: "Interview Ready",
      description: "Complete 5 AI mock interviews",
      icon: "🎤",
      earned: profile.interviewsCompleted >= 5,
      progress: `${Math.min(5, profile.interviewsCompleted)}/5`,
      xp: 200,
      date: profile.interviewsCompleted >= 5 ? "Earned" : null,
    },
    {
      id: 5,
      name: "Coding Beginner",
      description: "Answer your first quiz question correctly",
      icon: "⌨️",
      earned: profile.questionsSolved >= 1,
      progress: `${Math.min(1, profile.questionsSolved)}/1`,
      xp: 50,
      date: profile.questionsSolved >= 1 ? "Earned" : null,
    },
    {
      id: 6,
      name: "Subject Mastery",
      description: "Score 90%+ in any verified assessment",
      icon: "🏆",
      earned: profile.readinessScore >= 90,
      progress: `${profile.readinessScore}% / 90%`,
      xp: 300,
      date: profile.readinessScore >= 90 ? "Earned" : null,
    },
    {
      id: 7,
      name: "Top 10 Leaderboard",
      description: "Reach top 10 on the platform leaderboard",
      icon: "🥇",
      earned: false,
      progress: "In Progress",
      xp: 250,
      date: null,
    },
    {
      id: 8,
      name: "Resume Pro",
      description: "Achieve 90%+ ATS score on your resume",
      icon: "📄",
      earned: false,
      progress: "Upload in Studio",
      xp: 200,
      date: null,
    },
  ];
}
