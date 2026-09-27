import React, { useEffect, useState } from "react";
import { Button, Badge, Card, Progress } from "../../components/ui";
import { PRACTICE_QUESTIONS } from "../../data/mockData";
import { useUser } from "../../context/UserContext";
import { reportProctoringAlert } from "../../services/proctoringSyncService";
import {
  ChevronRight, CheckCircle2, Clock, FlaskConical,
  ArrowLeft, RotateCcw, BookOpen, Sparkles, HelpCircle, Target, AlertTriangle,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────
type Step = "subjects"|"topics"|"level"|"config"|"practice"|"results";
type Level = "beginner"|"mediocre"|"advanced";
type Confidence = "educated-guess"|"pure-guess"|"sure-answer";

interface AnswerState {
  option:    number | null;      // selected MCQ option index
  confidence: Confidence | null; // selected confidence tag
}

// ─── Static data ───────────────────────────────────────────────────────────
const SUBJECTS = [
  { id:"dsa",    label:"Data Structures & Algorithms", topics:["Arrays","Strings","Linked Lists","Stacks","Queues","Trees","Graphs","Hashing","Sorting","Searching","Dynamic Programming","Greedy"] },
  { id:"dbms",   label:"Database Management Systems",  topics:["SQL","Normalization","Transactions","Indexes","Joins","Keys","ER Models","Concurrency","Database Design"] },
  { id:"java",   label:"Java Programming",             topics:["Classes","Objects","Inheritance","Polymorphism","Interfaces","Collections","Exceptions","Threads","JVM","Generics","Design Patterns"] },
  { id:"python", label:"Python",                       topics:["Syntax","OOP","Decorators","Generators","Comprehensions","Libraries","File I/O","Regex"] },
  { id:"os",     label:"Operating Systems",            topics:["Processes","Threads","Memory Management","Scheduling","Deadlocks","File Systems","I/O"] },
  { id:"cn",     label:"Computer Networks",            topics:["OSI Model","TCP/IP","DNS","HTTP","Routing","Switching","Security"] },
  { id:"oop",    label:"Object-Oriented Programming",  topics:["Encapsulation","Inheritance","Polymorphism","Abstraction","Design Patterns"] },
  { id:"se",     label:"Software Engineering",         topics:["SDLC","Agile","Testing","Design Patterns","UML","Project Management"] },
];

const CONFIDENCE_OPTIONS: Array<{ id: Confidence; label: string; sub: string; icon: React.ReactNode; color: string; activeBg: string; activeBorder: string; activeText: string }> = [
  {
    id:           "pure-guess",
    label:        "Pure Guess",
    sub:          "Just taking a shot in the dark.",
    icon:         <HelpCircle size={18} />,
    color:        "#8A625F",
    activeBg:     "bg-red-50",
    activeBorder: "border-red-400",
    activeText:   "text-red-700",
  },
  {
    id:           "educated-guess",
    label:        "Educated Guess",
    sub:          "I have a reasonable hunch.",
    icon:         <Sparkles size={18} />,
    color:        "#795B58",
    activeBg:     "bg-[#FED7D2]",
    activeBorder: "border-[#795B58]",
    activeText:   "text-[#755754]",
  },
  {
    id:           "sure-answer",
    label:        "Sure Answer",
    sub:          "I'm confident this is correct.",
    icon:         <Target size={18} />,
    color:        "#55624D",
    activeBg:     "bg-[#D9E7CD]",
    activeBorder: "border-[#55624D]",
    activeText:   "text-[#3E4A37]",
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────
function mkAnswers(len: number): AnswerState[] {
  return Array.from({ length: len }, () => ({ option: null, confidence: null }));
}

const PRACTICE_STORAGE_KEY = "doap-practice-session";

function loadPracticeSession() {
  try {
    return JSON.parse(localStorage.getItem(PRACTICE_STORAGE_KEY) || "null") as null | {
      step: Step; selected: string[]; topics: string[]; level: Level | null; numQ: number;
      timed: boolean; qIndex: number; answers: AnswerState[]; marked: boolean[];
    };
  } catch {
    return null;
  }
}

// ─── Main component ────────────────────────────────────────────────────────
export default function PracticeLab({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user, profile, recordActivity } = useUser();
  const [initialSession] = useState(loadPracticeSession);
  const [step,      setStep]      = useState<Step>(initialSession?.step || "subjects");
  const [selected,  setSelected]  = useState<string[]>(initialSession?.selected || []);
  const [topics,    setTopics]    = useState<string[]>(initialSession?.topics || []);
  const [level,     setLevel]     = useState<Level | null>(initialSession?.level || null);
  const [numQ,      setNumQ]      = useState(initialSession?.numQ || 5);
  const [timed,     setTimed]     = useState(initialSession?.timed ?? true);
  const [qIndex,    setQIndex]    = useState(initialSession?.qIndex || 0);
  const [answers,   setAnswers]   = useState<AnswerState[]>(initialSession?.answers || mkAnswers(PRACTICE_QUESTIONS.length));
  const [marked,    setMarked]    = useState<boolean[]>(initialSession?.marked || PRACTICE_QUESTIONS.map(() => false));
  const [fullscreenMode, setFullscreenMode] = useState(true);
  const [fullscreenViolations, setFullscreenViolations] = useState(0);
  const [showFullscreenWarning, setShowFullscreenWarning] = useState(false);

  const questions = PRACTICE_QUESTIONS.slice(0, numQ);
  const q         = questions[qIndex];
  const ans       = answers[qIndex];

  useEffect(() => {
    localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify({
      step, selected, topics, level, numQ, timed, qIndex, answers, marked,
    }));
  }, [step, selected, topics, level, numQ, timed, qIndex, answers, marked]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && step === "practice" && fullscreenMode) {
        setFullscreenViolations(v => v + 1);
        setShowFullscreenWarning(true);
        reportProctoringAlert({
          studentId: user?.uid || "guest",
          studentName: profile?.fullName || "Student",
          studentEmail: user?.email || undefined,
          assessmentName: `Practice Lab: ${selected.join(", ").toUpperCase() || "General"}`,
          type: "Fullscreen Exit",
          severity: "medium",
          details: "Student exited fullscreen during practice test"
        });
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, [step, fullscreenMode, user, profile, selected]);

  // ── Select MCQ option ──────────────────────────────────────────────────
  function selectOption(i: number) {
    const next = [...answers];
    const currentConf = next[qIndex]?.confidence || "sure-answer";
    next[qIndex] = { option: i, confidence: currentConf };
    setAnswers(next);
  }

  // ── Select confidence tag ──────────────────────────────────────────────
  function selectConfidence(c: Confidence) {
    const next = [...answers];
    const curOpt = next[qIndex]?.option ?? null;
    next[qIndex] = { option: curOpt, confidence: c };
    setAnswers(next);
  }

  // ── Summary ────────────────────────────────────────────────────────────
  const totalAnswered = answers.filter(a => a.option !== null).length;
  const totalCorrect  = answers.filter((a, i) => a.option === questions[i]?.correct).length;

  // ── Quick helpers for option styling ──────────────────────────────────
  function optionClass(i: number) {
    const base = "flex items-center gap-3 w-full p-4 rounded-[10px] border-2 text-left transition-all duration-150 cursor-pointer ";
    if (i === ans.option) return base + "border-[#55624D] bg-[#EEF3E8] shadow-xs";
    return base + "border-[#E1E3DC] bg-white hover:border-[#55624D]/40 hover:bg-[#F4F6EF]";
  }

  function optionCircle(i: number) {
    const base = "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-[11px] font-bold transition-all ";
    if (i === ans.option) return base + "border-[#55624D] bg-[#55624D] text-white";
    return base + "border-[#C5C8BE] text-[#757870]";
  }

  // ────────────────────────────────────────────────────────────────────────
  // STEP: subjects
  // ────────────────────────────────────────────────────────────────────────
  if (step === "subjects") return (
    <div className="flex flex-col gap-6 page-enter max-w-3xl">
      <div>
        <p className="text-[10.5px] font-semibold uppercase tracking-widest text-[#92968E] mb-1">Step 1 of 4</p>
        <h1 className="font-display text-[26px] text-[#191C18]">Select Subjects</h1>
        <p className="text-[13.5px] text-[#757870] mt-1">Choose one or more subjects to practice.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {SUBJECTS.map(s => {
          const active = selected.includes(s.id);
          return (
            <button key={s.id} onClick={() => setSelected(p => active ? p.filter(x=>x!==s.id) : [...p,s.id])}
              className={`flex items-center gap-3 p-4 rounded-[11px] border text-left transition-all ${active?"border-[#55624D] bg-[#EEF3E8]":"border-[#E1E3DC] bg-white hover:border-[#C5C8BE]"}`}>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${active?"border-[#55624D] bg-[#55624D]":"border-[#C5C8BE]"}`}>
                {active && <CheckCircle2 size={12} className="text-white"/>}
              </div>
              <div>
                <p className={`text-[13.5px] font-semibold ${active?"text-[#55624D]":"text-[#191C18]"}`}>{s.label}</p>
                <p className="text-[11.5px] text-[#92968E]">{s.topics.length} topics</p>
              </div>
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={()=>setSelected(SUBJECTS.map(s=>s.id))}>Select All</Button>
        <Button variant="ghost" size="sm" onClick={()=>setSelected([])}>Clear</Button>
        <Button variant="primary" className="ml-auto" onClick={()=>setStep("topics")} disabled={!selected.length}>
          Next — Select Topics <ChevronRight size={15}/>
        </Button>
      </div>
    </div>
  );

  // ────────────────────────────────────────────────────────────────────────
  // STEP: topics
  // ────────────────────────────────────────────────────────────────────────
  if (step === "topics") {
    const allTopics = SUBJECTS.filter(s=>selected.includes(s.id)).flatMap(s=>s.topics);
    return (
      <div className="flex flex-col gap-6 page-enter max-w-3xl">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-widest text-[#92968E] mb-1">Step 2 of 4</p>
          <h1 className="font-display text-[26px] text-[#191C18]">Select Topics</h1>
          <p className="text-[13.5px] text-[#757870] mt-1">Choose specific topics from your selected subjects.</p>
        </div>
        {SUBJECTS.filter(s=>selected.includes(s.id)).map(subj=>(
          <div key={subj.id}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#444841] mb-2">{subj.label}</p>
            <div className="flex flex-wrap gap-2">
              {subj.topics.map(t=>{
                const active=topics.includes(t);
                return (
                  <button key={t} onClick={()=>setTopics(p=>active?p.filter(x=>x!==t):[...p,t])}
                    className={`px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-all ${active?"bg-[#55624D] border-[#55624D] text-white":"bg-white border-[#E1E3DC] text-[#444841] hover:border-[#55624D]/40"}`}>
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={()=>setStep("subjects")}><ArrowLeft size={13}/> Back</Button>
          <Button variant="ghost" size="sm" onClick={()=>setTopics(allTopics)}>Select All</Button>
          <Button variant="primary" className="ml-auto" onClick={()=>setStep("level")} disabled={!topics.length}>
            Next — Choose Level <ChevronRight size={15}/>
          </Button>
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────────────────
  // STEP: level
  // ────────────────────────────────────────────────────────────────────────
  if (step === "level") return (
    <div className="flex flex-col gap-6 page-enter max-w-2xl">
      <div>
        <p className="text-[10.5px] font-semibold uppercase tracking-widest text-[#92968E] mb-1">Step 3 of 4</p>
        <h1 className="font-display text-[26px] text-[#191C18]">Select Preparedness Level</h1>
        <p className="text-[13.5px] text-[#757870] mt-1">We'll adapt question difficulty to your level.</p>
      </div>
      <div className="flex flex-col gap-3">
        {([
          { id:"beginner",  label:"Beginner",     sub:"I'm building my fundamentals."                                          },
          { id:"mediocre",  label:"Intermediate", sub:"I understand the basics and want to strengthen my problem-solving."     },
          { id:"advanced",  label:"Advanced",     sub:"I'm confident and want challenging questions."                          },
        ] as const).map(l=>(
          <button key={l.id} onClick={()=>setLevel(l.id)}
            className={`flex items-start gap-4 p-5 rounded-[12px] border-2 text-left transition-all ${level===l.id?"border-[#55624D] bg-[#EEF3E8]":"border-[#E1E3DC] bg-white hover:border-[#C5C8BE]"}`}>
            <div className={`w-10 h-10 rounded-[9px] flex items-center justify-center flex-shrink-0 ${level===l.id?"bg-[#55624D]":"bg-[#F2F4ED]"}`}>
              <span className={`text-[11px] font-bold uppercase ${level===l.id?"text-white":"text-[#757870]"}`}>{l.id[0].toUpperCase()}</span>
            </div>
            <div>
              <p className={`text-[14px] font-semibold ${level===l.id?"text-[#55624D]":"text-[#191C18]"}`}>{l.label}</p>
              <p className="text-[13px] text-[#757870] mt-0.5">{l.sub}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <Button variant="ghost" size="sm" onClick={()=>setStep("topics")}><ArrowLeft size={13}/> Back</Button>
        <Button variant="primary" className="ml-auto" onClick={()=>setStep("config")} disabled={!level}>
          Next — Configure <ChevronRight size={15}/>
        </Button>
      </div>
    </div>
  );

  // ────────────────────────────────────────────────────────────────────────
  // STEP: config
  // ────────────────────────────────────────────────────────────────────────
  if (step === "config") return (
    <div className="flex flex-col gap-6 page-enter max-w-2xl">
      <div>
        <p className="text-[10.5px] font-semibold uppercase tracking-widest text-[#92968E] mb-1">Step 4 of 4</p>
        <h1 className="font-display text-[26px] text-[#191C18]">Practice Configuration</h1>
      </div>
      <Card className="p-5 flex flex-col gap-5">
        {/* Num questions */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13.5px] font-semibold text-[#191C18]">Number of questions</p>
            <p className="text-[12px] text-[#757870]">How many questions per session</p>
          </div>
          <div className="flex gap-1.5">
            {[5,10,15,20].map(n=>(
              <button key={n} onClick={()=>setNumQ(n)}
                className={`px-3 py-1.5 rounded-lg border text-[13px] font-medium transition-all ${numQ===n?"bg-[#55624D] border-[#55624D] text-white":"border-[#E1E3DC] text-[#444841] hover:border-[#55624D]/40"}`}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="border-t border-[#E1E3DC]"/>
        {/* Timed */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13.5px] font-semibold text-[#191C18]">Timed mode</p>
            <p className="text-[12px] text-[#757870]">Questions have a time limit</p>
          </div>
          <button onClick={()=>setTimed(t=>!t)}
            className={`relative w-10 h-5 rounded-full transition-all ${timed?"bg-[#55624D]":"bg-[#C5C8BE]"}`}
            style={{minWidth:38,height:22}}>
            <span className="absolute top-0.5 left-0.5 w-[17px] h-[17px] bg-white rounded-full shadow-sm transition-all"
              style={{transform:timed?"translateX(16px)":"none"}}/>
          </button>
        </div>
        <div className="border-t border-[#E1E3DC]"/>
        {/* Fullscreen Mode */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13.5px] font-semibold text-[#191C18]">Fullscreen mode</p>
            <p className="text-[12px] text-[#757870]">Prevents distractions by locking screen</p>
          </div>
          <button onClick={()=>setFullscreenMode(f=>!f)}
            className={`relative w-10 h-5 rounded-full transition-all ${fullscreenMode?"bg-[#55624D]":"bg-[#C5C8BE]"}`}
            style={{minWidth:38,height:22}}>
            <span className="absolute top-0.5 left-0.5 w-[17px] h-[17px] bg-white rounded-full shadow-sm transition-all"
              style={{transform:fullscreenMode?"translateX(16px)":"none"}}/>
          </button>
        </div>
        <div className="border-t border-[#E1E3DC]"/>
        <div className="p-3 bg-[#EEF3E8] rounded-[9px] border border-[#D9E7CD]">
          <p className="text-[12px] font-semibold text-[#55624D] mb-1.5">Confidence tagging is enabled</p>
          <p className="text-[12px] text-[#444841] leading-relaxed">
            After selecting an MCQ answer, you'll tag your confidence level —
            <span className="font-medium"> Pure Guess</span>,
            <span className="font-medium"> Educated Guess</span>, or
            <span className="font-medium"> Sure Answer</span>.
            This helps identify where you truly need more practice.
          </p>
        </div>
      </Card>

      {/* Summary */}
      <div className="p-4 rounded-[11px] bg-[#EEF3E8] border border-[#D9E7CD]">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {[
            { label:"Subjects",  val:selected.length },
            { label:"Topics",    val:topics.length   },
            { label:"Questions", val:numQ            },
            { label:"Level",     val:level           },
          ].map(s=>(
            <div key={s.label}>
              <p className="text-[10px] uppercase tracking-wide text-[#92968E]">{s.label}</p>
              <p className="text-[15px] font-bold text-[#191C18] capitalize">{s.val}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" size="sm" onClick={()=>setStep("level")}><ArrowLeft size={13}/> Back</Button>
        <Button variant="primary" size="lg" className="ml-auto"
          onClick={()=>{ 
            setQIndex(0); 
            setAnswers(mkAnswers(PRACTICE_QUESTIONS.length)); 
            setMarked(PRACTICE_QUESTIONS.map(()=>false)); 
            setStep("practice"); 
            if (fullscreenMode) {
              document.documentElement.requestFullscreen?.().catch(() => {});
            }
          }}>
          <FlaskConical size={15}/> Start Practice Session
        </Button>
      </div>
    </div>
  );

  // ────────────────────────────────────────────────────────────────────────
  // STEP: results
  // ────────────────────────────────────────────────────────────────────────
  if (step === "results") {
    const completedAnswers = answers.slice(0, questions.length);
    const confidenceStats = CONFIDENCE_OPTIONS.map(option => {
      const matching = completedAnswers.map((answer, i) => ({ answer, question: questions[i], index:i })).filter(item => item.answer.confidence === option.id);
      const correct = matching.filter(item => item.answer.option === item.question.correct).length;
      return { ...option, total:matching.length, correct, incorrect:matching.length-correct, accuracy:matching.length?Math.round(correct/matching.length*100):0 };
    });
    const sure = confidenceStats.find(item=>item.id==="sure-answer")!;
    const educated = confidenceStats.find(item=>item.id==="educated-guess")!;
    const pure = confidenceStats.find(item=>item.id==="pure-guess")!;
    const accuracy = questions.length ? Math.round(totalCorrect/questions.length*100) : 0;
    const overconfident = completedAnswers.filter((a,i)=>a.confidence==="sure-answer" && a.option!==questions[i].correct).length;
    const underconfident = completedAnswers.filter((a,i)=>a.confidence!=="sure-answer" && a.option===questions[i].correct).length;

    return (
      <div className="flex flex-col gap-6 page-enter max-w-5xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#D9E7CD] flex items-center justify-center"><CheckCircle2 size={28} className="text-[#55624D]"/></div>
          <div><h1 className="font-display text-[28px] text-[#191C18]">Practice session complete</h1><p className="text-[14px] text-[#757870] mt-1">Results are now unlocked. Review accuracy and confidence calibration together.</p></div>
        </div>

        <div>
          <p className="text-[12px] font-semibold uppercase tracking-widest text-[#92968E] mb-3">Overall performance</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label:"Total questions", val:questions.length, color:"text-[#191C18]" },
            { label:"Correct", val:totalCorrect, color:"text-[#55624D]" },
            { label:"Incorrect", val:questions.length-totalCorrect, color:"text-[#795B58]" },
            { label:"Score", val:`${totalCorrect}/${questions.length}`, color:"text-[#191C18]" },
            { label:"Accuracy", val:`${accuracy}%`, color:"text-[#55624D]" },
          ].map(s=>(
            <Card key={s.label} className="p-4 text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.val}</p>
              <p className="text-[11.5px] text-[#757870] mt-0.5">{s.label}</p>
            </Card>
          ))}
          </div>
        </div>

        <div>
          <p className="text-[12px] font-semibold uppercase tracking-widest text-[#92968E] mb-3">Confidence analysis</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {confidenceStats.map(stat=>(
              <Card key={stat.id} className="p-5">
                <div className="flex items-center justify-between"><p className="font-semibold text-[#191C18]">{stat.label}</p><span className="text-[22px] font-bold text-[#191C18]">{stat.total}</span></div>
                <div className="h-2 bg-[#F2F4ED] rounded-full overflow-hidden mt-4"><div className="h-full bg-[#55624D] rounded-full" style={{width:`${stat.accuracy}%`}}/></div>
                <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                  <div><p className="font-bold text-[#55624D]">{stat.correct}</p><p className="text-[10px] text-[#92968E]">CORRECT</p></div>
                  <div><p className="font-bold text-[#795B58]">{stat.incorrect}</p><p className="text-[10px] text-[#92968E]">INCORRECT</p></div>
                  <div><p className="font-bold text-[#191C18]">{stat.accuracy}%</p><p className="text-[10px] text-[#92968E]">ACCURACY</p></div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-5">
          <p className="font-semibold text-[#191C18]">Guess and calibration insights</p>
          <div className="grid md:grid-cols-2 gap-3 mt-4">
            {[
              `You were confident in ${sure.total} questions and got ${sure.correct} correct.`,
              `You made ${educated.total} educated guesses and got ${educated.correct} correct.`,
              `You made ${pure.total} pure guesses and got ${pure.correct} correct.`,
              `${overconfident} answer${overconfident===1?" was":"s were"} overconfident and need priority review.`,
              `${underconfident} correct answer${underconfident===1?" showed":"s showed"} underconfidence.`,
              `${pure.incorrect + educated.incorrect} guessed answer${pure.incorrect + educated.incorrect===1?" was":"s were"} incorrect.`,
            ].map((insight,i)=><div key={insight} className="flex gap-3 p-3 rounded-[9px] bg-[#F4F6EF]"><div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${i===3?"bg-[#795B58]":"bg-[#55624D]"}`}/><p className="text-[12.5px] text-[#444841]">{insight}</p></div>)}
          </div>
        </Card>

        <Card className="p-5">
          <p className="font-semibold text-[#191C18]">Question review</p>
          <div className="flex flex-col gap-3 mt-4">{questions.map((question,i)=>{
            const answer=completedAnswers[i]; const correct=answer.option===question.correct;
            return <div key={question.id} className="p-4 rounded-[10px] border border-[#E1E3DC]">
              <div className="flex items-start gap-3"><Badge variant={correct?"success":"error"}>{correct?"Correct":"Incorrect"}</Badge><div className="flex-1"><p className="font-medium text-[#191C18]">{i+1}. {question.text}</p><p className="text-[12px] text-[#757870] mt-2">Your answer: <strong>{answer.option===null?"Not answered":question.options[answer.option]}</strong> · Correct answer: <strong>{question.options[question.correct]}</strong> · {CONFIDENCE_OPTIONS.find(item=>item.id===answer.confidence)?.label}</p><p className="text-[12px] text-[#757870] mt-2">{question.explanation}</p></div></div>
            </div>;
          })}</div>
        </Card>

        <div className="flex gap-3 flex-wrap">
          <Button variant="secondary" onClick={()=>{ localStorage.removeItem(PRACTICE_STORAGE_KEY); setStep("subjects"); setAnswers(mkAnswers(PRACTICE_QUESTIONS.length)); setMarked(PRACTICE_QUESTIONS.map(()=>false)); }}>
            <RotateCcw size={14}/> Practice Again
          </Button>
          <Button variant="primary" onClick={()=>onNavigate("readiness")}>View Readiness Impact</Button>
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────────────────
  // STEP: practice  — the main question interface
  // ────────────────────────────────────────────────────────────────────────
  const optionPicked    = ans.option !== null;
  const confidencePicked = ans.confidence !== null;

  return (
    <div className="flex flex-col gap-4 page-enter">

      {/* ── Progress bar + meta ── */}
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="neutral">{q.subject}</Badge>
            <Badge variant="neutral">{q.topic}</Badge>
            <Badge variant={q.difficulty==="Easy"?"success":q.difficulty==="Medium"?"warning":"error"}>{q.difficulty}</Badge>
            {timed && <span className="ml-auto flex items-center gap-1 text-[12px] text-[#795B58] font-semibold"><Clock size={12}/> 1:45</span>}
          </div>
          <Progress value={((qIndex+1)/questions.length)*100} thin/>
          <p className="text-[11.5px] text-[#92968E] mt-1">Question {qIndex+1} of {questions.length}</p>
        </div>
      </div>

      {/* ── Two-column layout: MCQ left + confidence right ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-start">

        {/* LEFT — Question + options */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <Card className="p-6">
            <p className="text-[15.5px] font-medium text-[#191C18] leading-relaxed mb-5">{q.text}</p>
            <div className="flex flex-col gap-2.5">
              {q.options.map((opt, i) => (
                <button key={i} onClick={()=>selectOption(i)} className={optionClass(i)}>
                  <div className={optionCircle(i)}>{String.fromCharCode(65+i)}</div>
                  <span className="text-[13.5px] text-[#191C18]">{opt}</span>
                  {optionPicked && i===ans.option && <CheckCircle2 size={15} className="text-[#55624D] ml-auto flex-shrink-0"/>}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* RIGHT — Confidence selector */}
        <div className="lg:col-span-2">
          {!optionPicked ? (
            /* Placeholder before answering */
            <Card className="p-5 flex flex-col items-center justify-center text-center gap-3 border-dashed" style={{ minHeight: 200 }}>
              <div className="w-10 h-10 rounded-xl bg-[#F2F4ED] flex items-center justify-center">
                <Target size={20} className="text-[#92968E]"/>
              </div>
              <p className="text-[13px] font-semibold text-[#92968E]">Select an answer first</p>
              <p className="text-[12px] text-[#C5C8BE] max-w-[160px]">Then tag your confidence level here.</p>
            </Card>
          ) : (
            /* Confidence panel — slides in */
            <div className="flex flex-col gap-2.5 slide-in-right">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#92968E] px-1">
                How confident are you about this answer?
              </p>
              {CONFIDENCE_OPTIONS.map(opt => {
                const active = ans.confidence === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => selectConfidence(opt.id)}
                    className={`flex items-start gap-3 p-4 rounded-[12px] border-2 text-left transition-all duration-150 w-full ${
                      active
                        ? `${opt.activeBg} ${opt.activeBorder}`
                        : "border-[#E1E3DC] bg-white hover:border-[#C5C8BE] hover:bg-[#F4F6EF]"
                    } ${confidencePicked && !active ? "opacity-45" : ""}`}
                  >
                    {/* Icon */}
                    <div
                      className="w-9 h-9 rounded-[8px] flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: active ? opt.color+"22" : "#F2F4ED", color: active ? opt.color : "#92968E" }}
                    >
                      {opt.icon}
                    </div>
                    {/* Label */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-[13.5px] font-semibold ${active ? opt.activeText : "text-[#191C18]"}`}>
                        {opt.label}
                      </p>
                      <p className="text-[12px] text-[#757870] mt-0.5">{opt.sub}</p>
                    </div>
                    {/* Check */}
                    {active && (
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: opt.color }}>
                        <CheckCircle2 size={12} className="text-white"/>
                      </div>
                    )}
                  </button>
                );
              })}

              {/* Hint text */}
              {!confidencePicked && (
                <p className="text-[11.5px] text-[#92968E] px-1">
                  Select one confidence level before moving to the next question.
                </p>
              )}
              {confidencePicked && (
                <div className="p-3 rounded-[9px] bg-[#EEF3E8] border border-[#D9E7CD] mt-1">
                  <p className="text-[12px] text-[#444841]">
                    Answer and confidence saved. Correctness will be revealed only after the session is complete.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Navigation ── */}
      <div className="flex items-center gap-3 mt-2">
        <Button variant="ghost" disabled={qIndex===0} onClick={()=>setQIndex(i=>i-1)}>← Previous</Button>

        {/* Mark for review */}
        <button onClick={()=>{ const m=[...marked]; m[qIndex]=!m[qIndex]; setMarked(m); }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-medium border transition-all ${marked[qIndex]?"bg-[#FED7D2] border-[#795B58] text-[#795B58]":"border-[#E1E3DC] text-[#757870]"}`}>
          {marked[qIndex]?"Marked":"Mark for Review"}
        </button>

        {qIndex < questions.length-1 ? (
          <Button 
            variant="primary" 
            className="ml-auto cursor-pointer" 
            onClick={() => {
              if (ans.option !== null && !ans.confidence) {
                selectConfidence("sure-answer");
              }
              setQIndex(i => i + 1);
            }}
          >
            Next →
          </Button>
        ) : (
          <Button 
            variant="primary" 
            className="ml-auto cursor-pointer" 
            onClick={async () => {
              answers.forEach((a, idx) => {
                if (a.option !== null && !a.confidence) {
                  answers[idx].confidence = "sure-answer";
                }
              });
              setStep("results");
              if (document.fullscreenElement) {
                document.exitFullscreen?.().catch(() => {});
              }
              const acc = questions.length ? Math.round(totalCorrect / questions.length * 100) : 0;
              const primarySubj = SUBJECTS.find(s => selected.includes(s.id))?.label || "Practice Lab";
              try {
                await recordActivity({
                  type: "practice",
                  title: `${primarySubj} Practice`,
                  category: primarySubj,
                  score: acc,
                  totalQuestions: questions.length,
                  correctCount: totalCorrect,
                  details: {
                    level: level || "beginner",
                    topics,
                  }
                });
              } catch (err) {
                console.warn("Could not save practice activity to Firestore:", err);
              }
            }}
          >
            Submit Session
          </Button>
        )}
      </div>

      {/* ── Question navigator ── */}
      <div className="flex gap-1.5 flex-wrap">
        {questions.map((_,i)=>{
          const a=answers[i];
          let cls="w-7 h-7 rounded-md text-[11.5px] font-semibold border transition-all cursor-pointer ";
          if (i===qIndex)                                         cls+="border-[#55624D] bg-[#55624D] text-white";
          else if (a.option!==null && a.confidence!==null)         cls+="border-[#55624D] bg-[#D9E7CD] text-[#55624D]";
          else if (a.option!==null)                               cls+="border-[#795B58] bg-[#FED7D2] text-[#795B58]";
          else if (marked[i])                                     cls+="border-[#795B58] bg-[#FED7D2] text-[#795B58]";
          else                                                    cls+="border-[#E1E3DC] text-[#757870]";
          return <button key={i} onClick={()=>setQIndex(i)} className={cls}>{i+1}</button>;
        })}
      </div>
      {showFullscreenWarning && (
        <div className="fixed inset-0 z-[120] bg-[#191C18]/70 backdrop-blur-md flex items-center justify-center p-4">
          <Card className="p-7 max-w-md text-center glass elevated">
            <div className="w-12 h-12 rounded-full bg-[#FED7D2] text-[#795B58] flex items-center justify-center mx-auto">
              <AlertTriangle size={22}/>
            </div>
            <div className="font-display text-[24px] text-[#191C18] mt-4">Fullscreen required</div>
            <p className="text-[13px] text-[#757870] mt-2">
              Please remain in fullscreen mode while practicing. This exit has been recorded ({fullscreenViolations} violation{fullscreenViolations === 1 ? "" : "s"}).
            </p>
            <Button className="mt-5 w-full" onClick={() => {
              document.documentElement.requestFullscreen?.().then(() => {
                setShowFullscreenWarning(false);
              }).catch(() => {});
            }}>
              Return to fullscreen
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
