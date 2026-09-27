import React, { useState, useEffect } from "react";
import { AlertCircle, ArrowLeft, CheckCircle2, Clock3, LockKeyhole, ShieldCheck, Target, XCircle } from "lucide-react";
import { Badge, Button, Card, PageTitle, Progress, ScoreRing } from "../../components/ui";
import { useUser } from "../../context/UserContext";

type Confidence = "Sure Answer" | "Educated Guess" | "Pure Guess";
type Stage = "list" | "exam" | "submitted" | "report";

const questions = [
  { text:"What is the average time complexity of lookup in a hash table?", options:["O(1)","O(log n)","O(n)","O(n²)"], correct:0 },
  { text:"Which SQL clause filters aggregated groups?", options:["WHERE","HAVING","ORDER BY","DISTINCT"], correct:1 },
  { text:"In a BST, in-order traversal returns values in which order?", options:["Random","Level order","Ascending","Descending only"], correct:2 },
  { text:"Which principle hides internal implementation details?", options:["Inheritance","Encapsulation","Overloading","Recursion"], correct:1 },
  { text:"What data structure uses FIFO ordering?", options:["Stack","Queue","Tree","Graph"], correct:1 },
  { text:"Which sorting algorithm has the best average-case time complexity?", options:["Bubble Sort","Merge Sort","Selection Sort","Insertion Sort"], correct:1 },
  { text:"What is the purpose of normalization in databases?", options:["Speed up queries","Reduce redundancy","Add more tables","Increase storage"], correct:1 },
  { text:"Which protocol is used for secure web communication?", options:["HTTP","FTP","HTTPS","SMTP"], correct:2 },
];
const confidenceOptions: Confidence[] = ["Sure Answer","Educated Guess","Pure Guess"];
const CONFIDENCE_COLORS: Record<Confidence, string> = {
  "Sure Answer": "#55624D",
  "Educated Guess": "#795B58",
  "Pure Guess": "#92968E",
};

export default function AssessmentFlow() {
  const { activities, recordActivity } = useUser();
  const completedAssessments = activities.filter(a => a.type === "assessment");
  const [stage,setStage] = useState<Stage>("list");
  const [index,setIndex] = useState(0);
  const [answers,setAnswers] = useState<Array<{answer:number|null;confidence:Confidence|null}>>(questions.map(()=>({answer:null,confidence:null})));
  const [submittedAt, setSubmittedAt] = useState<number|null>(null);
  const [timer, setTimer] = useState(60*60); // 60 min timer
  const current=answers[index];
  const record=(patch:Partial<typeof current>)=>setAnswers(v=>v.map((a,i)=>i===index?{...a,...patch}:a));

  // Countdown timer during exam
  useEffect(()=>{
    if(stage!=="exam") return;
    const id = setInterval(()=>setTimer(t=>{
      if(t<=0){setStage("submitted");setSubmittedAt(Date.now());return 0;}
      return t-1;
    }),1000);
    return ()=>clearInterval(id);
  },[stage]);

  const formatTime = (s:number) => `${Math.floor(s/60).toString().padStart(2,"0")}:${(s%60).toString().padStart(2,"0")}`;

  // Check if 24h has passed since submission (for demo, we allow preview)
  const canViewReport = submittedAt ? (Date.now() - submittedAt > 24*60*60*1000) : false;

  // Calculate real report data from actual answers
  function getReportData() {
    let correct = 0, total = questions.length;
    let sureCorrect = 0, sureTotal = 0;
    let guessCorrect = 0, guessTotal = 0;
    let pureCorrect = 0, pureTotal = 0;

    answers.forEach((a,i) => {
      const isCorrect = a.answer === questions[i].correct;
      if(isCorrect) correct++;
      if(a.confidence === "Sure Answer") { sureTotal++; if(isCorrect) sureCorrect++; }
      if(a.confidence === "Educated Guess") { guessTotal++; if(isCorrect) guessCorrect++; }
      if(a.confidence === "Pure Guess") { pureTotal++; if(isCorrect) pureCorrect++; }
    });

    const score = Math.round((correct/total)*100);
    const sureAcc = sureTotal>0 ? Math.round((sureCorrect/sureTotal)*100) : 0;
    const guessAcc = guessTotal>0 ? Math.round((guessCorrect/guessTotal)*100) : 0;
    const pureAcc = pureTotal>0 ? Math.round((pureCorrect/pureTotal)*100) : 0;

    // Calibration insights
    const overconfident = sureTotal>0 && sureAcc<80;
    const underconfident = pureTotal>0 && pureAcc>60;
    let insight = "";
    if(overconfident && underconfident) insight = "You were overconfident on some \"Sure Answers\" and underconfident on \"Pure Guesses\" — you likely know more than you think in some areas, but need to solidify fundamentals in others.";
    else if(overconfident) insight = `You were overconfident: ${sureTotal-sureCorrect} of your \"Sure Answers\" were incorrect. Focus on verifying your understanding before marking high confidence.`;
    else if(underconfident) insight = "Your \"Pure Guesses\" had high accuracy — you likely have latent knowledge in these areas. Trust your instincts more and study to convert these into confident answers.";
    else insight = "Your confidence calibration is healthy. Your sure answers are mostly correct and your guesses reflect genuine uncertainty. Keep building knowledge systematically.";

    return { score, correct, total, sureAcc, guessAcc, pureAcc, sureTotal, guessTotal, pureTotal, sureCorrect, guessCorrect, pureCorrect, overconfident, underconfident, insight };
  }

  async function handleSubmitAssessment() {
    const now = Date.now();
    setSubmittedAt(now);
    setStage("submitted");
    const rep = getReportData();
    try {
      await recordActivity({
        type: "assessment",
        title: "Placement Readiness Benchmark",
        category: "Full Benchmark",
        score: rep.score,
        totalQuestions: rep.total,
        correctCount: rep.correct,
        timeSpent: `${Math.max(1, Math.round((3600 - timer) / 60))} mins`,
        details: {
          sureAcc: rep.sureAcc,
          guessAcc: rep.guessAcc,
          pureAcc: rep.pureAcc,
          insight: rep.insight,
          submittedAt: new Date(now).toISOString(),
        }
      });
    } catch (e) {
      console.warn("Could not save assessment activity:", e);
    }
  }

  if(stage==="list") return <div className="flex flex-col gap-6 page-enter">
    <PageTitle title="Assessments" subtitle="Scheduled, practice, and completed assessments in one place."/>
    <Card className="p-6 glass elevated">
      <div className="flex items-start justify-between gap-5 flex-wrap">
        <div className="flex gap-4"><div className="w-11 h-11 rounded-xl bg-[#D9E7CD] text-[#55624D] flex items-center justify-center"><Target size={20}/></div>
          <div><div className="font-semibold text-[16px] text-[#191C18]">Placement Readiness Benchmark</div><p className="text-[#757870] text-[13px] mt-1">{questions.length} questions · 60 minutes · Confidence tracking enabled</p><div className="flex gap-2 mt-3"><Badge variant="warning">Proctored</Badge><Badge variant="success">Available now</Badge></div></div>
        </div>
        <Button onClick={()=>{setStage("exam");setTimer(60*60);setIndex(0);setAnswers(questions.map(()=>({answer:null,confidence:null})));setSubmittedAt(null);}}>Start assessment</Button>
      </div>
    </Card>
    <Card className="p-5">
      <div className="font-semibold text-[#191C18]">Recently completed</div>
      {completedAssessments.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-[13px] text-[#757870]">No completed assessments yet.</p>
          <p className="text-[12px] text-[#92968E] mt-1">Start your Placement Readiness Benchmark above to record your first real assessment score in Google Cloud.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 mt-4">
          {completedAssessments.map((act, idx) => (
            <div key={act.id || idx} className="flex items-center justify-between p-4 bg-[#F4F6EF] rounded-[10px] gap-4">
              <div>
                <p className="font-medium text-[#191C18]">{act.title}</p>
                <p className="text-[12px] text-[#757870]">
                  Submitted {new Date(act.completedAt).toLocaleDateString()} · Score: {act.score}%
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={act.score >= 70 ? "success" : "warning"}>{act.score}% Score</Badge>
                <Button variant="secondary" size="sm" onClick={() => { setSubmittedAt(Date.now() - 25 * 60 * 60 * 1000); setStage("report"); }}>
                  View report
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  </div>;

  if(stage==="submitted") {
    const submitTime = new Date(submittedAt || Date.now());
    const unlockTime = new Date(submitTime.getTime() + 24*60*60*1000);
    const unlockStr = unlockTime.toLocaleString("en-IN", { hour:"numeric", minute:"2-digit", hour12:true, day:"numeric", month:"short" });
    return <div className="max-w-2xl mx-auto page-enter py-10">
      <Card className="p-8 text-center glass elevated">
        <div className="w-14 h-14 rounded-full bg-[#D9E7CD] text-[#55624D] flex items-center justify-center mx-auto"><CheckCircle2 size={28}/></div>
        <div className="font-display text-[28px] text-[#191C18] mt-5">Assessment submitted</div>
        <p className="text-[#757870] mt-2">Your responses and confidence selections were recorded successfully.</p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="p-3 bg-[#F4F6EF] rounded-lg"><p className="text-[11px] text-[#92968E]">QUESTIONS</p><p className="font-bold text-[18px] text-[#191C18]">{questions.length}</p></div>
          <div className="p-3 bg-[#F4F6EF] rounded-lg"><p className="text-[11px] text-[#92968E]">ANSWERED</p><p className="font-bold text-[18px] text-[#191C18]">{answers.filter(a=>a.answer!==null).length}</p></div>
          <div className="p-3 bg-[#F4F6EF] rounded-lg"><p className="text-[11px] text-[#92968E]">CONFIDENT</p><p className="font-bold text-[18px] text-[#191C18]">{answers.filter(a=>a.confidence==="Sure Answer").length}</p></div>
        </div>
        <div className="mt-6 p-4 bg-[#F4F6EF] rounded-[10px] flex gap-3 text-left"><LockKeyhole className="text-[#795B58] flex-shrink-0" size={19}/><div><p className="font-semibold text-[#191C18]">Detailed review unlocks in 24 hours</p><p className="text-[12.5px] text-[#757870] mt-1">Correct answers remain hidden until the review window opens. Available {unlockStr}.</p></div></div>
        <div className="flex justify-center gap-3 mt-6"><Button variant="secondary" onClick={()=>setStage("list")}>Back to assessments</Button><Button onClick={()=>setStage("report")}>Preview report</Button></div>
      </Card>
    </div>;
  }

  if(stage==="report") {
    const r = getReportData();
    return <div className="flex flex-col gap-6 page-enter">
      <PageTitle title="Confidence report" subtitle="Placement Readiness Benchmark" action={<Button variant="secondary" onClick={()=>setStage("list")}><ArrowLeft size={14}/> Assessments</Button>}/>

      {/* Score Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <Card className="p-4 flex justify-center"><ScoreRing score={r.score} size={82} label="Score"/></Card>
        {[["Overall",`${r.correct}/${r.total}`],["Sure Answer",`${r.sureCorrect}/${r.sureTotal}`],["Educated Guess",`${r.guessCorrect}/${r.guessTotal}`],["Pure Guess",`${r.pureCorrect}/${r.pureTotal}`]].map(([l,v])=><Card className="p-4" key={l}><p className="text-[11px] uppercase tracking-wide text-[#92968E]">{l} accuracy</p><div className="text-[24px] font-bold text-[#191C18] mt-2">{v}</div></Card>)}
      </div>

      {/* Confidence accuracy breakdown */}
      <div className="grid grid-cols-3 gap-3">
        {([["Sure Answer", r.sureAcc, r.sureTotal],["Educated Guess", r.guessAcc, r.guessTotal],["Pure Guess", r.pureAcc, r.pureTotal]] as const).map(([label,acc,total])=>(
          <Card className="p-4" key={label}>
            <p className="text-[12px] font-semibold" style={{color:CONFIDENCE_COLORS[label as Confidence]}}>{label}</p>
            <div className="text-[28px] font-bold text-[#191C18] mt-1">{acc}%</div>
            <p className="text-[11px] text-[#92968E]">{total} question{total!==1?"s":""}</p>
            <Progress value={acc} thin color={CONFIDENCE_COLORS[label as Confidence]}/>
          </Card>
        ))}
      </div>

      {/* Calibration insight */}
      <Card className={`p-5 ${r.overconfident ? "border-[#FED7D2] bg-[#FFF1EF]" : "border-[#D9E7CD] bg-[#EEF3E8]"}`}>
        <div className="flex gap-3">
          <AlertCircle className={r.overconfident ? "text-[#795B58]" : "text-[#55624D]"} size={19}/>
          <div><p className="font-semibold text-[#191C18]">Calibration insight</p><p className="text-[13px] text-[#757870] mt-1">{r.insight}</p></div>
        </div>
      </Card>

      {/* Question-by-question breakdown */}
      <div className="font-semibold text-[#191C18] text-[16px]">Question breakdown</div>
      <div className="flex flex-col gap-3">{questions.map((q,i)=>{const a=answers[i],isCorrect=a.answer===q.correct;return <Card className="p-5" key={q.text}>
        <div className="flex gap-3"><div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${isCorrect?"bg-[#D9E7CD] text-[#55624D]":"bg-red-50 text-red-600"}`}>{isCorrect?<CheckCircle2 size={15}/>:<XCircle size={15}/>}</div><div className="flex-1"><div className="flex gap-2 flex-wrap"><Badge variant={isCorrect?"success":"error"}>{isCorrect?"Correct":"Incorrect"}</Badge><Badge variant="neutral">{a.confidence || "Not tagged"}</Badge></div><p className="font-semibold text-[#191C18] mt-3">{i+1}. {q.text}</p><div className="grid sm:grid-cols-2 gap-3 mt-3"><div className="p-3 bg-[#F4F6EF] rounded-lg"><p className="text-[11px] text-[#92968E]">YOUR ANSWER</p><p className={`text-[13px] mt-1 ${isCorrect?"text-[#191C18]":"text-red-600"}`}>{a.answer!==null?q.options[a.answer]:"Not answered"}</p></div><div className="p-3 bg-[#EEF3E8] rounded-lg"><p className="text-[11px] text-[#55624D]">CORRECT ANSWER</p><p className="text-[13px] text-[#191C18] mt-1">{q.options[q.correct]}</p></div></div></div></div>
      </Card>})}</div>
    </div>;
  }

  // Exam stage
  const answeredCount = answers.filter(a=>a.answer!==null && a.confidence!==null).length;
  return <div className="flex flex-col gap-5 page-enter">
    <div className="flex items-center justify-between flex-wrap gap-3">
      <div>
        <Badge variant="warning"><ShieldCheck size={11}/> Proctored</Badge>
        <div className="font-display text-[22px] text-[#191C18] mt-2">Placement Readiness Benchmark</div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-[12px] text-[#757870]">{answeredCount}/{questions.length} answered</div>
        <div className={`flex items-center gap-2 font-semibold font-mono ${timer<300?"text-red-600 animate-pulse":"text-[#795B58]"}`}><Clock3 size={16}/> {formatTime(timer)}</div>
      </div>
    </div>
    <Progress value={answeredCount} max={questions.length}/>

    <div className="grid lg:grid-cols-[1fr_320px] gap-5">
      {/* Question */}
      <Card className="p-6">
        <p className="text-[12px] text-[#92968E]">QUESTION {index+1} OF {questions.length}</p>
        <div className="font-semibold text-[17px] text-[#191C18] mt-3">{questions[index].text}</div>
        <div className="flex flex-col gap-3 mt-6">{questions[index].options.map((o,i)=><Button key={o} variant={current.answer===i?"primary":"secondary"} className="justify-start text-left py-3" onClick={()=>record({answer:i,confidence:null})}><span className="w-6">{String.fromCharCode(65+i)}.</span>{o}</Button>)}</div>
      </Card>

      {/* Confidence panel */}
      <Card className={`p-5 transition-all ${current.answer===null?"opacity-50":"shadow-premium"}`}>
        <div className="font-semibold text-[#191C18]">How confident are you?</div>
        <p className="text-[12px] text-[#757870] mt-1">This is recorded with your response.</p>
        <div className="flex flex-col gap-2 mt-4">{confidenceOptions.map(c=><Button key={c} disabled={current.answer===null} variant={current.confidence===c?"primary":"secondary"} className="justify-start" onClick={()=>record({confidence:c})}>{c}</Button>)}</div>
        {current.confidence&&<div className="mt-4 text-[12px] text-[#55624D] bg-[#EEF3E8] p-3 rounded-lg"><CheckCircle2 size={13} className="inline mr-1"/> Recorded: {current.confidence}</div>}
      </Card>
    </div>

    {/* Question navigator */}
    <div className="flex flex-wrap gap-1.5">
      {questions.map((_,i)=>{
        const a=answers[i];
        const done=a.answer!==null && a.confidence!==null;
        const partial=a.answer!==null && a.confidence===null;
        return <button key={i} onClick={()=>setIndex(i)} className={`w-8 h-8 rounded-lg text-[12px] font-semibold transition-all ${i===index?"ring-2 ring-[#55624D] bg-[#D9E7CD] text-[#55624D]":done?"bg-[#55624D] text-white":partial?"bg-[#FED7D2] text-[#795B58]":"bg-[#F2F4ED] text-[#757870]"}`}>{i+1}</button>;
      })}
    </div>

    {/* Navigation */}
    <div className="flex justify-between">
      <Button variant="ghost" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>Previous</Button>
      {index<questions.length-1?<Button disabled={!current.confidence} onClick={()=>setIndex(i=>i+1)}>Save & next</Button>:<Button disabled={answers.some(a=>!a.confidence)} onClick={handleSubmitAssessment}>Submit assessment</Button>}
    </div>
  </div>;
}
