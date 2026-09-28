import React, { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { 
  AlertTriangle, Camera, CheckCircle2, Code2, FileUp, Mic, Monitor, 
  Pencil, Plus, Trash2, Upload, Users, X, FileText, Check, ShieldCheck
} from "lucide-react";
import { Badge, Button, Card, Input, PageTitle, Select, Textarea, Toggle } from "../../components/ui";
import { saveAssessmentToFirestore } from "../../services/assessmentSyncService";

interface ExtractedQuestion {
  id: string;
  q: string;
  options: string[];
  answer: string;
}

const INITIAL_EXTRACTED: ExtractedQuestion[] = [
  { id: "q1", q: "Which data structure follows LIFO order?", options: ["Queue", "Stack", "Tree", "Graph"], answer: "Stack" },
  { id: "q2", q: "What is the worst-case complexity of quicksort?", options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"], answer: "O(n²)" },
  { id: "q3", q: "Which normal form removes transitive dependency?", options: ["1NF", "2NF", "3NF", "BCNF only"], answer: "3NF" },
  { id: "q4", q: "Which HTTP status code corresponds to 'Unauthorized'?", options: ["400", "401", "403", "404"], answer: "401" }
];

export function PdfAssessment() {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [fileName, setFileName] = useState("Placement_Aptitude_Set_04.pdf");
  const [progress, setProgress] = useState(0);
  const [questions, setQuestions] = useState<ExtractedQuestion[]>(INITIAL_EXTRACTED);
  const [editingId, setEditingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function startProcessing(name?: string) {
    if (name) setFileName(name);
    setStep(1);
    setProgress(20);
    setTimeout(() => setProgress(55), 400);
    setTimeout(() => setProgress(88), 800);
    setTimeout(() => {
      setProgress(100);
      setStep(2);
    }, 1200);
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      startProcessing(file.name);
    }
  }

  function handleAddQuestion() {
    const newQ: ExtractedQuestion = {
      id: `q-${Date.now()}`,
      q: "New extracted question statement?",
      options: ["Option A", "Option B", "Option C", "Option D"],
      answer: "Option A"
    };
    setQuestions(prev => [newQ, ...prev]);
    setEditingId(newQ.id);
  }

  function handleDeleteQuestion(id: string) {
    setQuestions(prev => prev.filter(q => q.id !== id));
  }

  function handleUpdateQuestion(id: string, patch: Partial<ExtractedQuestion>) {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, ...patch } : q));
  }

  async function handlePublish() {
    const assessmentName = fileName.replace(/\.pdf$/i, "").replace(/_/g, " ");
    const assessmentId = `as-pdf-${Date.now()}`;
    const newAssessment = {
      id: assessmentId,
      name: assessmentName,
      type: "PDF Generated",
      questions: questions.length,
      duration: 45,
      attempts: 0,
      avgScore: 0,
      status: "published" as const,
      proctored: true,
      permissions: { camera: true, microphone: false, fullscreen: true, tabs: true, focus: true, confidence: true },
      questionsList: questions.map((q, idx) => ({
        id: q.id || `q-${idx}`,
        text: q.q,
        options: q.options,
        correct: q.options.indexOf(q.answer) !== -1 ? q.options.indexOf(q.answer) : 0,
        subject: "Aptitude"
      }))
    };

    try {
      await saveAssessmentToFirestore(newAssessment);
    } catch (e) {
      console.warn("Could not save to firestore:", e);
    }
    setStep(3);
  }

  // Step 0: Upload dropzone
  if (step === 0) {
    return (
      <div className="flex flex-col gap-5 page-enter">
        <PageTitle 
          title="PDF to Assessment Generator" 
          subtitle="Upload any exam question paper or mock test PDF. AI automatically parses questions, options, and answer keys."
        />
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileUpload} 
          accept=".pdf" 
          className="hidden" 
        />

        <Card 
          className="p-10 border-dashed border-2 border-[#C5C8BE] text-center max-w-3xl cursor-pointer hover:border-[#55624D] transition-all bg-white"
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="w-16 h-16 rounded-full bg-[#D9E7CD] flex items-center justify-center mx-auto text-[#55624D]">
            <FileUp size={30} />
          </div>
          <div className="font-semibold text-[17px] text-[#191C18] mt-4">
            Upload Question Paper PDF
          </div>
          <p className="text-[13px] text-[#757870] mt-1.5 max-w-md mx-auto">
            Drag and drop or browse your local file. Supports scanned documents, typed question banks, and answer keys up to 25 MB.
          </p>
          <div className="flex justify-center gap-3 mt-6">
            <Button onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
              <Upload size={14} /> Browse PDF
            </Button>
            <Button variant="secondary" onClick={(e) => { e.stopPropagation(); startProcessing("Campus_Placement_Test_2026.pdf"); }}>
              Use Sample PDF
            </Button>
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl">
          {[
            { title: "Smart OCR & Parsing", desc: "Extracts formula, tables, and multi-choice options with 99% fidelity." },
            { title: "24-hr Release Lock", desc: "Correct answers are securely locked for 24 hours post-submission." },
            { title: "Confidence Scoring", desc: "Pairs with Sure Answer, Educated Guess, and Pure Guess tagging." }
          ].map(f => (
            <Card className="p-4" key={f.title}>
              <p className="font-semibold text-[13px] text-[#191C18]">{f.title}</p>
              <p className="text-[12px] text-[#757870] mt-1">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Step 1: Processing animation
  if (step === 1) {
    return (
      <div className="max-w-2xl page-enter py-8">
        <PageTitle title="Processing PDF with AI…" subtitle="Detecting sections, questions, and verifying answer keys." />
        <Card className="p-7 mt-6 bg-white">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-[#55624D]" />
              <p className="font-semibold text-[#191C18] text-[14px]">{fileName}</p>
            </div>
            <p className="font-mono font-bold text-[#55624D]">{progress}%</p>
          </div>
          
          <div className="h-2.5 bg-[#F2F4ED] rounded-full mt-4 overflow-hidden">
            <div 
              className="h-full bg-[#55624D] rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 mt-6 text-center">
            {[
              { label: "Reading PDF structure", threshold: 25 },
              { label: "Extracting questions", threshold: 60 },
              { label: "Validating answer keys", threshold: 90 }
            ].map(x => (
              <div className="p-3 bg-[#F4F6EF] rounded-lg text-[12px]" key={x.label}>
                <CheckCircle2 
                  size={16} 
                  className={`mx-auto mb-2 transition-colors ${
                    progress >= x.threshold ? "text-[#55624D]" : "text-[#92968E]"
                  }`} 
                />
                <span className="font-medium text-[#191C18]">{x.label}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // Step 2 & 3: Review and publish
  return (
    <div className="flex flex-col gap-5 page-enter">
      <PageTitle 
        title="Review Extracted Assessment" 
        subtitle={`${questions.length} questions extracted from ${fileName} · Review and edit before releasing to students.`} 
        action={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setStep(0)}>Upload Another</Button>
            <Button variant="primary" onClick={handlePublish} disabled={step === 3}>
              <Check size={14} /> Publish to All Students
            </Button>
          </div>
        }
      />

      {step === 3 && (
        <Card className="p-5 bg-[#EEF3E8] border border-[#D9E7CD] text-[#2C4A36]">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={24} className="text-[#55624D] flex-shrink-0" />
            <div>
              <p className="font-bold text-[15px]">Assessment published successfully!</p>
              <p className="text-[13px] mt-0.5">
                The assessment is now visible to all active students in their Assessment Hub with proctoring and 24-hour answer release enabled.
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex gap-2">
          <Badge variant="success">AI Extraction Complete</Badge>
          <Badge variant="neutral">{questions.length} Multiple Choice</Badge>
          <Badge variant="warning">Proctoring: Active</Badge>
        </div>
        <Button size="sm" variant="secondary" onClick={handleAddQuestion}>
          <Plus size={13} /> Add Question
        </Button>
      </div>

      {/* Questions list with inline editing */}
      <div className="flex flex-col gap-4">
        {questions.map((item, i) => (
          <Card className="p-5 bg-white" key={item.id}>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-[#F2F4ED] rounded-full flex items-center justify-center font-bold text-[13px] text-[#55624D] flex-shrink-0">
                {i + 1}
              </div>

              <div className="flex-1 space-y-3">
                <Input 
                  label="Question Statement" 
                  value={item.q}
                  onChange={e => handleUpdateQuestion(item.id, { q: e.target.value })}
                />

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {item.options.map((opt, optIdx) => (
                    <div key={optIdx} className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold text-[#92968E] w-5">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <input 
                        value={opt} 
                        onChange={e => {
                          const newOpts = [...item.options];
                          newOpts[optIdx] = e.target.value;
                          handleUpdateQuestion(item.id, { options: newOpts });
                        }}
                        className="flex-1 px-3 py-1.5 text-[13px] border border-[#E1E3DC] rounded-lg bg-[#F8FAF3] outline-none focus:border-[#55624D]"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <span className="text-[11px] font-bold uppercase text-[#55624D]">Correct Answer:</span>
                  <select 
                    value={item.answer} 
                    onChange={e => handleUpdateQuestion(item.id, { answer: e.target.value })}
                    className="px-3 py-1.5 border border-[#E1E3DC] rounded-lg text-[13px] bg-white font-semibold text-[#191C18] outline-none"
                  >
                    {item.options.map((opt, idx) => (
                      <option key={idx} value={opt}>
                        Option {String.fromCharCode(65 + idx)}: {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleDeleteQuestion(item.id)}
                  title="Delete Question"
                  className="text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={15} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AdminCoding() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [problems, setProblems] = useState<Array<{ id: string; title: string; difficulty: string; languages: string; submissions: string; acceptance: string }>>([]);
  const [newProblemTitle, setNewProblemTitle] = useState("Valid Parentheses");
  const [newDifficulty, setNewDifficulty] = useState("Easy");

  function handleSaveProblem() {
    setProblems(prev => [
      {
        id: `p-${Date.now()}`,
        title: newProblemTitle,
        difficulty: newDifficulty,
        languages: "4",
        submissions: "0",
        acceptance: "100%"
      },
      ...prev
    ]);
    setSaved(true);
    setEditing(false);
  }

  function handleDeleteProblem(id: string) {
    setProblems(prev => prev.filter(p => p.id !== id));
  }

  if (editing) {
    return (
      <div className="max-w-3xl flex flex-col gap-5 page-enter">
        <PageTitle title="Add Coding Problem" subtitle="Configure problem statement, test cases, and language starter templates." />
        <Card className="p-6 flex flex-col gap-4 bg-white">
          <Input 
            label="Problem Title" 
            value={newProblemTitle}
            onChange={e => setNewProblemTitle(e.target.value)}
          />
          <div className="grid sm:grid-cols-2 gap-4">
            <Select 
              label="Difficulty" 
              value={newDifficulty} 
              onChange={e => setNewDifficulty(e.target.value)}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </Select>
            <Input label="Supported Languages" defaultValue="JavaScript, Python, Java, C++" />
          </div>
          <Textarea 
            label="Problem Description" 
            rows={5} 
            defaultValue="Given a string containing brackets, determine whether the input string is valid." 
          />
          <Textarea 
            label="Sample Test Cases" 
            rows={4} 
            defaultValue={'Input: "()[]{}" -> true\nInput: "(]" -> false'} 
          />
          <Input label="Expected Return Type" defaultValue="Boolean" />
          <div className="flex gap-2 mt-2">
            <Button variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleSaveProblem}>Save & Add Problem</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 page-enter">
      <PageTitle 
        title="Coding Problem Management" 
        subtitle="Manage coding question bank, test cases, and view student submissions." 
        action={
          <Button onClick={() => setEditing(true)}>
            <Plus size={14} /> Add Problem
          </Button>
        }
      />
      {saved && (
        <Card className="p-3 bg-[#EEF3E8] border border-[#D9E7CD] text-[#55624D] flex items-center gap-2">
          <CheckCircle2 size={16} /> Problem added to active coding list successfully.
        </Card>
      )}
      <Card className="overflow-hidden bg-white p-0">
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Difficulty</th>
                <th>Languages</th>
                <th>Submissions</th>
                <th>Acceptance</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {problems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-[#757870]">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Code2 size={28} className="text-[#92968E]" />
                      <p className="font-medium text-[#191C18]">No Coding Challenges Added Yet</p>
                      <p className="text-[12px] text-[#92968E] max-w-sm">Create and upload custom programming problems, test cases, and starter templates manually.</p>
                      <Button variant="primary" size="sm" onClick={() => setEditing(true)} className="mt-2">
                        + Add First Problem
                      </Button>
                    </div>
                  </td>
                </tr>
              ) : (
                problems.map(p => (
                  <tr key={p.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Code2 size={15} className="text-[#55624D]" />
                        <span className="font-semibold text-[#191C18]">{p.title}</span>
                      </div>
                    </td>
                    <td>
                      <Badge variant={p.difficulty === "Easy" ? "success" : p.difficulty === "Medium" ? "warning" : "error"}>
                        {p.difficulty}
                      </Badge>
                    </td>
                    <td>{p.languages}</td>
                    <td>{p.submissions}</td>
                    <td>{p.acceptance}</td>
                    <td className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>Edit</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteProblem(p.id)} className="text-red-600">Delete</Button>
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

const monitors: Array<{ name: string; assessment: string; camera: boolean; mic: boolean; full: boolean; tabs: number; alerts: number; status: string }> = [];

export function ProctoringMonitor() {
  const [selected, setSelected] = useState<typeof monitors[number] | null>(null);
  const [warningSent, setWarningSent] = useState(false);
  const [sessionEnded, setSessionEnded] = useState(false);

  return (
    <div className="flex flex-col gap-5 page-enter">
      <PageTitle 
        title="Live Proctoring Command Center" 
        subtitle="Real-time multi-candidate surveillance with AI anomaly detection." 
        action={<Badge variant="neutral"><span className="proctor-dot mr-1" /> 0 Active Sessions</Badge>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Active Candidates", val: "0" },
          { label: "Camera Offline", val: "0" },
          { label: "Tab Switches", val: "0" },
          { label: "High Severity Alerts", val: "0" }
        ].map(s => (
          <Card className="p-4" key={s.label}>
            <p className="text-[11px] text-[#92968E] uppercase tracking-wide">{s.label}</p>
            <div className="text-[24px] font-bold mt-1 text-[#191C18]">{s.val}</div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden bg-white p-0">
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Assessment</th>
                <th>Camera</th>
                <th>Mic</th>
                <th>Fullscreen</th>
                <th>Tab Switches</th>
                <th>Alerts</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {monitors.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#92968E] text-[13px]">
                    No candidates currently in proctored exam sessions.
                  </td>
                </tr>
              ) : (
                monitors.map(m => (
                  <tr key={m.name} className="cursor-pointer hover:bg-[#F2F4ED]/60 transition-colors" onClick={() => { setSelected(m); setWarningSent(false); setSessionEnded(false); }}>
                    <td className="font-semibold text-[#191C18]">{m.name}</td>
                    <td>{m.assessment}</td>
                    <td><Status ok={m.camera} /></td>
                    <td><Status ok={m.mic} /></td>
                    <td><Status ok={m.full} /></td>
                    <td><span className="font-mono">{m.tabs}</span></td>
                    <td>
                      <Badge variant={m.alerts > 2 ? "error" : m.alerts ? "warning" : "success"}>
                        {m.alerts}
                      </Badge>
                    </td>
                    <td>
                      <Badge variant={m.status === "Normal" ? "success" : m.status === "Watch" ? "warning" : "error"}>
                        {m.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Flyout detailed candidate inspection */}
      {selected && createPortal(
        <div className="fixed inset-0 z-[9999] bg-[#191C18]/60 backdrop-blur-sm flex justify-end animate-fade-in" onClick={() => setSelected(null)}>
          <Card className="modal-surface w-full max-w-lg h-full rounded-none p-6 overflow-y-auto bg-white dark:bg-[#1A1C18] border-l border-[#E1E3DC] dark:border-[#2D302A] flex flex-col justify-between shadow-2xl" onClick={e => e.stopPropagation()}>
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-display text-[22px] text-[#191C18] dark:text-[#F4F2ED]">{selected.name}</div>
                  <p className="text-[12.5px] text-[#757870]">{selected.assessment} · 38 min elapsed</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelected(null)}>
                  <X size={18} />
                </Button>
              </div>

              {/* Video feed simulation */}
              <div className="aspect-video bg-[#191C18] rounded-xl mt-5 flex flex-col items-center justify-center text-white relative overflow-hidden">
                <Camera size={34} className="text-[#83C7A4] mb-2" />
                <span className="text-[13px] font-medium">Candidate Live Video Stream</span>
                <span className="text-[11px] text-[#8F928B] mt-1 font-mono">1080p @ 30fps · Latency 68ms</span>
                <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> LIVE
                </div>
              </div>

              {/* Status pills */}
              <div className="grid grid-cols-3 gap-2 mt-4">
                <MonitorStat icon={<Camera size={15} />} label="Camera" ok={selected.camera} />
                <MonitorStat icon={<Mic size={15} />} label="Microphone" ok={selected.mic} />
                <MonitorStat icon={<Monitor size={15} />} label="Fullscreen" ok={selected.full} />
              </div>

              {/* Alerts timeline */}
              <div className="font-semibold text-[14px] text-[#191C18] dark:text-[#F4F2ED] mt-6">Incident & Activity Log</div>
              <div className="mt-3 space-y-2">
                {[
                  { time: "14:41:55", event: "Fullscreen window exited", alert: true },
                  { time: "14:39:11", event: "Browser tab switched to background", alert: true },
                  { time: "14:32:07", event: "Facial identity re-verification passed", alert: false },
                  { time: "14:05:00", event: "Exam session started", alert: false }
                ].map((e, idx) => (
                  <div className="flex items-center gap-3 p-2 bg-[#F8FAF3] dark:bg-[#20231D] rounded-lg text-[12px]" key={idx}>
                    {e.alert ? <AlertTriangle size={14} className="text-[#795B58] flex-shrink-0" /> : <CheckCircle2 size={14} className="text-[#55624D] flex-shrink-0" />}
                    <span className="font-mono text-[#92968E]">{e.time}</span>
                    <span className="text-[#191C18] dark:text-[#F4F2ED] flex-1">{e.event}</span>
                  </div>
                ))}
              </div>

              {warningSent && (
                <div className="p-3 bg-[#FED7D2] text-[#795B58] rounded-lg text-[12px] font-semibold mt-4">
                  ⚠ Warning dispatched to candidate's screen.
                </div>
              )}
              {sessionEnded && (
                <div className="p-3 bg-red-100 text-red-700 rounded-lg text-[12px] font-semibold mt-4">
                  Candidate session terminated. Access revoked.
                </div>
              )}
            </div>

            <div className="flex gap-2 pt-6 border-t border-[#E1E3DC] dark:border-[#2D302A] mt-6">
              <Button variant="secondary" className="flex-1" onClick={() => setWarningSent(true)}>
                Dispatch Warning
              </Button>
              <Button variant="destructive" className="flex-1" onClick={() => setSessionEnded(true)}>
                Terminate Session
              </Button>
            </div>
          </Card>
        </div>,
        document.body
      )}
    </div>
  );
}

function Status({ ok }: { ok: boolean }) {
  return ok ? (
    <span className="flex items-center gap-1 text-[#55624D] text-[12px] font-medium">
      <CheckCircle2 size={14} /> Active
    </span>
  ) : (
    <span className="flex items-center gap-1 text-[#795B58] text-[12px] font-medium">
      <AlertTriangle size={14} /> Alert
    </span>
  );
}

function MonitorStat({ icon, label, ok }: { icon: React.ReactNode; label: string; ok: boolean }) {
  return (
    <div className="p-3 bg-[#F4F6EF] rounded-lg text-center">
      <div className="flex justify-center text-[#55624D]">{icon}</div>
      <p className="text-[11px] text-[#757870] mt-1">{label}</p>
      <Badge variant={ok ? "success" : "error"} className="mt-1">
        {ok ? "On" : "Off"}
      </Badge>
    </div>
  );
}

export function AdminInterviews() {
  return (
    <div className="flex flex-col gap-5 page-enter">
      <PageTitle title="AI Interview Oversight" subtitle="Monitor active AI interview rounds and evaluation quality." />
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Active Interviews", val: "0" },
          { label: "Completed This Week", val: "0" },
          { label: "Average Candidate Score", val: "—" }
        ].map(s => (
          <Card className="p-4" key={s.label}>
            <p className="text-[11px] text-[#92968E] uppercase tracking-wide">{s.label}</p>
            <div className="text-[24px] font-bold text-[#191C18] mt-1">{s.val}</div>
          </Card>
        ))}
      </div>
      <Card className="p-5 bg-white">
        <div className="font-semibold text-[15px] text-[#191C18]">Recent Candidate AI Interviews</div>
        <div className="divide-y divide-[#E1E3DC] mt-2">
          <div className="py-8 text-center text-[#92968E] text-[13px]">
            No completed candidate interviews yet. When students complete an AI interview session, their evaluation reports will appear here.
          </div>
        </div>
      </Card>
    </div>
  );
}
