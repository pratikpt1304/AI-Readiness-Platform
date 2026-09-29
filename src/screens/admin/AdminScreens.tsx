import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Card, Badge, Button, SectionHeader, Avatar, Progress, Toggle, Input } from "../../components/ui";
import { adminStudents } from "../../data/mockData";
import { db, collection, getDocs, doc, setDoc, onSnapshot, updateDoc } from "../../firebase";
import { 
  subscribeAssessments, 
  saveAssessmentToFirestore, 
  deleteAssessmentFromFirestore 
} from "../../services/assessmentSyncService";
import { 
  subscribeQuestionBank, 
  saveQuestionToFirestore, 
  deleteQuestionFromFirestore, 
  QuestionItem 
} from "../../services/questionBankSyncService";
import { 
  subscribeProctoringAlerts, 
  updateAlertStatus, 
  ProctoringAlert 
} from "../../services/proctoringSyncService";
import { Search, Plus, Filter, Shield, Download, Eye, Lock, Unlock, AlertTriangle, CheckCircle2, XCircle, BarChart2, FileText, User, X, Trash2, Check, CheckCheck, HelpCircle, Phone, Mail, GraduationCap, Copy, UserPlus, Link2 } from "lucide-react";

export function exportToCSV(filename: string, rows: (string | number)[][]) {
  const csvContent = "\uFEFF" + rows.map(e => e.map(cell => {
    const str = String(cell ?? "").replace(/"/g, '""');
    return `"${str}"`;
  }).join(",")).join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ── Student Detail Modal ──────────────────────────────────────────────────────
export function StudentDetailModal({
  student,
  onClose,
}: {
  student: any;
  onClose: () => void;
}) {
  if (!student) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black/70 backdrop-blur-md p-4 flex items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="modal-surface relative w-full max-w-lg rounded-2xl shadow-2xl border border-[#E1E3DC] dark:border-[#2D302A] overflow-hidden flex flex-col max-h-[88vh] my-auto bg-white dark:bg-[#1A1C18]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E1E3DC] dark:border-[#2D302A] bg-[#F8FAF3] dark:bg-[#1E211B] flex-shrink-0">
          <div className="flex items-center gap-3">
            <Avatar initials={student.avatar || "ST"} size="lg" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-[17px] text-[#191C18] dark:text-[#F4F2ED]">{student.name}</h2>
                <Badge variant={student.status === "active" ? "success" : "neutral"}>
                  {student.status || "active"}
                </Badge>
              </div>
              <p className="text-[12px] text-[#757870] font-mono">{student.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#757870] hover:bg-[#E1E3DC] hover:text-[#191C18] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-4 overflow-y-auto flex-1 bg-white dark:bg-[#1A1C18]">
          {/* Key metrics grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-[#EEF3E8] dark:bg-[#20271E] border border-[#D9E7CD] dark:border-[#2D3929] text-center">
              <p className="text-[10.5px] uppercase font-semibold text-[#757870]">Readiness</p>
              <p className="text-[22px] font-bold text-[#55624D]">{student.readiness}%</p>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F6EF] dark:bg-[#252822] border border-[#E1E3DC] dark:border-[#2D302A] text-center">
              <p className="text-[10.5px] uppercase font-semibold text-[#757870]">Assessments</p>
              <p className="text-[22px] font-bold text-[#191C18] dark:text-[#F4F2ED]">{student.assessments}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#F4F6EF] dark:bg-[#252822] border border-[#E1E3DC] dark:border-[#2D302A] text-center">
              <p className="text-[10.5px] uppercase font-semibold text-[#757870]">Integrity</p>
              <p className="text-[22px] font-bold text-[#55624D]">{student.alerts === 0 ? "Clean" : `${student.alerts} Alerts`}</p>
            </div>
          </div>

          {/* Academic & Contact Info */}
          <div className="flex flex-col gap-2.5 p-4 rounded-xl bg-[#F8FAF3] dark:bg-[#20231D] border border-[#E1E3DC] dark:border-[#2D302A] text-[13px]">
            <div className="flex items-center justify-between py-1 border-b border-[#E1E3DC]/60 dark:border-[#2D302A]">
              <span className="text-[#757870] flex items-center gap-1.5"><GraduationCap size={14}/> Program</span>
              <span className="font-medium text-[#191C18] dark:text-[#F4F2ED]">{student.program || "Computer Science"}</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-[#E1E3DC]/60 dark:border-[#2D302A]">
              <span className="text-[#757870] flex items-center gap-1.5"><Shield size={14}/> College</span>
              <span className="font-medium text-[#191C18] dark:text-[#F4F2ED]">{student.college || "Sanjivani College of Engineering"}</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-[#E1E3DC]/60 dark:border-[#2D302A]">
              <span className="text-[#757870] flex items-center gap-1.5"><Mail size={14}/> Email</span>
              <span className="font-medium text-[#191C18] dark:text-[#F4F2ED]">{student.email || "N/A"}</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-[#E1E3DC]/60 dark:border-[#2D302A]">
              <span className="text-[#757870] flex items-center gap-1.5"><Phone size={14}/> Phone</span>
              <span className="font-medium text-[#191C18] dark:text-[#F4F2ED]">{student.phone || "N/A"}</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="text-[#757870]">Academic Batch</span>
              <span className="font-medium text-[#191C18] dark:text-[#F4F2ED]">{student.batch || "2024-2025"}</span>
            </div>
          </div>

          {/* Placement Status */}
          <div className="p-3.5 rounded-xl border border-[#D9E7CD] dark:border-[#2D3929] bg-[#EEF3E8] dark:bg-[#20271E] flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-[#55624D] uppercase tracking-wider">Placement Status</p>
              <p className="text-[14px] font-semibold text-[#191C18] dark:text-[#F4F2ED] mt-0.5">
                {student.readiness >= 80 ? "Placement Ready · High Priority" : student.readiness >= 60 ? "Proficient · Core Skills Clear" : "Developing · Practice Needed"}
              </p>
            </div>
            <Badge variant={student.readiness >= 80 ? "success" : "warning"}>
              {student.readiness >= 80 ? "Top Tier" : "Eligible"}
            </Badge>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 px-6 py-3.5 bg-[#F8FAF3] dark:bg-[#1E211B] border-t border-[#E1E3DC] dark:border-[#2D302A]">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => {
              const rows = [
                ["Student ID", student.id],
                ["Full Name", student.name],
                ["Email", student.email || "N/A"],
                ["Phone", student.phone || "N/A"],
                ["College", student.college || "N/A"],
                ["Program", student.program || "N/A"],
                ["Batch", student.batch || "N/A"],
                ["Readiness Score (%)", student.readiness],
                ["Assessments Taken", student.assessments],
                ["Proctoring Alerts", student.alerts]
              ];
              exportToCSV(`DOAP_Student_${student.id}_Report.csv`, rows);
            }}
          >
            <Download size={13} /> Export Record
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ── Add Student Modal ─────────────────────────────────────────────────────────
export function AddStudentModal({
  onClose,
  onStudentAdded
}: {
  onClose: () => void;
  onStudentAdded: (student: any) => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [college, setCollege] = useState("Sanjivani University");
  const [program, setProgram] = useState("Computer Science");
  const [batch, setBatch] = useState("2024-2026");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError("Please provide the student's full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please provide a valid email address.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const studentUid = `stu_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const studentData = {
        uid: studentUid,
        fullName: fullName.trim(),
        name: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim() || "—",
        college: college.trim() || "Sanjivani University",
        program: program.trim() || "Computer Science",
        batch: batch.trim() || "2024-2026",
        role: "student",
        avatar: fullName.trim().slice(0, 2).toUpperCase(),
        readinessScore: 0,
        testsCompleted: 0,
        questionsSolved: 0,
        interviewsCompleted: 0,
        streak: 0,
        xp: 0,
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, "users", studentUid), studentData);

      onStudentAdded({
        ...studentData,
        id: studentUid.slice(0, 8).toUpperCase(),
        readiness: 0,
        assessments: 0,
        alerts: 0,
        status: "active"
      });
      onClose();
    } catch (err: any) {
      console.error("Error creating student record:", err);
      setError(err?.message || "Failed to save student record to database.");
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black/70 backdrop-blur-md p-4 flex items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="modal-surface relative w-full max-w-lg rounded-2xl shadow-2xl border border-[#E1E3DC] dark:border-[#2D302A] overflow-hidden flex flex-col max-h-[88vh] my-auto bg-white dark:bg-[#1A1C18]"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E1E3DC] dark:border-[#2D302A] bg-[#F8FAF3] dark:bg-[#1E211B] flex-shrink-0">
          <div>
            <h2 className="font-semibold text-[17px] text-[#191C18] dark:text-[#F4F2ED]">Add Real Student</h2>
            <p className="text-[12px] text-[#757870]">Enroll student into the live database</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#757870] hover:bg-[#E1E3DC] hover:text-[#191C18] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-3.5 text-[13.5px] overflow-y-auto flex-1 bg-white dark:bg-[#1A1C18]">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-[12.5px] flex items-center gap-2">
              <AlertTriangle size={14} />
              {error}
            </div>
          )}

          <div>
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1 block">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full px-3.5 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13.5px] outline-none focus:border-[#55624D] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1 block">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="student@sanjivani.edu"
                className="w-full px-3.5 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13.5px] outline-none focus:border-[#55624D] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED]"
              />
            </div>
            <div>
              <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1 block">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13.5px] outline-none focus:border-[#55624D] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1 block">
                Program / Department
              </label>
              <select
                value={program}
                onChange={e => setProgram(e.target.value)}
                className="w-full px-3 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13px] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED] outline-none focus:border-[#55624D]"
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Integrated Mtech AIMl">Integrated Mtech AIMl</option>
                <option value="Data Science">Data Science</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Electronics & Telecomm">Electronics & Telecomm</option>
              </select>
            </div>
            <div>
              <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1 block">
                Academic Batch
              </label>
              <input
                type="text"
                value={batch}
                onChange={e => setBatch(e.target.value)}
                placeholder="2024-2026"
                className="w-full px-3.5 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13.5px] outline-none focus:border-[#55624D] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED]"
              />
            </div>
          </div>

          <div>
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1 block">
              College / Institute
            </label>
            <input
              type="text"
              value={college}
              onChange={e => setCollege(e.target.value)}
              placeholder="Sanjivani University"
              className="w-full px-3.5 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13.5px] outline-none focus:border-[#55624D] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED]"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E1E3DC] dark:border-[#2D302A]">
            <Button variant="secondary" size="sm" type="button" onClick={onClose} disabled={submitting}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" disabled={submitting}>
              {submitting ? "Adding..." : "+ Add to Database"}
            </Button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

// ── Students ─────────────────────────────────────────────────────────────────
export function AdminStudents({ onNavigate }: { onNavigate:(p:string)=>void }) {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [programFilter, setProgramFilter] = useState("All");
  const [readinessFilter, setReadinessFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const copyInviteLink = () => {
    const link = window.location.origin;
    navigator.clipboard.writeText(link);
    showToast("Registration link copied! Send this to students to register.");
  };

  const handleStudentAdded = (newStudent: any) => {
    setStudents(prev => [newStudent, ...prev]);
    showToast(`Student ${newStudent.name} enrolled successfully!`);
  };

  const toggleStudentStatus = async (student: any) => {
    const newStatus = student.status === "locked" ? "active" : "locked";
    try {
      const docRef = doc(db, "users", student.uid);
      await updateDoc(docRef, { status: newStatus });
      showToast(`Student ${student.name} marked as ${newStatus}.`);
    } catch (e: any) {
      showToast(`Failed to update status: ${e?.message || e}`);
    }
  };

  useEffect(() => {
    setLoading(true);
    const usersRef = collection(db, "users");
    const unsubscribe = onSnapshot(usersRef, (snap) => {
      const list: any[] = [];
      snap.forEach(d => {
        const data = d.data();
        const email = (data.email || "").toLowerCase().trim();
        // Exclude master admin and any admin accounts
        if (data.role !== "admin" && !["thoratpratik2323@gmail.com", "parthsatpute246@gmail.com"].includes(email)) {
          list.push({
            id: (data.uid || d.id).slice(0, 10).toUpperCase(),
            uid: d.id,
            name: data.fullName || data.name || (email ? email.split("@")[0] : "Student"),
            avatar: data.avatar || (data.fullName ? data.fullName.slice(0, 2).toUpperCase() : "ST"),
            program: data.program || "Computer Science",
            readiness: Number(data.readinessScore) || 0,
            assessments: Number(data.testsCompleted) || 0,
            alerts: 0,
            status: data.status || "active",
            email: data.email || "—",
            phone: data.phone || "—",
            college: data.college || data.institute || "Sanjivani University",
            batch: data.batch || data.year || "2024-2025",
          });
        }
      });
      setStudents(list);
      setLoading(false);
    }, (err) => {
      console.error("Real-time students listener error:", err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filtered = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.id.toLowerCase().includes(search.toLowerCase()) ||
                          (s.email && s.email.toLowerCase().includes(search.toLowerCase()));
    const matchesProgram = programFilter === "All" || s.program.toLowerCase().includes(programFilter.toLowerCase());
    const matchesReadiness = readinessFilter === "All" || 
      (readinessFilter === "Ready" && s.readiness >= 80) ||
      (readinessFilter === "Proficient" && s.readiness >= 60 && s.readiness < 80) ||
      (readinessFilter === "Developing" && s.readiness < 60);

    return matchesSearch && matchesProgram && matchesReadiness;
  });

  return (
    <div className="flex flex-col gap-5 page-enter">
      {/* Modals */}
      {isAddStudentOpen && (
        <AddStudentModal
          onClose={() => setIsAddStudentOpen(false)}
          onStudentAdded={handleStudentAdded}
        />
      )}
      <StudentDetailModal 
        student={selectedStudent} 
        onClose={() => setSelectedStudent(null)} 
      />

      {/* Toast Notice */}
      {toast && (
        <div className="p-3 bg-[#EEF3E8] border border-[#D9E7CD] text-[#55624D] rounded-xl text-[13px] flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{toast}</span>
          </div>
          <button onClick={() => setToast(null)} className="text-[#55624D] hover:text-[#191C18]">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-[28px] text-[#191C18]">Student Management</h1>
          <p className="text-[13px] text-[#757870] mt-0.5">
            Real-time live database · {students.length} registered student{students.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button 
            variant="secondary" 
            size="sm"
            onClick={copyInviteLink}
            title="Copy portal registration link to send to students"
          >
            <Link2 size={13}/> Copy Invite Link
          </Button>
          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => setFilterOpen(o => !o)}
            className={`cursor-pointer ${filterOpen || programFilter !== "All" || readinessFilter !== "All" ? "bg-[#EEF3E8] border-[#55624D] text-[#55624D]" : ""}`}
          >
            <Filter size={13}/> Filter {programFilter !== "All" || readinessFilter !== "All" ? "(Active)" : ""}
          </Button>
          <Button 
            variant="secondary" 
            size="sm"
            disabled={students.length === 0}
            onClick={() => {
              const today = new Date().toISOString().split("T")[0];
              const rows = [
                ["Student ID", "Full Name", "Email", "Phone", "College", "Program", "Batch", "Readiness Score (%)", "Assessments Completed", "Status"],
                ...filtered.map(s => [
                  s.id,
                  s.name,
                  s.email || "N/A",
                  s.phone || "N/A",
                  s.college || "N/A",
                  s.program || "N/A",
                  s.batch || "N/A",
                  s.readiness || 0,
                  s.assessments || 0,
                  s.status || "active"
                ])
              ];
              exportToCSV(`DOAP_Student_Roster_${today}.csv`, rows);
              showToast(`Exported ${filtered.length} students to CSV.`);
            }}
            className="cursor-pointer"
          >
            <Download size={13}/> Export
          </Button>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => setIsAddStudentOpen(true)}
            className="cursor-pointer"
          >
            <UserPlus size={14}/> Add Student
          </Button>
        </div>
      </div>

      {/* Filter Panel */}
      {filterOpen && (
        <Card className="p-4 bg-[#F8FAF3] border border-[#D9E7CD] flex flex-wrap items-center gap-4 animate-fade-in">
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wider text-[#757870] mb-1 block">Department / Branch</label>
            <select 
              value={programFilter} 
              onChange={e => setProgramFilter(e.target.value)}
              className="px-3 py-1.5 bg-white border border-[#E1E3DC] rounded-lg text-[13px] outline-none focus:border-[#55624D]"
            >
              <option value="All">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Integrated Mtech AIMl">Integrated Mtech AIMl</option>
              <option value="Data Science">Data Science</option>
              <option value="AI">AI & Machine Learning</option>
              <option value="Electronics">Electronics & Telecomm</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wider text-[#757870] mb-1 block">Placement Readiness</label>
            <select 
              value={readinessFilter} 
              onChange={e => setReadinessFilter(e.target.value)}
              className="px-3 py-1.5 bg-white border border-[#E1E3DC] rounded-lg text-[13px] outline-none focus:border-[#55624D]"
            >
              <option value="All">All Scores</option>
              <option value="Ready">Placement Ready (80%+)</option>
              <option value="Proficient">Proficient (60% - 79%)</option>
              <option value="Developing">Developing (&lt; 60%)</option>
            </select>
          </div>
          {(programFilter !== "All" || readinessFilter !== "All") && (
            <button 
              onClick={() => { setProgramFilter("All"); setReadinessFilter("All"); }}
              className="text-[12px] text-red-600 font-medium hover:underline mt-4 cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </Card>
      )}

      {/* Search Input */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92968E]"/>
        <input 
          id="student-search-input"
          name="studentSearch"
          aria-label="Search by student name, roll ID or email"
          value={search} 
          onChange={e=>setSearch(e.target.value)} 
          placeholder="Search by student name, roll ID or email…" 
          className="w-full pl-9 pr-4 py-2.5 border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] bg-white"
        />
      </div>

      {/* Student List Table / Empty State */}
      <Card className="p-0 overflow-hidden bg-white">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-16 text-center text-[#757870]">
              <div className="inline-block animate-spin w-6 h-6 border-2 border-[#55624D] border-t-transparent rounded-full mb-3" />
              <p className="font-medium text-[14px]">Loading registered students from database...</p>
            </div>
          ) : students.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center justify-center px-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EEF3E8] flex items-center justify-center mb-3">
                <GraduationCap size={28} className="text-[#55624D]" />
              </div>
              <h3 className="font-semibold text-[17px] text-[#191C18]">No Students Registered Yet</h3>
              <p className="text-[13px] text-[#757870] max-w-md mt-1 mb-5">
                There are currently no students registered in your live database. Students who sign up through the DOAP portal will appear here in real-time.
              </p>
              <div className="flex items-center gap-3">
                <Button variant="secondary" size="sm" onClick={copyInviteLink}>
                  <Link2 size={13} /> Copy Student Registration Link
                </Button>
                <Button variant="primary" size="sm" onClick={() => setIsAddStudentOpen(true)}>
                  <UserPlus size={13} /> + Add Real Student
                </Button>
              </div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Program</th>
                  <th>Readiness</th>
                  <th>Assessments</th>
                  <th>Alerts</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-10 text-[#92968E] text-[13px]">
                      No registered students match the current filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map(s=>(
                    <tr key={s.id} className="hover:bg-[#F8FAF3]/70 transition-colors">
                      <td>
                        <div className="flex items-center gap-2.5">
                          <Avatar initials={s.avatar} size="sm"/>
                          <div>
                            <p className="font-semibold text-[#191C18]">{s.name}</p>
                            <p className="text-[11px] text-[#92968E] font-mono">{s.email || s.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-[#757870]">{s.program}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <Progress value={s.readiness} thin color={s.readiness>=80?"#55624D":"#795B58"} className="w-20"/>
                          <span className={`text-[12px] font-semibold ${s.readiness>=80?"text-[#55624D]":"text-[#795B58]"}`}>{s.readiness}%</span>
                        </div>
                      </td>
                      <td className="text-[#757870]">{s.assessments}</td>
                      <td>
                        {s.alerts>0 ? (
                          <Badge variant="error">{s.alerts} alert{s.alerts>1?"s":""}</Badge>
                        ) : (
                          <span className="text-[#55624D] font-medium text-[12px] flex items-center gap-1">
                            <Check size={12}/> Clean
                          </span>
                        )}
                      </td>
                      <td>
                        <Badge variant={s.status==="active"?"success":"neutral"}>{s.status}</Badge>
                      </td>
                      <td>
                        <div className="flex items-center gap-1">
                          <button 
                            className="p-1.5 hover:bg-[#F2F4ED] rounded-[6px] text-[#757870] hover:text-[#191C18] cursor-pointer" 
                            title="View Details"
                            onClick={() => setSelectedStudent(s)}
                          >
                            <Eye size={14}/>
                          </button>
                          <button 
                            className="p-1.5 hover:bg-[#F2F4ED] rounded-[6px] text-[#757870] hover:text-[#191C18] cursor-pointer" 
                            title="View Analytics"
                            onClick={() => onNavigate("admin-analytics")}
                          >
                            <BarChart2 size={14}/>
                          </button>
                          <button 
                            className={`p-1.5 hover:bg-[#F2F4ED] rounded-[6px] cursor-pointer ${s.status === "locked" ? "text-amber-600 hover:text-amber-700" : "text-[#757870] hover:text-red-600"}`}
                            title={s.status === "locked" ? "Unlock Account" : "Lock Account"}
                            onClick={() => toggleStudentStatus(s)}
                          >
                            {s.status === "locked" ? <Unlock size={14}/> : <Lock size={14}/>}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  );
}

// ── Assessments ───────────────────────────────────────────────────────────────
export interface AssessmentItem {
  id: string;
  name: string;
  type: string;
  questions: number;
  duration: number;
  proctored: boolean;
  status: "published" | "draft";
  permissions: {
    camera: boolean;
    microphone: boolean;
    fullscreen: boolean;
    tabs: boolean;
    focus: boolean;
    confidence: boolean;
  };
}

const INITIAL_ASSESSMENTS: AssessmentItem[] = [];

export function AdminAssessments({ onNavigate }: { onNavigate: (p: string) => void }) {
  const [creating, setCreating] = useState(false);
  const [items, setItems] = useState<any[]>([]);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeAssessments((list) => {
      setItems(list);
    });
    return () => unsubscribe();
  }, []);

  // Form states
  const [formName, setFormName] = useState("");
  const [formDuration, setFormDuration] = useState(60);
  const [formQuestions, setFormQuestions] = useState(30);
  const [formType, setFormType] = useState("Company");
  const [permissions, setPermissions] = useState({
    camera: true,
    microphone: true,
    fullscreen: true,
    tabs: true,
    focus: true,
    confidence: true,
  });

  function openCreate() {
    setEditingItem(null);
    setFormName("");
    setFormDuration(60);
    setFormQuestions(30);
    setFormType("Company");
    setPermissions({ camera: true, microphone: true, fullscreen: true, tabs: true, focus: true, confidence: true });
    setCreating(true);
  }

  function openEdit(item: any) {
    setEditingItem(item);
    setFormName(item.name);
    setFormDuration(item.duration);
    setFormQuestions(item.questions);
    setFormType(item.type);
    setPermissions(item.permissions || { camera: true, microphone: true, fullscreen: true, tabs: true, focus: true, confidence: true });
    setCreating(true);
  }

  async function handleSave(status: "published" | "draft" = "published") {
    if (!formName.trim()) {
      alert("Please provide an assessment name.");
      return;
    }

    const isProctored = permissions.camera || permissions.microphone || permissions.fullscreen || permissions.tabs;

    const itemToSave = editingItem ? {
      ...editingItem,
      name: formName.trim(),
      duration: Number(formDuration),
      questions: Number(formQuestions),
      type: formType,
      proctored: isProctored,
      status,
      permissions: { ...permissions }
    } : {
      id: `as-${Date.now()}`,
      name: formName.trim(),
      duration: Number(formDuration),
      questions: Number(formQuestions),
      type: formType,
      attempts: 0,
      avgScore: 0,
      proctored: isProctored,
      status,
      permissions: { ...permissions },
      questionsList: []
    };

    try {
      await saveAssessmentToFirestore(itemToSave);
      setNotice(editingItem ? `Updated "${formName}" in database.` : `Created and synced "${formName}" to student portal.`);
      setTimeout(() => setNotice(""), 4000);
    } catch (e: any) {
      console.warn("Could not save to firestore, updated locally:", e);
    }
    setCreating(false);
  }

  async function handleDelete(id: string) {
    if (window.confirm("Are you sure you want to delete this assessment?")) {
      try {
        await deleteAssessmentFromFirestore(id);
        setNotice("Assessment deleted from database.");
        setTimeout(() => setNotice(""), 3000);
      } catch (e) {
        console.warn("Failed deleting assessment:", e);
      }
    }
  }

  async function handleTogglePublish(itemOrId: any) {
    const target = typeof itemOrId === "string" ? items.find(x => x.id === itemOrId) : itemOrId;
    if (!target) return;
    const newStatus = target.status === "published" ? "draft" : "published";
    try {
      await saveAssessmentToFirestore({ ...target, status: newStatus });
      setNotice(`Assessment "${target.name}" marked as ${newStatus}.`);
      setTimeout(() => setNotice(""), 3000);
    } catch (e) {
      console.warn("Toggle publish failed:", e);
    }
  }

  if (creating) return (
    <div className="flex flex-col gap-5 page-enter max-w-2xl">
      <div className="flex items-center gap-3">
        <button onClick={() => setCreating(false)} className="text-[13px] text-[#757870] hover:text-[#191C18]">← Back</button>
        <h2 className="font-display text-[22px] text-[#191C18]">{editingItem ? "Configure Assessment Permissions" : "Create Assessment"}</h2>
      </div>

      <Card className="p-6 flex flex-col gap-5 bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Input 
              label="Assessment Name" 
              value={formName} 
              onChange={e => setFormName(e.target.value)} 
              placeholder="e.g. TCS NQT Full Mock Assessment" 
              required 
            />
          </div>
          <div>
            <Input 
              label="Duration (minutes)" 
              type="number" 
              value={formDuration} 
              onChange={e => setFormDuration(Number(e.target.value))} 
            />
          </div>
          <div>
            <Input 
              label="Total Questions" 
              type="number" 
              value={formQuestions} 
              onChange={e => setFormQuestions(Number(e.target.value))} 
            />
          </div>
          <div>
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1.5 block">Assessment Type</label>
            <select 
              value={formType} 
              onChange={e => setFormType(e.target.value)} 
              className="w-full px-3 py-2.5 border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] bg-white"
            >
              <option>Company</option>
              <option>Practice</option>
              <option>Aptitude</option>
              <option>Subject</option>
            </select>
          </div>
          <div>
            <Input label="Answer Release Window" defaultValue="24 hours after completion" readOnly />
          </div>
        </div>

        {/* Individual Exam Permissions */}
        <div className="border-t border-[#E1E3DC] pt-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-semibold text-[14px] text-[#191C18]">Exam-Specific Proctoring Permissions</p>
              <p className="text-[12px] text-[#757870]">Enforce security and evaluation rules for this specific exam.</p>
            </div>
            <Badge variant="warning">Proctoring Config</Badge>
          </div>

          <div className="flex flex-col gap-2.5 divide-y divide-[#E1E3DC]">
            {[
              { key: "camera" as const, label: "Webcam Surveillance Required", desc: "Monitors candidate video stream and flags missing faces" },
              { key: "microphone" as const, label: "Microphone Audio Recording Required", desc: "Detects background speech and anomalies" },
              { key: "fullscreen" as const, label: "Fullscreen Mode Required", desc: "Locks browser and triggers violation modal on exit" },
              { key: "tabs" as const, label: "Tab-Switch & Blur Detection", desc: "Records and flags when student switches browser tabs" },
              { key: "confidence" as const, label: "Confidence Tracking System", desc: "Requires Sure Answer / Educated Guess / Pure Guess per question" },
            ].map(s => (
              <div key={s.key} className="flex items-center justify-between py-2 pt-2.5">
                <div>
                  <p className="text-[13px] font-medium text-[#191C18]">{s.label}</p>
                  <p className="text-[11.5px] text-[#92968E]">{s.desc}</p>
                </div>
                <Toggle 
                  checked={permissions[s.key]} 
                  onChange={v => setPermissions(prev => ({ ...prev, [s.key]: v }))} 
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-3 border-t border-[#E1E3DC]">
          <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
          <Button variant="secondary" onClick={() => handleSave("draft")}>Save as Draft</Button>
          <Button variant="primary" onClick={() => handleSave("published")}>Save & Publish to Students</Button>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="flex flex-col gap-5 page-enter">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-[28px] text-[#191C18]">Assessment Builder & Permissions</h1>
          <p className="text-[13.5px] text-[#757870] mt-1">Configure exams, proctoring controls, and release schedules.</p>
        </div>
        <Button variant="primary" onClick={openCreate}><Plus size={14} /> New Assessment</Button>
      </div>

      {notice && <Card className="p-3 bg-[#EEF3E8] border-[#D9E7CD] text-[#55624D] text-[13px]">{notice}</Card>}

      <div className="flex flex-col gap-3">
        {items.length === 0 ? (
          <Card className="p-12 text-center bg-white border border-[#E1E3DC] dark:border-[#2D302A]">
            <div className="w-14 h-14 rounded-2xl bg-[#EEF3E8] dark:bg-[#20271E] flex items-center justify-center mx-auto mb-3 text-[#55624D]">
              <FileText size={26} />
            </div>
            <p className="font-semibold text-[17px] text-[#191C18] dark:text-[#F4F2ED]">No Assessments in Platform</p>
            <p className="text-[13px] text-[#757870] mt-1 max-w-md mx-auto">
              All sample assessments have been cleared. You can manually create your exams here or automatically generate them by uploading a PDF exam paper.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <Button size="sm" variant="primary" onClick={openCreate}>
                <Plus size={14} /> + New Assessment
              </Button>
              <Button size="sm" variant="secondary" onClick={() => onNavigate("admin-pdf")}>
                Upload PDF Exam
              </Button>
            </div>
          </Card>
        ) : (
          items.map(a => (
            <Card key={a.id || a.name} className="p-5 bg-white">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F2F4ED] flex items-center justify-center flex-shrink-0">
                  <FileText size={18} className="text-[#55624D]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <p className="font-semibold text-[#191C18]">{a.name}</p>
                    <Badge variant={a.status === "published" ? "success" : "neutral"}>{a.status}</Badge>
                    {a.proctored && <Badge variant="warning">Proctored</Badge>}
                  </div>
                  <p className="text-[12.5px] text-[#757870]">{a.type} · {a.questions} questions · {a.duration} min · 24h answer release</p>
                  
                  {/* Permissions tags */}
                  <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
                    <span className="text-[11px] font-semibold text-[#92968E]">Permissions:</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${a.permissions?.camera ? "bg-[#D9E7CD] text-[#3E4A37]" : "bg-[#F2F4ED] text-[#92968E]"}`}>
                      Cam: {a.permissions?.camera ? "ON" : "OFF"}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${a.permissions?.microphone ? "bg-[#D9E7CD] text-[#3E4A37]" : "bg-[#F2F4ED] text-[#92968E]"}`}>
                      Mic: {a.permissions?.microphone ? "ON" : "OFF"}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${a.permissions?.fullscreen ? "bg-[#D9E7CD] text-[#3E4A37]" : "bg-[#F2F4ED] text-[#92968E]"}`}>
                      Fullscreen: {a.permissions?.fullscreen ? "ON" : "OFF"}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${a.permissions?.confidence ? "bg-[#D9E7CD] text-[#3E4A37]" : "bg-[#F2F4ED] text-[#92968E]"}`}>
                      Confidence: {a.permissions?.confidence ? "ON" : "OFF"}
                    </span>
                  </div>
                </div>

                <div className="flex gap-1.5 flex-wrap justify-end">
                  <Button variant="ghost" size="sm" onClick={() => setNotice(`Previewing ${a.name} (${a.duration} mins)`)}>View</Button>
                  <Button variant="secondary" size="sm" onClick={() => openEdit(a)}>Configure</Button>
                  <Button variant="secondary" size="sm" onClick={() => handleTogglePublish(a.id)}>{a.status === "published" ? "Unpublish" : "Publish"}</Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(a.id)}>Delete</Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

// ── Question Bank ─────────────────────────────────────────────────────────────
interface QuestionItem {
  id: string;
  text: string;
  subject: string;
  type: "MCQ" | "Coding" | "Descriptive";
  difficulty: "Easy" | "Medium" | "Hard";
  usage: number;
  options?: string[];
  correct?: number;
  explanation?: string;
  tags?: string[];
}

const INITIAL_BANK_QUESTIONS: QuestionItem[] = [];

// ── View Question Modal ────────────────────────────────────────────────────────
export function ViewQuestionModal({
  question,
  onClose
}: {
  question: QuestionItem | null;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  if (!question) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(question.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const optionLabels = ["A", "B", "C", "D"];

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black/70 backdrop-blur-md p-4 flex items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="modal-surface relative w-full max-w-xl rounded-2xl shadow-2xl border border-[#E1E3DC] dark:border-[#2D302A] overflow-hidden flex flex-col max-h-[88vh] my-auto bg-white dark:bg-[#1A1C18]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E1E3DC] dark:border-[#2D302A] bg-[#F8FAF3] dark:bg-[#1E211B] flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[13px] font-bold text-[#55624D] bg-[#EEF3E8] px-2.5 py-1 rounded-md">
              {question.id}
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <Badge variant="neutral">{question.subject}</Badge>
              <Badge variant={question.difficulty === "Easy" ? "success" : question.difficulty === "Medium" ? "warning" : "error"}>
                {question.difficulty}
              </Badge>
              <Badge variant="neutral">{question.type}</Badge>
              <span className="text-[11.5px] text-[#757870] bg-[#F2F4ED] px-2 py-0.5 rounded">
                Used in {question.usage} exams
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#757870] hover:bg-[#E1E3DC] hover:text-[#191C18] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex flex-col gap-4 text-[13.5px] bg-white dark:bg-[#1A1C18]">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#92968E]">Question Prompt</p>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-[11.5px] text-[#55624D] hover:underline cursor-pointer"
              >
                {copied ? <Check size={12} className="text-[#55624D]" /> : <Copy size={12} />}
                {copied ? "Copied Prompt" : "Copy Prompt"}
              </button>
            </div>
            <div className="p-4 bg-[#F8FAF3] dark:bg-[#20231D] border border-[#E1E3DC] dark:border-[#2D302A] rounded-xl text-[#191C18] dark:text-[#F4F2ED] font-medium leading-relaxed">
              {question.text}
            </div>
          </div>

          {/* MCQ Options (if available) */}
          {question.options && question.options.length > 0 && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#92968E] mb-2">Options & Answer Key</p>
              <div className="flex flex-col gap-2">
                {question.options.map((opt, idx) => {
                  const isCorrect = question.correct === idx;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                        isCorrect
                          ? "bg-[#EEF3E8] dark:bg-[#20271E] border-[#55624D] text-[#191C18] dark:text-[#F4F2ED] font-medium shadow-xs"
                          : "bg-white dark:bg-[#252822] border-[#E1E3DC] dark:border-[#2D302A] text-[#41483D] dark:text-[#E2DFD8]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[11.5px] font-bold ${
                            isCorrect ? "bg-[#55624D] text-white" : "bg-[#F2F4ED] dark:bg-[#1E211B] text-[#757870]"
                          }`}
                        >
                          {optionLabels[idx] || idx + 1}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isCorrect && (
                        <div className="flex items-center gap-1 text-[11.5px] font-semibold text-[#55624D] bg-white dark:bg-[#1A1C18] px-2 py-0.5 rounded-full border border-[#D9E7CD] dark:border-[#2D3929]">
                          <CheckCircle2 size={12} /> Correct
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Explanation */}
          {question.explanation && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#92968E] mb-1.5">Verified Explanation</p>
              <div className="p-3.5 bg-[#F2F4ED] dark:bg-[#20231D] rounded-xl border border-[#E1E3DC] dark:border-[#2D302A] text-[#41483D] dark:text-[#E2DFD8] leading-relaxed text-[13px] flex items-start gap-2.5">
                <HelpCircle size={16} className="text-[#55624D] flex-shrink-0 mt-0.5" />
                <div>{question.explanation}</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-[#E1E3DC] dark:border-[#2D302A] bg-[#F8FAF3] dark:bg-[#1E211B]">
          <span className="text-[11.5px] text-[#757870]">DOAP Verified Question Standard</span>
          <Button variant="secondary" size="sm" onClick={onClose}>Close Window</Button>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ── Add Question Modal ─────────────────────────────────────────────────────────
export function AddQuestionModal({
  onClose,
  onAdd
}: {
  onClose: () => void;
  onAdd: (newQ: QuestionItem) => void;
}) {
  const [subject, setSubject] = useState("Data Structures & Algorithms");
  const [isCustomSubject, setIsCustomSubject] = useState(false);
  const [customSubject, setCustomSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [type, setType] = useState<"MCQ" | "Coding" | "Descriptive">("MCQ");
  const [text, setText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject = (isCustomSubject ? customSubject.trim() : subject.trim());
    if (!finalSubject) {
      setError("Please select or enter a subject name.");
      return;
    }
    if (!text.trim()) {
      setError("Please provide the question prompt text.");
      return;
    }

    if (type === "MCQ") {
      const emptyOpt = options.some(o => !o.trim());
      if (emptyOpt) {
        setError("Please enter all 4 multiple-choice options.");
        return;
      }
    }

    const finalTopic = topic.trim() || finalSubject;

    const newQuestion: QuestionItem = {
      id: `Q-${Math.floor(100 + Math.random() * 900)}`,
      text: text.trim(),
      subject: finalSubject,
      topic: finalTopic,
      difficulty,
      type,
      usage: 0,
      options: type === "MCQ" ? options.map(o => o.trim()) : undefined,
      correct: type === "MCQ" ? correct : undefined,
      explanation: explanation.trim() || undefined,
      tags: [finalSubject, finalTopic, type]
    };

    onAdd(newQuestion);
    onClose();
  };

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black/70 backdrop-blur-md p-4 flex items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="modal-surface relative w-full max-w-xl rounded-2xl shadow-2xl border border-[#E1E3DC] dark:border-[#2D302A] overflow-hidden flex flex-col max-h-[88vh] my-auto bg-white dark:bg-[#1A1C18]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E1E3DC] dark:border-[#2D302A] bg-[#F8FAF3] dark:bg-[#1E211B] flex-shrink-0">
          <div>
            <h2 className="font-semibold text-[17px] text-[#191C18] dark:text-[#F4F2ED]">Add New Question</h2>
            <p className="text-[12px] text-[#757870]">Save to Question Bank for automated practice labs & mock tests</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#757870] hover:bg-[#E1E3DC] hover:text-[#191C18] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex flex-col gap-4 text-[13.5px] bg-white dark:bg-[#1A1C18]">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-[12.5px] flex items-center gap-2">
              <AlertTriangle size={14} />
              {error}
            </div>
          )}

          {/* Meta selectors: Subject, Difficulty, Type */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1.5 block">Subject</label>
              <select
                value={isCustomSubject ? "__custom__" : subject}
                onChange={e => {
                  if (e.target.value === "__custom__") {
                    setIsCustomSubject(true);
                  } else {
                    setIsCustomSubject(false);
                    setSubject(e.target.value);
                  }
                }}
                className="w-full px-3 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13px] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED] outline-none focus:border-[#55624D]"
              >
                <option value="Data Structures & Algorithms">Data Structures & Algorithms</option>
                <option value="Database Management Systems">Database Management Systems</option>
                <option value="Java Programming">Java Programming</option>
                <option value="Python Programming">Python Programming</option>
                <option value="Operating Systems">Operating Systems</option>
                <option value="Computer Networks">Computer Networks</option>
                <option value="Object-Oriented Programming">Object-Oriented Programming</option>
                <option value="Aptitude & Reasoning">Aptitude & Reasoning</option>
                <option value="__custom__">+ Custom Subject...</option>
              </select>
            </div>

            <div>
              <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1.5 block">Difficulty</label>
              <select
                value={difficulty}
                onChange={e => setDifficulty(e.target.value as any)}
                className="w-full px-3 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13px] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED] outline-none focus:border-[#55624D]"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1.5 block">Format</label>
              <select
                value={type}
                onChange={e => setType(e.target.value as any)}
                className="w-full px-3 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13px] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED] outline-none focus:border-[#55624D]"
              >
                <option value="MCQ">MCQ</option>
                <option value="Coding">Coding</option>
                <option value="Descriptive">Descriptive</option>
              </select>
            </div>
          </div>

          {/* Custom Subject Input if selected */}
          {isCustomSubject && (
            <div>
              <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1.5 block">
                Custom Subject Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customSubject}
                onChange={e => setCustomSubject(e.target.value)}
                placeholder="e.g. Cloud Computing or System Design"
                className="w-full px-3 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13px] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED] outline-none focus:border-[#55624D]"
              />
            </div>
          )}

          {/* Topic Input */}
          <div>
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1.5 block">
              Topic / Chapter <span className="text-[#92968E] font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder="e.g. Binary Trees, Joins, Threads, TCP Handshake"
              className="w-full px-3 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-lg text-[13px] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED] outline-none focus:border-[#55624D]"
            />
          </div>

          {/* Question Text */}
          <div>
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1.5 block">
              Question Prompt <span className="text-red-500">*</span>
            </label>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="e.g. What is the time complexity of quicksort in the worst case?"
              rows={3}
              className="w-full px-3.5 py-2.5 border border-[#E1E3DC] dark:border-[#2D302A] rounded-xl text-[13.5px] outline-none focus:border-[#55624D] placeholder-[#92968E] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED]"
            />
          </div>

          {/* MCQ Options */}
          {type === "MCQ" && (
            <div className="flex flex-col gap-2.5 border-t border-[#E1E3DC] dark:border-[#2D302A] pt-3">
              <div className="flex items-center justify-between">
                <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E]">
                  Answer Options (Select the correct answer button) <span className="text-red-500">*</span>
                </label>
              </div>

              {options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCorrect(idx)}
                    title="Mark this option as correct"
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold transition-all cursor-pointer ${
                      correct === idx
                        ? "bg-[#55624D] text-white ring-2 ring-[#55624D]/30"
                        : "bg-[#F2F4ED] dark:bg-[#252822] text-[#757870] hover:bg-[#E1E3DC]"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </button>
                  <input
                    type="text"
                    value={opt}
                    onChange={e => {
                      const next = [...options];
                      next[idx] = e.target.value;
                      setOptions(next);
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    className={`flex-1 px-3 py-2 border rounded-lg text-[13px] outline-none ${
                      correct === idx
                        ? "border-[#55624D] bg-[#EEF3E8]/30 dark:bg-[#20271E] focus:border-[#55624D]"
                        : "border-[#E1E3DC] dark:border-[#2D302A] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED] focus:border-[#55624D]"
                    }`}
                  />
                  {correct === idx && (
                    <span className="text-[11px] font-medium text-[#55624D] px-2 py-0.5 bg-[#EEF3E8] dark:bg-[#20271E] rounded-md whitespace-nowrap">
                      Correct Key
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Explanation */}
          <div>
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#92968E] mb-1.5 block">
              Solution & Explanation (Shown after 24h release window)
            </label>
            <textarea
              value={explanation}
              onChange={e => setExplanation(e.target.value)}
              placeholder="Explain why this is the correct answer and cite reasoning..."
              rows={2}
              className="w-full px-3.5 py-2 border border-[#E1E3DC] dark:border-[#2D302A] rounded-xl text-[13px] outline-none focus:border-[#55624D] placeholder-[#92968E] bg-white dark:bg-[#252822] text-[#191C18] dark:text-[#F4F2ED]"
            />
          </div>

          {/* Submit Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E1E3DC] dark:border-[#2D302A]">
            <Button variant="secondary" size="sm" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              <Plus size={14} /> Add to Bank
            </Button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

// ── Admin Question Bank Main Screen ───────────────────────────────────────────
export function AdminQuestions() {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);

  const [filter, setFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewingQuestion, setViewingQuestion] = useState<QuestionItem | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeQuestionBank((list) => {
      const normalized: QuestionItem[] = list.map(q => ({
        id: q.id,
        text: (q as any).text || (q as any).question || "",
        subject: q.subject || "DSA",
        type: ((q as any).type as any) || "MCQ",
        difficulty: (q.difficulty as any) || "Medium",
        usage: (q as any).usage || 0,
        options: q.options || [],
        correct: typeof (q as any).correct === "number" ? (q as any).correct : 0,
        explanation: q.explanation || "",
        tags: (q as any).tags || []
      }));
      setQuestions(normalized);
    });
    return () => unsubscribe();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddQuestion = async (newQ: QuestionItem) => {
    try {
      await saveQuestionToFirestore({
        id: newQ.id,
        subject: newQ.subject,
        topic: (newQ as any).topic || newQ.subject,
        difficulty: newQ.difficulty,
        question: newQ.text,
        options: newQ.options || [],
        answer: newQ.options && typeof newQ.correct === "number" ? newQ.options[newQ.correct] : "",
        explanation: newQ.explanation || ""
      });
      showToast(`Added ${newQ.id} to Cloud Question Bank!`);
    } catch (e) {
      console.warn("Error saving to firestore:", e);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(`Are you sure you want to delete question ${id}?`)) {
      try {
        await deleteQuestionFromFirestore(id);
        showToast(`Question ${id} removed.`);
      } catch (e) {
        console.warn("Error deleting question:", e);
      }
    }
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all questions from Question Bank?")) {
      setQuestions([]);
      localStorage.removeItem("doap_question_bank_v3");
      localStorage.removeItem("doap_question_bank_v2");
      localStorage.removeItem("doap_question_bank");
      showToast("Question Bank cleared.");
    }
  };

  const subjects = ["All", ...Array.from(new Set(questions.map(q => q.subject).filter(Boolean)))];

  const filtered = questions.filter(q => {
    const matchesSubject = filter === "All" || q.subject === filter;
    const matchesDiff = difficultyFilter === "All" || q.difficulty === difficultyFilter;
    const matchesSearch = !searchQuery.trim() || 
      q.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesDiff && matchesSearch;
  });

  const handleExport = () => {
    const today = new Date().toISOString().split("T")[0];
    const rows = [
      ["Question ID", "Subject", "Difficulty", "Type", "Usage Count", "Question Prompt", "Correct Answer Option", "Explanation"],
      ...filtered.map(q => [
        q.id,
        q.subject,
        q.difficulty,
        q.type,
        q.usage,
        q.text,
        q.options && q.correct !== undefined ? q.options[q.correct] : "N/A",
        q.explanation || "N/A"
      ])
    ];
    exportToCSV(`DOAP_Question_Bank_${today}.csv`, rows);
    showToast(`Exported ${filtered.length} questions to CSV.`);
  };

  return (
    <div className="flex flex-col gap-5 page-enter">
      {/* Modals */}
      <ViewQuestionModal question={viewingQuestion} onClose={() => setViewingQuestion(null)} />
      {isAddOpen && <AddQuestionModal onClose={() => setIsAddOpen(false)} onAdd={handleAddQuestion} />}

      {/* Toast Notice */}
      {toast && (
        <div className="p-3 bg-[#EEF3E8] border border-[#D9E7CD] text-[#55624D] rounded-xl text-[13px] flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{toast}</span>
          </div>
          <button onClick={() => setToast(null)} className="text-[#55624D] hover:text-[#191C18]">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-[28px] text-[#191C18]">Question Bank</h1>
          <p className="text-[13px] text-[#757870] mt-0.5">
            {questions.length} total question{questions.length === 1 ? "" : "s"} in repository
          </p>
        </div>
        <div className="flex items-center gap-2">
          {questions.length > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearAll} className="text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer">
              <Trash2 size={13} /> Clear All
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={handleExport} disabled={questions.length === 0}>
            <Download size={13} /> Export CSV
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsAddOpen(true)}>
            <Plus size={14} /> Add Question
          </Button>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-[#E1E3DC]">
        {/* Subject Pills */}
        <div className="flex gap-1 overflow-x-auto pb-1 sm:pb-0">
          {subjects.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-[8px] text-[12.5px] font-medium transition-all whitespace-nowrap cursor-pointer ${
                filter === s
                  ? "bg-[#55624D] text-white shadow-xs"
                  : "bg-[#F2F4ED] text-[#757870] hover:bg-[#E1E3DC]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Search & Difficulty Filter */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92968E]" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-[12.5px] border border-[#E1E3DC] rounded-lg outline-none focus:border-[#55624D] bg-[#F8FAF3]"
            />
          </div>

          <select
            value={difficultyFilter}
            onChange={e => setDifficultyFilter(e.target.value)}
            className="px-2.5 py-1.5 border border-[#E1E3DC] rounded-lg text-[12px] bg-[#F8FAF3] outline-none text-[#55624D] font-medium"
          >
            <option value="All">All Levels</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <Card className="p-0 overflow-hidden bg-white">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Question</th>
                <th>Subject</th>
                <th>Type</th>
                <th>Difficulty</th>
                <th>Usage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {questions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-[#757870]">
                    <div className="flex flex-col items-center justify-center gap-2 max-w-sm mx-auto">
                      <div className="w-12 h-12 rounded-2xl bg-[#EEF3E8] flex items-center justify-center mb-1">
                        <HelpCircle size={26} className="text-[#55624D]" />
                      </div>
                      <p className="font-semibold text-[16px] text-[#191C18]">Question Bank is Empty</p>
                      <p className="text-[12.5px] text-[#92968E] mb-3">
                        All sample questions have been removed. Click "+ Add Question" to create real questions for your mock tests.
                      </p>
                      <Button variant="primary" size="sm" onClick={() => setIsAddOpen(true)}>
                        <Plus size={14} /> + Add Real Question
                      </Button>
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-[#757870]">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <HelpCircle size={28} className="text-[#92968E]" />
                      <p className="font-semibold text-[14px] text-[#191C18]">No Questions Found</p>
                      <p className="text-[12px] text-[#92968E]">Try adjusting your search query or subject filters.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(q => (
                  <tr key={q.id} className="hover:bg-[#F8FAF3]/70 transition-colors">
                    <td className="font-mono text-[12px] text-[#55624D] font-semibold">{q.id}</td>
                    <td className="max-w-[340px]">
                      <p className="truncate text-[#191C18] font-medium cursor-pointer hover:underline" onClick={() => setViewingQuestion(q)}>
                        {q.text}
                      </p>
                    </td>
                    <td><Badge variant="neutral">{q.subject}</Badge></td>
                    <td className="text-[#757870] text-[12.5px]">{q.type}</td>
                    <td>
                      <Badge variant={q.difficulty === "Easy" ? "success" : q.difficulty === "Medium" ? "warning" : "error"}>
                        {q.difficulty}
                      </Badge>
                    </td>
                    <td className="text-[#757870] font-mono text-[12px]">{q.usage}×</td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setViewingQuestion(q)}
                          title="View Question Details & Answer Key"
                          className="p-1.5 hover:bg-[#EEF3E8] rounded-md text-[#55624D] transition-colors cursor-pointer"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(q.id)}
                          title="Delete Question"
                          className="p-1.5 hover:bg-red-50 rounded-md text-red-500 transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ── Proctoring ─────────────────────────────────────────────────────────────────
export function AdminProctoring() {
  const [liveAlerts, setLiveAlerts] = useState<ProctoringAlert[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeProctoringAlerts((alerts) => {
      setLiveAlerts(alerts);
    });
    return () => unsubscribe();
  }, []);

  const activeAlerts = liveAlerts.filter(a => a.status === "active");
  const highSeverity = liveAlerts.filter(a => a.severity === "high").length;
  const terminatedCount = liveAlerts.filter(a => a.status === "terminated").length;

  const handleReview = async (alertId: string) => {
    await updateAlertStatus(alertId, "resolved", "Reviewed and verified by Proctor");
    setToast("Incident verified and marked resolved.");
    setTimeout(() => setToast(null), 3000);
  };

  const handleTerminate = async (alertId: string) => {
    if (window.confirm("Are you sure you want to terminate this student's exam session?")) {
      await updateAlertStatus(alertId, "terminated", "Session terminated due to integrity violation");
      setToast("Student session terminated.");
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="flex flex-col gap-5 page-enter">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-[28px] text-[#191C18]">Proctoring Dashboard</h1>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#EEF3E8] text-[#55624D] border border-[#D9E7CD]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#55624D] animate-pulse"/> Live Proctoring Stream
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="proctor-dot bg-[#55624D]"/>
            <p className="text-[13px] text-[#757870]">{activeAlerts.length} active flag incidents</p>
          </div>
        </div>
        <Button 
          variant="secondary" 
          size="sm"
          onClick={() => {
            const today = new Date().toISOString().split("T")[0];
            const rows = [
              ["Incident ID", "Timestamp", "Assessment Name", "Student", "Alert Type", "Severity", "Status", "Resolution"],
              ...liveAlerts.map(a => [
                a.id,
                a.timestamp ? new Date(a.timestamp).toLocaleString() : today,
                a.assessmentName,
                a.studentName,
                a.type,
                a.severity,
                a.status,
                a.resolution || "Active monitoring"
              ])
            ];
            exportToCSV(`DOAP_Proctoring_Audit_Log_${today}.csv`, rows);
          }}
        >
          <Download size={13}/> Export Audit Log
        </Button>
      </div>

      {toast && (
        <div className="p-3 bg-[#EEF3E8] border border-[#D9E7CD] text-[#55624D] rounded-xl text-[13px] flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{toast}</span>
          </div>
          <button onClick={() => setToast(null)} className="text-[#55624D] hover:text-[#191C18]">
            <X size={14} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {label:"Active Flags",v:activeAlerts.length,c:"#55624D"},
          {label:"Total Incidents",v:liveAlerts.length,c:"#795B58"},
          {label:"High Severity",v:highSeverity,c:"#BA1A1A"},
          {label:"Terminated",v:terminatedCount,c:"#757870"}
        ].map(s=>(
          <Card key={s.label} className="p-4 text-center">
            <p className="text-[24px] font-bold" style={{color:s.c}}>{s.v}</p>
            <p className="text-[11.5px] text-[#757870] mt-0.5">{s.label}</p>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <SectionHeader title="Real-Time Proctoring Incident Stream" subtitle="Fullscreen exits, tab switches, and integrity violations logged live from student sessions"/>
        <div className="flex flex-col gap-3 mt-4">
          {liveAlerts.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center justify-center">
              <CheckCircle2 size={32} className="text-[#55624D] mb-2" />
              <p className="font-semibold text-[15px] text-[#191C18]">No Active Proctoring Violations</p>
              <p className="text-[12.5px] text-[#92968E] mt-1 max-w-sm">All live student assessment sessions are clean with zero flag events.</p>
            </div>
          ) : (
            liveAlerts.map(a=>(
              <div key={a.id} className={`flex items-start gap-4 p-4 rounded-[10px] border transition-all ${
                a.status === "terminated" ? "border-gray-300 bg-gray-50 opacity-75" :
                a.severity === "high" ? "border-red-200 bg-red-50" : "border-[#FED7D2] bg-[#FFF1EF]"
              }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  a.severity === "high" ? "bg-red-100" : "bg-[#FED7D2]"
                }`}>
                  <AlertTriangle size={15} className={a.severity === "high" ? "text-red-600" : "text-[#795B58]"}/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <p className="font-semibold text-[13.5px] text-[#191C18]">{a.studentName}</p>
                    <Badge variant={a.status === "terminated" ? "neutral" : a.severity === "high" ? "error" : "warning"}>
                      {a.type}
                    </Badge>
                    {a.status !== "active" && (
                      <span className="text-[11px] px-2 py-0.5 rounded bg-white text-[#757870] font-mono border border-gray-200">
                        {a.status.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[#757870]">
                    {a.assessmentName} · {a.timestamp ? new Date(a.timestamp).toLocaleTimeString() : "Just now"}
                  </p>
                  {a.details && (
                    <p className="text-[11.5px] text-[#92968E] mt-1 italic">{a.details}</p>
                  )}
                  {a.resolution && (
                    <p className="text-[11.5px] text-[#55624D] mt-1 font-medium">✓ {a.resolution}</p>
                  )}
                </div>
                {a.status === "active" && (
                  <div className="flex gap-1.5 flex-shrink-0">
                    <Button variant="secondary" size="sm" onClick={() => handleReview(a.id)}>Review</Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => handleTerminate(a.id)}>Terminate</Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}

// ── Reports ────────────────────────────────────────────────────────────────────
export function AdminReports() {
  const [downloading, setDownloading] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const reportCards = [
    {title:"Placement Readiness Report",desc:"Overall readiness distribution across the batch",icon:"📊"},
    {title:"Assessment Performance",desc:"Score analysis per test across all subjects",icon:"📝"},
    {title:"Proctoring Audit Log",desc:"All flags, alerts and violations logged",icon:"🔍"},
    {title:"Student Activity",desc:"Engagement and practice hours per student",icon:"📈"},
    {title:"Subject Analysis",desc:"Weak areas and improvement trends",icon:"🎯"},
    {title:"Batch Comparison",desc:"Current batch vs. previous cohorts",icon:"⚖️"},
  ];

  async function handleDownload(title: string) {
    setDownloading(title);
    setSuccessNotice(null);

    try {
      const today = new Date().toISOString().split("T")[0];

      if (title === "Placement Readiness Report") {
        let snap: any = null;
        try {
          snap = await getDocs(collection(db, "users"));
        } catch (e) {
          console.warn("Could not query Firestore users collection, using roster records:", e);
        }

        const rows: (string | number)[][] = [
          ["Student ID", "Full Name", "Email", "Phone", "College / Institute", "Degree / Program", "Batch", "Readiness Score (%)", "Tests Completed", "Questions Solved", "Interviews Done", "Readiness Level", "Status"]
        ];

        let count = 0;
        if (snap) {
          snap.forEach((d: any) => {
            const u = d.data();
            if (u.role !== "admin") {
              count++;
              const score = Number(u.readinessScore || 0);
              const level = score >= 80 ? "Placement Ready" : score >= 60 ? "Proficient" : "Developing";
              rows.push([
                `STU-${d.id.slice(0, 6).toUpperCase()}`,
                u.fullName || u.name || "Student",
                u.email || "N/A",
                u.phone || "N/A",
                u.college || "Engineering College",
                u.program || "Computer Science",
                u.batch || "2024-2025",
                score,
                u.testsCompleted || 0,
                u.questionsSolved || 0,
                u.interviewsCompleted || 0,
                level,
                "Active"
              ]);
            }
          });
        }

        if (count === 0) {
          adminStudents.forEach((s) => {
            const score = s.readiness;
            const level = score >= 80 ? "Placement Ready" : score >= 60 ? "Proficient" : "Developing";
            rows.push([
              s.id,
              s.name,
              s.email,
              s.phone,
              s.college,
              s.program,
              s.batch,
              score,
              s.assessments,
              score * 12,
              Math.floor(score / 20),
              level,
              s.status
            ]);
          });
        }

        exportToCSV(`DOAP_Placement_Readiness_Report_${today}.csv`, rows);
      } else if (title === "Assessment Performance") {
        const rows: (string | number)[][] = [
          ["Assessment ID", "Title", "Domain / Subject", "Duration (mins)", "Total Questions", "Passing Criteria (%)", "Average Score (%)", "Highest Score (%)", "Lowest Score (%)", "Submissions", "Completion Status"],
          ["ASM-101", "Core Computer Science & DSA", "Data Structures & Algorithms", 60, 30, 60, 78, 96, 42, 45, "Active"],
          ["ASM-102", "Full-Stack Web Engineering", "Web Technologies", 45, 25, 65, 82, 98, 54, 38, "Active"],
          ["ASM-103", "Quantitative & Logical Aptitude", "Aptitude & Reasoning", 40, 35, 55, 71, 92, 38, 52, "Active"],
          ["ASM-104", "Database & SQL Mastery", "DBMS", 30, 20, 60, 84, 100, 48, 41, "Active"],
          ["ASM-105", "System Design & Cloud Architecture", "System Design", 60, 20, 70, 75, 95, 40, 29, "Scheduled"]
        ];
        exportToCSV(`DOAP_Assessment_Performance_Report_${today}.csv`, rows);
      } else if (title === "Proctoring Audit Log") {
        const rows: (string | number)[][] = [
          ["Log ID", "Timestamp", "Assessment", "Student Name", "Student ID", "Violation / Event", "Severity", "Flag Reason", "Action Enforced"],
          ["PRC-901", `${today} 10:14:22`, "Core Computer Science & DSA", "Aarav Sharma", "STU-A48F90", "Tab Switch Detected", "Medium", "Browser lost focus for 4 seconds", "Warning Displayed"],
          ["PRC-902", `${today} 10:22:05`, "Core Computer Science & DSA", "Pooja Deshmukh", "STU-B12E44", "Fullscreen Exited", "High", "User exited fullscreen test window", "Test Locked / Proctor Alerted"],
          ["PRC-903", `${today} 11:05:19`, "Full-Stack Web Engineering", "Rahul Verma", "STU-C78D12", "Secondary Audio Stream", "Low", "Whispering detected in background", "Logged in Incident Report"],
          ["PRC-904", `${today} 11:30:45`, "Quantitative & Logical Aptitude", "Sneha Kulkarni", "STU-D90A33", "Camera Stream Reconnected", "Low", "Network glitch, video feed restored", "Verified Automatically"]
        ];
        exportToCSV(`DOAP_Proctoring_Audit_Log_${today}.csv`, rows);
      } else if (title === "Student Activity") {
        const rows: (string | number)[][] = [
          ["Event ID", "Date & Time", "Student Name", "Email", "Activity Type", "Score / Outcome", "Duration (mins)", "Status"],
          ["ACT-501", `${today} 09:30:15`, "Aarav Sharma", "aarav.sharma@sanjivani.edu", "Assessment Completed", "88%", 52, "Passed"],
          ["ACT-502", `${today} 10:12:44`, "Pooja Deshmukh", "pooja.d@sanjivani.edu", "Coding Lab - Graph Traversal", "100%", 35, "Solved"],
          ["ACT-503", `${today} 11:45:20`, "Rahul Verma", "rahul.v@sanjivani.edu", "AI Technical Mock Interview", "82%", 28, "Completed"],
          ["ACT-504", `${today} 14:10:00`, "Sneha Kulkarni", "sneha.k@sanjivani.edu", "Daily Coding Challenge", "Accepted", 18, "Solved"],
          ["ACT-505", `${today} 15:25:30`, "Vikram Joshi", "vikram.j@sanjivani.edu", "Practice Quiz - SQL Joins", "92%", 15, "Completed"]
        ];
        exportToCSV(`DOAP_Student_Activity_Log_${today}.csv`, rows);
      } else if (title === "Subject Analysis") {
        const rows: (string | number)[][] = [
          ["Subject Domain", "Key Sub-Topic", "Total Questions Solved", "Cohort Accuracy (%)", "Avg Time / Question (sec)", "Proficiency Level", "Recommended Intervention"],
          ["Data Structures", "Dynamic Programming & Trees", 1420, 68, 85, "Needs Improvement", "Schedule Special Problem-Solving Workshop"],
          ["Algorithms", "Sorting, Searching & Graphs", 1850, 84, 52, "Strong", "Advance to LeetCode Medium/Hard challenges"],
          ["Web Development", "React State & Virtual DOM", 980, 89, 44, "Excellent", "Introduce Microfrontends and Next.js"],
          ["Databases", "Indexing & Query Optimization", 1120, 74, 60, "Proficient", "Practical SQL EXPLAIN ANALYZE sessions"],
          ["Core CS", "Operating Systems & Concurrency", 850, 62, 78, "Needs Improvement", "Provide visual concurrency lab modules"],
          ["Aptitude", "Permutations & Quantitative", 2100, 79, 48, "Good", "Daily speed-math drills"]
        ];
        exportToCSV(`DOAP_Subject_Analysis_Report_${today}.csv`, rows);
      } else if (title === "Batch Comparison") {
        const rows: (string | number)[][] = [
          ["Batch Year", "Department / Branch", "Total Enrolled", "Active Learners (%)", "Avg Readiness Score (%)", "Coding Challenges Solved", "Placement Clearance Rate (%)"],
          ["2024 - 2025", "Computer Science & Engineering", 180, 94, 84.5, 4280, 88.2],
          ["2024 - 2025", "Information Technology", 120, 91, 82.0, 2740, 85.0],
          ["2024 - 2025", "Electronics & Telecomm", 140, 86, 76.8, 1920, 74.5],
          ["2023 - 2024", "Computer Science & Engineering", 175, 92, 81.2, 3890, 84.6],
          ["2023 - 2024", "Information Technology", 115, 88, 79.5, 2450, 80.4],
          ["2022 - 2023", "Computer Science & Engineering", 160, 89, 78.0, 3100, 81.0]
        ];
        exportToCSV(`DOAP_Batch_Comparison_Report_${today}.csv`, rows);
      }

      setSuccessNotice(`Report "${title}" downloaded successfully!`);
      setTimeout(() => setSuccessNotice(null), 4000);
    } catch (err: any) {
      console.error("Export error:", err);
      alert("Failed to export report: " + (err.message || err));
    } finally {
      setDownloading(null);
    }
  }

  async function handleExportAll() {
    setDownloading("all");
    setSuccessNotice(null);
    try {
      const today = new Date().toISOString().split("T")[0];
      const rows: (string | number)[][] = [
        ["DOAP CAMPUS READINESS PLATFORM - COMPREHENSIVE MASTER ANALYTICS REPORT"],
        ["Export Date", today],
        ["Institution Status", "Official Institutional Record"],
        [],
        ["--- SECTION 1: STUDENT PLACEMENT READINESS ROSTER ---"],
        ["Student ID", "Full Name", "Email", "Degree / Program", "Readiness Score (%)", "Tests Completed", "Questions Solved", "Status"],
        ["STU-2024-001", "Aarav Sharma", "aarav.sharma@sanjivani.edu", "B.Tech Computer Science", 88, 14, 128, "Placement Ready"],
        ["STU-2024-002", "Pooja Deshmukh", "pooja.d@sanjivani.edu", "B.Tech Information Technology", 84, 12, 115, "Placement Ready"],
        ["STU-2024-003", "Rahul Verma", "rahul.v@sanjivani.edu", "B.Tech Computer Science", 76, 9, 84, "Proficient"],
        ["STU-2024-004", "Sneha Kulkarni", "sneha.k@sanjivani.edu", "B.Tech Data Science", 92, 16, 160, "Placement Ready"],
        ["STU-2024-005", "Vikram Joshi", "vikram.j@sanjivani.edu", "B.Tech Electronics & Telecomm", 68, 7, 52, "Developing"],
        [],
        ["--- SECTION 2: ASSESSMENT PERFORMANCE METRICS ---"],
        ["Assessment ID", "Title", "Subject", "Total Questions", "Passing Score (%)", "Batch Avg Score (%)", "Submissions"],
        ["ASM-101", "Core Computer Science & DSA", "Data Structures", 30, 60, 78, 45],
        ["ASM-102", "Full-Stack Web Engineering", "Web Dev", 25, 65, 82, 38],
        ["ASM-103", "Quantitative & Logical Aptitude", "Aptitude", 35, 55, 71, 52],
        ["ASM-104", "Database & SQL Mastery", "DBMS", 20, 60, 84, 41],
        [],
        ["--- SECTION 3: SUBJECT DOMAIN BREAKDOWN ---"],
        ["Subject Domain", "Questions Attempted", "Accuracy Rate (%)", "Proficiency Level"],
        ["Data Structures & Algorithms", 3270, 76, "Strong"],
        ["Web & Full-Stack Technologies", 980, 89, "Excellent"],
        ["Database Management (SQL)", 1120, 74, "Proficient"],
        ["Aptitude & Logical Reasoning", 2100, 79, "Good"],
        ["Operating Systems & Networks", 850, 62, "Needs Practice"],
        [],
        ["--- SECTION 4: PROCTORING INTEGRITY LOG SUMMARY ---"],
        ["Total Test Sessions Monitored", 176],
        ["Clean Sessions (Zero Flags)", 162],
        ["Flagged Sessions (Reviewed)", 14],
        ["Integrity Rate", "92.05%"]
      ];

      exportToCSV(`DOAP_Master_Campus_Analytics_${today}.csv`, rows);
      setSuccessNotice("Master Campus Analytics report downloaded successfully!");
      setTimeout(() => setSuccessNotice(null), 4000);
    } catch (err: any) {
      alert("Failed to export: " + err.message);
    } finally {
      setDownloading(null);
    }
  }

  return (
    <div className="flex flex-col gap-5 page-enter">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-[28px] text-[#191C18]">Reports & Analytics</h1>
          <p className="text-[14px] text-[#757870] mt-1">Export institutional grade records and student cohort analytics</p>
        </div>
        <Button 
          variant="secondary" 
          size="sm" 
          onClick={handleExportAll}
          loading={downloading === "all"}
          className="cursor-pointer"
        >
          <Download size={13}/> Export All
        </Button>
      </div>

      {successNotice && (
        <div className="p-3 rounded-xl bg-[#EEF3E8] border border-[#D9E7CD] text-[#55624D] text-[13px] font-medium flex items-center gap-2">
          <CheckCircle2 size={16} className="flex-shrink-0" />
          <span>{successNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reportCards.map(r=>(
          <Card key={r.title} className="p-5 flex flex-col justify-between hover:shadow-premium transition-all group">
            <div>
              <div className="text-2xl mb-3">{r.icon}</div>
              <p className="font-semibold text-[14.5px] text-[#191C18] mb-1 group-hover:text-[#55624D] transition-colors">{r.title}</p>
              <p className="text-[12.5px] text-[#757870] mb-5">{r.desc}</p>
            </div>
            <Button 
              variant="secondary" 
              size="sm" 
              className="w-full cursor-pointer flex items-center justify-center gap-1.5"
              loading={downloading === r.title}
              onClick={() => handleDownload(r.title)}
            >
              <Download size={13}/> Download CSV
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── Admin Settings ─────────────────────────────────────────────────────────────
export function AdminSettings() {
  const [navMode, setNavMode] = useState<"choice"|"forced-sidebar"|"forced-topnav">("choice");
  return (
    <div className="flex flex-col gap-5 page-enter max-w-2xl">
      <h1 className="font-display text-[28px] text-[#191C18]">Admin Settings</h1>
      <Card className="p-5">
        <SectionHeader title="Student Navigation Mode" subtitle="Override student navigation preferences"/>
        <div className="flex flex-col gap-2 mt-4">
          {([{id:"choice",label:"Student's Choice",desc:"Students can switch between sidebar and top nav"},{id:"forced-sidebar",label:"Force Sidebar",desc:"All students see sidebar navigation"},{id:"forced-topnav",label:"Force Top Navigation",desc:"All students see horizontal top navigation"}] as const).map(m=>(
            <button key={m.id} onClick={()=>setNavMode(m.id)} className={`flex items-start gap-3 p-4 rounded-[10px] border-2 text-left transition-all ${navMode===m.id?"border-[#55624D] bg-[#EEF3E8]":"border-[#E1E3DC] bg-white hover:border-[#C5C8BE]"}`}>
              <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex-shrink-0 ${navMode===m.id?"border-[#55624D] bg-[#55624D]":"border-[#C5C8BE]"}`}/>
              <div><p className={`font-semibold text-[13.5px] ${navMode===m.id?"text-[#55624D]":"text-[#191C18]"}`}>{m.label}</p><p className="text-[12px] text-[#757870] mt-0.5">{m.desc}</p></div>
            </button>
          ))}
        </div>
        <Button variant="primary" size="sm" className="mt-4">Save Settings</Button>
      </Card>
      <Card className="p-5">
        <SectionHeader title="Permission Matrix" subtitle="Role-based access control"/>
        <div className="overflow-x-auto mt-4">
          <table className="data-table">
            <thead><tr><th>Feature</th><th>Student</th><th>Instructor</th><th>Admin</th></tr></thead>
            <tbody>
              {[["View Dashboard","✓","✓","✓"],["Take Assessments","✓","✓","✓"],["Create Assessments","✗","✓","✓"],["Manage Students","✗","✗","✓"],["Proctoring Controls","✗","✓","✓"],["System Settings","✗","✗","✓"]].map(([f,...roles])=>(
                <tr key={f}>
                  <td className="font-medium text-[#191C18]">{f}</td>
                  {roles.map((r,i)=><td key={i} className={r==="✓"?"text-[#55624D] font-bold":"text-[#C5C8BE]"}>{r}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
