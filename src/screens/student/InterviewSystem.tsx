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
    setStage("session");
  }

  function handleSubmitAnswer() {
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
        score: 82,
        timeSpent: formatTime(elapsed),
        details: {
          role,
          difficulty,
          duration: formatTime(elapsed),
          answersCount: updated.length,
        }
      }).catch((e) => console.warn("Could not save interview activity:", e));
    }
  }

  // History view
  if (stage === "history") return (
    <div className="flex flex-col gap-5 page-enter">
      <PageTitle title="Interview history" subtitle="Review every AI interview and track your progress." action={<Button onClick={() => setStage("setup")}>New interview</Button>}/>
      {interviewActivities.length === 0 ? (
        <Card className="p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-[#F2F4ED] flex items-center justify-center mx-auto"><Mic size={20} className="text-[#55624D]"/></div>
          <p className="font-semibold text-[#191C18] mt-4">No interviews yet</p>
          <p className="text-[13px] text-[#757870] mt-1">Start your first AI interview to see your history here.</p>
          <Button className="mt-4" onClick={() => setStage("setup")}>Start first interview</Button>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {interviewActivities.map((h, i) => (
            <Card key={h.id || i} className="p-5 cursor-pointer hover:shadow-premium transition-all" onClick={() => {setSelected(i); setStage("detail");}}>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-full bg-[#D9E7CD] text-[#55624D] flex items-center justify-center flex-shrink-0"><Mic size={16}/></div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#191C18]">{h.title}</p>
                    <p className="text-[12px] text-[#757870]">{new Date(h.completedAt).toLocaleDateString()} · {h.timeSpent || "20 min"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-bold text-[18px] text-[#55624D]">{h.score}/100</p>
                  </div>
                  <Badge variant={h.score >= 80 ? "success" : h.score >= 70 ? "warning" : "error"}>{h.score >= 80 ? "Strong" : "Developing"}</Badge>
                  <ChevronRight size={16} className="text-[#92968E]"/>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  // Detail view
  if (stage === "detail" || stage === "complete") {
    const item = interviewActivities[selected];
    const h = stage === "complete" ? { type: interviewType, date: "Today", score: 82, duration: formatTime(elapsed), performance: "Strong", strengths: ["Structured answers", "Good technical depth", "Clear communication"], improve: "Quantify impact and state assumptions explicitly." } : (item ? { type: item.category || item.title, date: new Date(item.completedAt).toLocaleDateString(), score: item.score, duration: item.timeSpent || "25 min", performance: item.score >= 80 ? "Strong" : "Developing", strengths: ["Clear reasoning", "Strong domain knowledge"], improve: "Work on conciseness." } : { type: interviewType, date: "Recent", score: 80, duration: "20 min", performance: "Developing", strengths: [], improve: "" });
    return (
      <div className="flex flex-col gap-6 page-enter">
        <PageTitle title={stage === "complete" ? "Interview complete" : "Interview report"} subtitle={`${h.type} · ${h.date}`} action={<Button variant="secondary" onClick={() => setStage("history")}><ArrowLeft size={14}/> History</Button>}/>
        <div className="grid lg:grid-cols-[220px_1fr] gap-5">
          <Card className="p-6 flex justify-center"><ScoreRing score={h.score} label="Overall score"/></Card>
          <Card className="p-5">
            <div className="font-semibold text-[#191C18]">Performance analysis</div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {([["Communication", h.score - 3 + Math.floor(Math.random()*6)], ["Technical", h.score + Math.floor(Math.random()*4) - 2], ["Confidence", h.score + Math.floor(Math.random()*3)]] as [string, number][]).map(([l, v]) => (
                <div key={l} className="p-3 bg-[#F4F6EF] rounded-lg">
                  <p className="text-[11px] text-[#757870]">{l}</p>
                  <div className="font-bold text-[20px] mt-1">{Math.min(v,100)}</div>
                  <Progress value={Math.min(v,100)} thin/>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Answers review (for just-completed interview) */}
        {stage === "complete" && allAnswers.length > 0 && (
          <Card className="p-5">
            <div className="font-semibold text-[#191C18] mb-3">Your responses</div>
            <div className="flex flex-col gap-4">
              {prompts.map((prompt, i) => (
                <div key={i} className="p-4 bg-[#F4F6EF] rounded-lg">
                  <p className="text-[12px] font-semibold text-[#55624D]">Q{i+1}: {prompt}</p>
                  <p className="text-[13px] text-[#444841] mt-2">{allAnswers[i] || "Not answered"}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-5">
          <Card className="p-5">
            <div className="font-semibold text-[#191C18]">Strengths</div>
            <div className="mt-3 flex flex-col gap-2">{h.strengths.map((x: string) => <p className="text-[13px] text-[#757870]" key={x}><CheckCircle2 size={13} className="inline text-[#55624D] mr-2"/>{x}</p>)}</div>
          </Card>
          <Card className="p-5">
            <div className="font-semibold text-[#191C18]">Areas to improve</div>
            <p className="text-[13px] text-[#757870] mt-3">{h.improve}</p>
          </Card>
        </div>
        <Card className="p-5 bg-[#EEF3E8]">
          <div className="flex gap-3"><Sparkles size={18} className="text-[#55624D]"/><div><div className="font-semibold">AI feedback</div><p className="text-[13px] text-[#757870] mt-1">Your answers showed strong ownership and solid technical depth. For your next session, focus on concise openings and explicitly state assumptions.</p></div></div>
        </Card>
        {stage === "complete" && (
          <div className="flex gap-3">
            <Button onClick={() => setStage("history")}>View all history</Button>
            <Button variant="secondary" onClick={() => setStage("setup")}>Practice again</Button>
          </div>
        )}
      </div>
    );
  }

  // Session view
  if (stage === "session") return (
    <div className="max-w-4xl mx-auto flex flex-col gap-5 page-enter">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <Badge variant="success"><span className="proctor-dot"/> AI interview active</Badge>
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
      <Textarea label="Your answer" rows={7} value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Type your response here. Be specific and use examples…"/>
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-[#92968E]">{answer.length > 0 ? `${answer.split(/\s+/).filter(Boolean).length} words` : "Start typing…"}</p>
        <Button disabled={!answer.trim()} onClick={handleSubmitAnswer}>{q < prompts.length-1 ? "Submit & next" : "Complete interview"}</Button>
      </div>
    </div>
  );

  // Setup view
  return (
    <div className="flex flex-col gap-6 page-enter">
      <PageTitle title="Interview" subtitle="One studio for realistic AI-led technical, HR, and behavioral interviews." action={<Button variant="secondary" onClick={() => setStage("history")}>View history</Button>}/>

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
          <p className="text-[12px] text-[#757870] mt-2">Microphone optional · Responses can be typed · AI feedback generated after completion</p>
        </div>

        <Button className="mt-5" onClick={handleStartInterview}><Play size={14}/> Start interview</Button>
      </Card>
    </div>
  );
}
