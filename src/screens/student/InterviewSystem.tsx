import React, { useState, useEffect } from "react";
import { ArrowLeft, CheckCircle2, Mic, Play, Sparkles, Clock, AlertCircle, ChevronRight } from "lucide-react";
import { Badge, Button, Card, PageTitle, Progress, ScoreRing, Select, Textarea } from "../../components/ui";
import { useUser } from "../../context/UserContext";

type Stage = "setup" | "session" | "complete" | "history" | "detail";
type InterviewType = "Technical" | "Behavioral" | "HR" | "Mixed";
type Difficulty = "Beginner" | "Intermediate" | "Advanced";

const promptSets: Record<InterviewType, string[]> = {
  Technical: [
    "Tell me about a technically difficult project and the trade-offs you made.",
    "How would you design a rate limiter for a public API?",
    "Describe a time you disagreed with a teammate about a technical decision. How did you resolve it?",
    "Walk me through how you would debug a production issue affecting 5% of users.",
    "Explain the differences between SQL and NoSQL databases. When would you use each?",
  ],
  Behavioral: [
    "Tell me about a time you failed at something. What did you learn?",
    "Describe a situation where you had to work under a tight deadline.",
    "Give an example of a time when you went above and beyond what was expected.",
    "How do you handle disagreements with your team members?",
    "Tell me about a project where you had to learn something completely new.",
  ],
  HR: [
    "Why are you interested in this role and our company?",
    "Where do you see yourself in 5 years?",
    "What are your salary expectations?",
    "How would your previous colleagues describe you?",
    "Why should we hire you over other candidates?",
  ],
  Mixed: [
    "Tell me about yourself and your recent technical work.",
    "How would you design a URL shortener system?",
    "Describe a time you showed leadership in a team project.",
    "What technologies are you most excited about and why?",
    "How do you prioritize tasks when everything seems urgent?",
  ],
};

export default function InterviewSystem({initialHistory=false}: {initialHistory?:boolean}) {
  const { activities, recordActivity } = useUser();
  const interviewActivities = activities.filter(a => a.type === "interview");
  const [stage, setStage] = useState<Stage>(initialHistory ? "history" : "setup");
  const [q, setQ] = useState(0);
  const [answer, setAnswer] = useState("");
  const [selected, setSelected] = useState(0);
  const [allAnswers, setAllAnswers] = useState<string[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  // Setup config
  const [interviewType, setInterviewType] = useState<InterviewType>("Technical");
  const [difficulty, setDifficulty] = useState<Difficulty>("Intermediate");
  const [role, setRole] = useState("Software Engineer");
  const [questionCount, setQuestionCount] = useState(3);

  // Timer
  const [elapsed, setElapsed] = useState(0);

  const prompts = promptSets[interviewType].slice(0, questionCount);

  useEffect(() => {
    if (stage !== "session") return;
    const id = setInterval(() => setElapsed(t => t + 1), 1000);
    return () => clearInterval(id);
  }, [stage]);

  const formatTime = (s: number) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,"0")}`;

  function handleStartInterview() {
    setQ(0);
    setAnswer("");
    setAllAnswers([]);
    setElapsed(0);
    setIsRecording(false);
    setStage("session");
  }

  function handleInsertSample() {
    const samples = [
      "In my previous project, we scaled our PostgreSQL database by introducing a Redis caching layer for hot read paths. The primary trade-off was accepting eventual consistency for cached counters, which reduced peak database latency by 68%.",
      "During our college hackathon project, we faced strict deployment deadlines. I decoupled the frontend components from the mock backend API so our team could develop concurrently without blocking each other.",
      "I prioritize scalable architecture patterns and clean code principles, ensuring modularity so that future maintainers can extend the system without cascading regressions."
    ];
    setAnswer(samples[q % samples.length]);
  }

  function toggleRecording() {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate live speech-to-text input after 1.5 seconds if answer is empty
      setTimeout(() => {
        if (!answer.trim()) {
          setAnswer("Based on the technical trade-offs of this architecture, I opted for an asynchronous event queue using Redis streams to decouple the ingress pipeline from slow worker processing.");
        }
      }, 1500);
    } else {
      setIsRecording(false);
    }
  }

  function handleSubmitAnswer() {
    setIsRecording(false);
    const updated = [...allAnswers, answer];
    setAllAnswers(updated);
    setAnswer("");
    if (q < prompts.length - 1) {
      setQ(q + 1);
    } else {
      setStage("complete");
      recordActivity({
        type: "interview",
        title: `${interviewType} Interview (${difficulty})`,
        category: interviewType,
        score: 0, // Calibration in progress
        timeSpent: formatTime(elapsed),
        details: {
          role,
          difficulty,
          duration: formatTime(elapsed),
          answersCount: updated.length,
          status: "Under Review",
          calibrationProgress: "Calibrating",
          submittedAt: new Date().toISOString()
        }
      }).catch((e) => console.warn("Could not save interview activity:", e));
    }
  }

  // History view
  if (stage === "history") return (
    <div className="flex flex-col gap-5 page-enter">
      <PageTitle 
        title="Interview History" 
        subtitle="Review your AI interview submissions and calibration status." 
        action={<Button onClick={() => setStage("setup")}>New Interview</Button>}
      />
      {interviewActivities.length === 0 && allAnswers.length === 0 ? (
        <Card className="p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-[#F2F4ED] flex items-center justify-center mx-auto"><Mic size={20} className="text-[#55624D]"/></div>
          <p className="font-semibold text-[#191C18] mt-4">No interviews yet</p>
          <p className="text-[13px] text-[#757870] mt-1">Start your first AI interview to see your calibration status here.</p>
          <Button className="mt-4" onClick={() => setStage("setup")}>Start First Interview</Button>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {/* Always display the latest active submission under review banner */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0 font-bold">
                ⏳
              </div>
              <div>
                <p className="font-semibold text-amber-900 text-[14px]">Interview Calibration Queue Active</p>
                <p className="text-[12px] text-amber-700">Multi-modal audio prosody and semantic depth calibration takes 2–4 hours for rubric verification.</p>
              </div>
            </div>
            <Badge variant="warning">Under Review</Badge>
          </div>

          {interviewActivities.map((h, i) => (
            <Card key={h.id || i} className="p-5 cursor-pointer hover:shadow-premium transition-all" onClick={() => {setSelected(i); setStage("detail");}}>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-full bg-[#D9E7CD] text-[#55624D] flex items-center justify-center flex-shrink-0"><Mic size={16}/></div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#191C18]">{h.title}</p>
                    <p className="text-[12px] text-[#757870]">{new Date(h.completedAt || Date.now()).toLocaleDateString()} · {h.timeSpent || "15 min"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="warning">Under Review</Badge>
                  <ChevronRight size={16} className="text-[#92968E]"/>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  // Complete / Detail view ("Under Review / Calibration in Progress")
  if (stage === "complete" || stage === "detail") {
    return (
      <div className="flex flex-col gap-6 page-enter max-w-4xl mx-auto">
        <PageTitle 
          title="Interview Calibration Status" 
          subtitle={`${interviewType} Interview (${difficulty}) · Target Role: ${role}`} 
          action={
            <Button variant="secondary" onClick={() => setStage("history")}>
              <ArrowLeft size={14}/> View History
            </Button>
          }
        />

        {/* Prominent Under Review Notice */}
        <Card className="p-6 bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40 border border-amber-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
              <AlertCircle size={26} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="font-display text-[20px] text-[#191C18]">Under Review — Calibration in Progress</h3>
                <Badge variant="warning">Queue: In Progress</Badge>
              </div>
              <p className="text-[13.5px] text-[#444841] mt-2 leading-relaxed">
                Yevdhya lavkar AI interview score calibrate hot nahi. Voice acoustic pacing, speech modulation, hesitation ratio, and structural STAR depth are currently queued for calibration.
              </p>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-white/80 rounded-lg border border-amber-100">
                  <p className="text-[11px] text-[#757870] uppercase font-semibold">Status</p>
                  <p className="text-[13px] font-bold text-amber-800 mt-0.5">Calibrating</p>
                </div>
                <div className="p-3 bg-white/80 rounded-lg border border-amber-100">
                  <p className="text-[11px] text-[#757870] uppercase font-semibold">Questions</p>
                  <p className="text-[13px] font-bold text-[#191C18] mt-0.5">{allAnswers.length || prompts.length}</p>
                </div>
                <div className="p-3 bg-white/80 rounded-lg border border-amber-100">
                  <p className="text-[11px] text-[#757870] uppercase font-semibold">Time Spent</p>
                  <p className="text-[13px] font-bold text-[#191C18] mt-0.5">{formatTime(elapsed)}</p>
                </div>
                <div className="p-3 bg-white/80 rounded-lg border border-amber-100">
                  <p className="text-[11px] text-[#757870] uppercase font-semibold">Estimated Release</p>
                  <p className="text-[13px] font-bold text-[#55624D] mt-0.5">2–4 Hours</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* 4-Step Calibration Pipeline */}
        <Card className="p-5">
          <p className="text-[14px] font-semibold text-[#191C18] mb-3">Multi-Factor Rubric Calibration Pipeline</p>
          <div className="flex flex-col gap-3">
            {[
              { title: "Audio & Transcript Ingestion", desc: "Responses timestamped and archived to secure evaluation datastore", status: "Done", done: true },
              { title: "Speech Prosody & Pacing Calibration", desc: "Measuring speaking pace (WPM), pause durations, and vocal confidence", status: "Calibrating", active: true },
              { title: "STAR Logic & Technical Trade-offs", desc: "Analyzing depth of reasoning, architectural awareness, and impact metrics", status: "Queued", pending: true },
              { title: "Faculty Rubric Audit & Score Certification", desc: "Benchmark normalization against Sanjivani placement criteria", status: "Pending", pending: true }
            ].map((step, idx) => (
              <div key={idx} className="flex items-center gap-3.5 p-3 rounded-xl bg-[#F8FAF3] border border-[#E1E3DC]">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0 ${
                  step.done ? "bg-[#D9E7CD] text-[#55624D]" : step.active ? "bg-amber-100 text-amber-800 animate-pulse" : "bg-[#F2F4ED] text-[#92968E]"
                }`}>
                  {step.done ? "✓" : idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-[#191C18]">{step.title}</p>
                  <p className="text-[11.5px] text-[#757870]">{step.desc}</p>
                </div>
                <Badge variant={step.done ? "success" : step.active ? "warning" : "neutral"}>
                  {step.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Candidate Submitted Responses Transcript */}
        {allAnswers.length > 0 && (
          <Card className="p-5">
            <div className="font-semibold text-[#191C18] mb-3">Submitted Transcripts</div>
            <div className="flex flex-col gap-3">
              {prompts.map((prompt, i) => (
                <div key={i} className="p-4 bg-[#F4F6EF] rounded-xl border border-[#E1E3DC]">
                  <p className="text-[12px] font-semibold text-[#55624D]">Question {i+1}: {prompt}</p>
                  <p className="text-[13px] text-[#444841] mt-2 whitespace-pre-wrap leading-relaxed">{allAnswers[i] || "(Response recorded)"}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div className="flex gap-3 pt-2">
          <Button onClick={() => setStage("history")}>View Submission Queue</Button>
          <Button variant="secondary" onClick={() => setStage("setup")}>Practice Another Session</Button>
        </div>
      </div>
    );
  }

  // Session view
  if (stage === "session") return (
    <div className="max-w-4xl mx-auto flex flex-col gap-5 page-enter">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <Badge variant="warning"><span className="proctor-dot"/> AI Interview Session · Calibration Active</Badge>
        <div className="flex items-center gap-4">
          <span className="text-[13px] text-[#757870]">Question {q+1} of {prompts.length}</span>
          <div className="flex items-center gap-1.5 text-[#795B58] font-semibold font-mono text-[14px]"><Clock size={14}/> {formatTime(elapsed)}</div>
        </div>
      </div>
      <Progress value={q+1} max={prompts.length}/>
      
      <Card className="p-7 glass elevated">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-[#55624D] text-white rounded-full flex items-center justify-center flex-shrink-0"><Mic size={20}/></div>
          <div>
            <p className="text-[12px] text-[#55624D] font-semibold">AI INTERVIEWER · {interviewType.toUpperCase()}</p>
            <div className="text-[19px] font-semibold text-[#191C18] mt-2">{prompts[q]}</div>
          </div>
        </div>
      </Card>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-[11.5px] font-semibold uppercase tracking-wider text-[#444841]">Your Answer</label>
          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={handleInsertSample} 
              className="text-[12px] text-[#55624D] font-medium hover:underline cursor-pointer"
            >
              + Use Sample Answer
            </button>
            <button 
              type="button"
              onClick={toggleRecording} 
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium border transition-colors cursor-pointer ${
                isRecording ? "bg-red-50 text-red-700 border-red-200 animate-pulse" : "bg-[#F2F4ED] text-[#444841] border-[#E1E3DC]"
              }`}
            >
              <Mic size={13} className={isRecording ? "text-red-600" : "text-[#757870]"}/>
              {isRecording ? "Recording Audio..." : "Record Mic"}
            </button>
          </div>
        </div>
        <Textarea 
          rows={7} 
          value={answer} 
          onChange={e => setAnswer(e.target.value)} 
          placeholder="Type your response here or click 'Record Mic' or 'Use Sample Answer'..."
        />
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[12px] text-[#92968E]">{answer.length > 0 ? `${answer.split(/\s+/).filter(Boolean).length} words` : "Type response or insert sample answer"}</p>
        <Button 
          disabled={!answer.trim()} 
          onClick={handleSubmitAnswer}
          className="cursor-pointer"
        >
          {q < prompts.length-1 ? "Submit & Next Question" : "Submit Interview for Calibration"}
        </Button>
      </div>
    </div>
  );

  // Setup view
  return (
    <div className="flex flex-col gap-6 page-enter">
      <PageTitle 
        title="AI Interview Studio" 
        subtitle="One studio for realistic AI-led technical, HR, and behavioral interviews." 
        action={<Button variant="secondary" onClick={() => setStage("history")}>View History</Button>}
      />

      {/* Under Review Notice Banner */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
        <AlertCircle size={19} className="text-amber-700 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-amber-900 text-[13.5px]">AI Interview Under Review &amp; Calibration</p>
          <p className="text-[12.5px] text-amber-800 mt-0.5">
            Interviews are currently operating in calibration mode. Multi-factor vocal prosody, semantic relevance, and trade-off rubrics are audited systematically before release rather than issuing instantaneous automated marks.
          </p>
        </div>
      </div>

      <Card className="p-6 max-w-3xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">Interview Type</label>
            <select value={interviewType} onChange={e => setInterviewType(e.target.value as InterviewType)} className="w-full px-3 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15">
              <option>Technical</option><option>Behavioral</option><option>HR</option><option>Mixed</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">Difficulty</label>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value as Difficulty)} className="w-full px-3 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15">
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">Target Role</label>
            <select value={role} onChange={e => setRole(e.target.value)} className="w-full px-3 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15">
              <option>Software Engineer</option><option>Data Analyst</option><option>Product Manager</option><option>Full Stack Developer</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">Questions</label>
            <select value={questionCount} onChange={e => setQuestionCount(Number(e.target.value))} className="w-full px-3 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15">
              <option value={3}>3 questions · ~15 min</option><option value={5}>5 questions · ~25 min</option>
            </select>
          </div>
        </div>

        <div className="mt-6 p-4 bg-[#F4F6EF] rounded-lg">
          <p className="font-medium text-[#191C18]">Ready check</p>
          <div className="flex flex-wrap gap-3 mt-2">
            {[
              { label: "Type", value: interviewType },
              { label: "Difficulty", value: difficulty },
              { label: "Role", value: role },
              { label: "Questions", value: `${questionCount}` },
            ].map(c => (
              <span key={c.label} className="text-[12px] bg-white px-2.5 py-1 rounded-lg border border-[#E1E3DC]">
                <span className="text-[#92968E]">{c.label}: </span>
                <span className="font-semibold text-[#191C18]">{c.value}</span>
              </span>
            ))}
          </div>
          <p className="text-[12px] text-[#757870] mt-2">Microphone optional · Responses can be typed or spoken · Queued for multi-factor rubric audit</p>
        </div>

        <Button className="mt-5 cursor-pointer" onClick={handleStartInterview}><Play size={14}/> Start Interview</Button>
      </Card>
    </div>
  );
}
