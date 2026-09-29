export const student = {
  name: "Student", id: "STU-001",
  email: "student@university.edu", avatar: "ST",
  program: "Computer Science", institute: "University",
  batch: "2026", year: "3rd Year", readinessScore: 0,
};

export const readinessBreakdown = [
  { label: "Coding Aptitude", score: 0, color: "#55624D" },
  { label: "DSA",             score: 0, color: "#55624D" },
  { label: "Academics",       score: 0, color: "#55624D" },
  { label: "Resume",          score: 0, color: "#795B58" },
  { label: "Interview",       score: 0, color: "#795B58" },
  { label: "Communication",   score: 0, color: "#55624D" },
  { label: "Problem Solving", score: 0, color: "#55624D" },
  { label: "Certifications",  score: 0, color: "#795B58" },
];

export const performanceTrend = [
  { month: "Apr", score: 0, accuracy: 0 },
  { month: "May", score: 0, accuracy: 0 },
  { month: "Jun", score: 0, accuracy: 0 },
  { month: "Jul", score: 0, accuracy: 0 },
  { month: "Aug", score: 0, accuracy: 0 },
  { month: "Sep", score: 0, accuracy: 0 },
];

export const subjectPerformance = [
  { subject: "DSA",     score: 0, questions: 0, accuracy: 0 },
  { subject: "Java",    score: 0, questions: 0, accuracy: 0 },
  { subject: "DBMS",    score: 0, questions: 0, accuracy: 0 },
  { subject: "OS",      score: 0, questions: 0, accuracy: 0 },
  { subject: "Networks",score: 0, questions: 0, accuracy: 0 },
  { subject: "Python",  score: 0, questions: 0, accuracy: 0 },
  { subject: "OOP",     score: 0, questions: 0, accuracy: 0 },
  { subject: "SE",      score: 0, questions: 0, accuracy: 0 },
];

export const recentAssessments: Array<{
  id: string; name: string; date: string; score: number | null;
  status: "completed" | "upcoming"; duration: string; proctored: boolean;
}> = [];

export const upcomingAssessments: Array<{
  name: string; date: string; time: string; duration: string;
  type: string; proctored: boolean;
}> = [];

export const notifications = [
  { id:1, type:"system",     title:"Welcome to DOAP",        message:"Your placement readiness operating system is active.", time:"Today", read:true, important:false },
];

export const challenges = {
  daily:   { title:"Two Sum Variant",              subject:"Data Structures", difficulty:"Medium", xp:50,  timeLimit:"20 min", deadline:"Today, 11:59 PM" },
  weekly:  { title:"Database Optimization",         subject:"DBMS",            difficulty:"Hard",   xp:200, timeLimit:"2 hours", deadline:"Sun, Sep 20" },
  streak:0, xp:0, rank:1,
};

export const interviewHistory: Array<{
  id: string; type: string; role: string; date: string;
  overall: number; technical: number | null; communication: number;
  confidence: number; duration: string;
}> = [];

export const companies = [
  { name:"Razorpay", match:0, roles:["SDE","Backend Engineer"],        difficulty:"Hard",   rounds:4, logo:"RZ" },
  { name:"Wipro",    match:0, roles:["System Engineer"],               difficulty:"Medium", rounds:3, logo:"WI" },
  { name:"Infosys",  match:0, roles:["Systems Engineer","DSE"],        difficulty:"Medium", rounds:3, logo:"IN" },
  { name:"TCS",      match:0, roles:["Assistant System Engineer"],     difficulty:"Easy",   rounds:2, logo:"TC" },
  { name:"Flipkart", match:0, roles:["SDE I"],                         difficulty:"Hard",   rounds:5, logo:"FL" },
  { name:"Cognizant",match:0, roles:["Programmer Analyst"],            difficulty:"Medium", rounds:3, logo:"CO" },
];

export const adminStats = {
  totalStudents:1, activeStudents:1, activeTests:0,
  assessments:0, completionRate:0, proctoringAlerts:0,
  avgScore:0, avgReadiness:0,
  interviews:0, flagged:0,
};

export const adminStudents: Array<{
  id: string; name: string; avatar: string; program: string;
  readiness: number; score: number; assessments: number; alerts: number;
  status: string; lastActive: string; email?: string; phone?: string;
  college?: string; batch?: string;
}> = [];

export const adminGrowth = [
  { month:"Apr", students:0, completion:0 },
  { month:"May", students:0, completion:0 },
  { month:"Jun", students:0, completion:0 },
  { month:"Jul", students:0, completion:0 },
  { month:"Aug", students:0, completion:0 },
  { month:"Sep", students:1, completion:0 },
];

export const courses = [
  { id:"C001", title:"Complete DSA Masterclass",    progress:0,  modules:24, completed:0, instructor:"Dr. Anjali Singh",  difficulty:"Intermediate", duration:"40h" },
  { id:"C002", title:"Java & OOP Deep Dive",        progress:0, modules:18, completed:0, instructor:"Prof. Rohit Kumar",  difficulty:"Beginner",     duration:"28h" },
  { id:"C003", title:"Database Systems Mastery",    progress:0,  modules:16, completed:0, instructor:"Dr. Meera Iyer",    difficulty:"Intermediate", duration:"32h" },
  { id:"C004", title:"System Design for SDE",       progress:0,  modules:20, completed:0, instructor:"Karan Malhotra",    difficulty:"Advanced",     duration:"50h" },
];

export const certificates: Array<{
  id: string; name: string; date: string; subject: string; score: number; credentialId: string;
}> = [];

export const achievements = [
  { id:1, name:"First Assessment",  description:"Completed your first assessment",       icon:"🎯", earned:false, date:null, xp:50  },
  { id:2, name:"100 Questions",     description:"Solved 100 practice questions",         icon:"💯", earned:false, date:null, xp:100 },
  { id:3, name:"Streak Master",     description:"Maintained a 10-day practice streak",   icon:"🔥", earned:false, date:null, xp:150 },
  { id:4, name:"Interview Ready",   description:"Completed 5 AI interviews",             icon:"🎤", earned:false, date:null, xp:200 },
  { id:5, name:"Coding Beginner",   description:"Solved first coding problem",           icon:"⌨️", earned:false, date:null, xp:50  },
  { id:6, name:"Subject Mastery",   description:"Score 90%+ in any subject assessment", icon:"🏆", earned:false, date:null, xp:300 },
  { id:7, name:"Top 10 Leaderboard",description:"Reach top 10 in weekly leaderboard",   icon:"🥇", earned:false, date:null, xp:250 },
  { id:8, name:"Resume Pro",        description:"Achieve 90%+ ATS score on resume",     icon:"📄", earned:false, date:null, xp:200 },
];

export const leaderboard: Array<{
  rank: number; name: string; xp: number; streak: number;
  completed: number; isYou?: boolean;
}> = [
  { rank: 1, name: "Sneha Gupta", xp: 1450, streak: 12, completed: 18 },
  { rank: 2, name: "Priya Sharma", xp: 1280, streak: 9, completed: 15 },
  { rank: 3, name: "Ananya Patel", xp: 1120, streak: 8, completed: 14 },
  { rank: 4, name: "Vikram Reddy", xp: 940, streak: 6, completed: 11 },
  { rank: 5, name: "Meghna Joshi", xp: 820, streak: 5, completed: 9 },
  { rank: 6, name: "Samu Gangad", xp: 640, streak: 4, completed: 7 },
  { rank: 7, name: "Rohan Shinde", xp: 510, streak: 3, completed: 6 },
  { rank: 8, name: "Aditya Verma", xp: 380, streak: 2, completed: 4 },
];

export const PRACTICE_QUESTIONS = [
  {
    id:1, text:"What is the time complexity of accessing an element in a hash table on average?",
    options:["O(1)","O(log n)","O(n)","O(n²)"], correct:0,
    explanation:"Hash tables provide O(1) average-case access because the key is hashed directly to an index.",
    wrongExplain:["O(log n) is characteristic of binary search trees.","O(n) would require scanning all elements.","O(n²) is typical of nested loops — not relevant to hash tables."],
    difficulty:"Easy", topic:"Hashing", subject:"DSA",
  },
  {
    id:2, text:"Which SQL clause is used to filter groups after a GROUP BY statement?",
    options:["WHERE","HAVING","FILTER","GROUP FILTER"], correct:1,
    explanation:"HAVING is applied after GROUP BY and filters aggregated results. WHERE filters individual rows before grouping.",
    wrongExplain:["WHERE filters rows before aggregation, not after.","FILTER is not a standard SQL clause.","GROUP FILTER is not valid SQL."],
    difficulty:"Easy", topic:"SQL", subject:"DBMS",
  },
  {
    id:3, text:"Which of the following correctly implements the Singleton pattern in Java?",
    options:["Using a public constructor","Private constructor + static getInstance()","Extending Object class","Using an abstract class"],
    correct:1,
    explanation:"Singleton requires a private constructor (preventing direct instantiation) and a static getInstance() that returns the single shared instance.",
    wrongExplain:["A public constructor allows multiple instances.","Extending Object doesn't enforce single instantiation.","Abstract classes cannot be instantiated at all."],
    difficulty:"Medium", topic:"Design Patterns", subject:"Java",
  },
  {
    id:4, text:"In a binary search tree (BST), in-order traversal yields elements in which order?",
    options:["Reverse sorted","Sorted ascending","Level order","Random"],
    correct:1,
    explanation:"In-order traversal of a BST visits nodes in Left → Root → Right order, which naturally produces a sorted ascending sequence.",
    wrongExplain:["Reverse sorted would be produced by Right → Root → Left traversal.","Level order uses a queue, not in-order traversal.","BST traversal is deterministic, not random."],
    difficulty:"Easy", topic:"Trees", subject:"DSA",
  },
  {
    id:5, text:"What does the 'volatile' keyword guarantee in Java?",
    options:["Mutual exclusion","Visibility of changes across threads","Atomicity of compound operations","Prevention of deadlocks"],
    correct:1,
    explanation:"'volatile' ensures that a variable's value is always read from and written to main memory, making changes visible to all threads immediately.",
    wrongExplain:["Mutual exclusion requires synchronized or locks.","Atomicity of compound operations requires atomic classes or synchronization.","Deadlock prevention requires careful lock ordering."],
    difficulty:"Hard", topic:"Threads", subject:"Java",
  },
];
