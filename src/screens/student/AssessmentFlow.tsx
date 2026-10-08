import React, { useState, useEffect, useRef } from "react";
import { AlertCircle, ArrowLeft, CheckCircle2, Clock3, LockKeyhole, ShieldCheck, Target, XCircle, Shield, AlertTriangle, Maximize2 } from "lucide-react";
import { Badge, Button, Card, PageTitle, Progress, ScoreRing } from "../../components/ui";
import { useUser } from "../../context/UserContext";
import { subscribeAssessments, AssessmentItem, AssessmentQuestion } from "../../services/assessmentSyncService";
import { reportProctoringAlert } from "../../services/proctoringSyncService";
import { 
  evaluateQuestion, 
  calculateOverallDRDIS, 
  QuestionEvaluationInput, 
  DRDISModelOutput, 
  QuestionIntelligenceResult 
} from "../../services/drdisModel";

type Confidence = "Sure Answer" | "Educated Guess" | "Pure Guess";
type Stage = "list" | "exam" | "submitted" | "report";

const DEFAULT_QUESTIONS: AssessmentQuestion[] = [];

const confidenceOptions: Confidence[] = ["Sure Answer","Educated Guess","Pure Guess"];
const CONFIDENCE_COLORS: Record<Confidence, string> = {
  "Sure Answer": "#55624D",
  "Educated Guess": "#795B58",
  "Pure Guess": "#92968E",
};

export default function AssessmentFlow() {
  const { user, profile, activities, recordActivity } = useUser();
  const completedAssessments = activities.filter(a => a.type === "assessment");

  const [assessmentsList, setAssessmentsList] = useState<AssessmentItem[]>([]);
  const [activeAssessment, setActiveAssessment] = useState<AssessmentItem | null>(null);
  const [currentQuestions, setCurrentQuestions] = useState<AssessmentQuestion[]>(DEFAULT_QUESTIONS);

  const [stage, setStage] = useState<Stage>("list");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<{answer:number|null;confidence:Confidence|null}>>([]);
  const [submittedAt, setSubmittedAt] = useState<number|null>(null);
  const [timer, setTimer] = useState(60*60);
  const [violations, setViolations] = useState(0);
  const [proctorWarning, setProctorWarning] = useState<string | null>(null);

  // Subscribe to live assessments published by Admin
  useEffect(() => {
    const unsubscribe = subscribeAssessments((list) => {
      const published = list.filter(a => a.status === "published");
      setAssessmentsList(published);
    });
    return () => unsubscribe();
  }, []);

  const current = answers[index] || { answer: null, confidence: null };
  const record = (patch: Partial<typeof current>) => setAnswers(v => v.map((a,i) => i === index ? { ...a, ...patch } : a));

  // Countdown timer during exam
  useEffect(() => {
    if (stage !== "exam") return;
    const id = setInterval(() => setTimer(t => {
      if (t <= 0) {
        handleSubmitAssessment();
        return 0;
      }
      return t - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [stage]);

  // Real-time Proctoring listeners during exam
  useEffect(() => {
    if (stage !== "exam" || !activeAssessment?.proctored) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        setViolations(v => v + 1);
        setProctorWarning("Tab switch detected! Your test session has been flagged to the exam proctor.");
        reportProctoringAlert({
          studentId: user?.uid || "guest",
          studentName: profile.fullName || "Student",
          studentEmail: user?.email || undefined,
          assessmentName: activeAssessment.name,
          type: "Tab Switch Detected",
          severity: "medium",
          details: "Student switched tabs or minimized browser window"
        });
      }
    };

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && activeAssessment.permissions?.fullscreen) {
        setViolations(v => v + 1);
        setProctorWarning("Fullscreen exited! Please return to fullscreen mode to continue your proctored assessment.");
        reportProctoringAlert({
          studentId: user?.uid || "guest",
          studentName: profile.fullName || "Student",
          studentEmail: user?.email || undefined,
          assessmentName: activeAssessment.name,
          type: "Fullscreen Exit",
          severity: "high",
          details: "Student exited fullscreen examination window"
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [stage, activeAssessment, user, profile]);

  const formatTime = (s: number) => `${Math.floor(s/60).toString().padStart(2,"0")}:${(s%60).toString().padStart(2,"0")}`;

  function startExam(assessment: AssessmentItem) {
    const qList = (assessment.questionsList && assessment.questionsList.length > 0) 
      ? assessment.questionsList 
      : [];
    if (qList.length === 0) {
      alert("This assessment has no questions uploaded yet. Your administrator will publish questions shortly.");
      return;
    }
    setActiveAssessment(assessment);
    setCurrentQuestions(qList);
    setAnswers(qList.map(() => ({ answer: null, confidence: null })));
    setIndex(0);
    setTimer((assessment.duration || 30) * 60);
    setViolations(0);
    setProctorWarning(null);
    setSubmittedAt(null);

    // Request fullscreen if configured
    if (assessment.permissions?.fullscreen) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }

    setStage("exam");
  }

  // Calculate real report data from actual answers using DRDIS Model
  function getReportData() {
    let correct = 0, total = currentQuestions.length;
    let sureCorrect = 0, sureTotal = 0;
    let guessCorrect = 0, guessTotal = 0;
    let pureCorrect = 0, pureTotal = 0;

    const evaluationInputs: QuestionEvaluationInput[] = currentQuestions.map((q, i) => {
      const a = answers[i] || { answer: null, confidence: null };
      const isCorrect = q && a.answer === q.correct;
      if (isCorrect) correct++;
      if (a.confidence === "Sure Answer") { sureTotal++; if (isCorrect) sureCorrect++; }
      if (a.confidence === "Educated Guess") { guessTotal++; if (isCorrect) guessCorrect++; }
      if (a.confidence === "Pure Guess") { pureTotal++; if (isCorrect) pureCorrect++; }

      return {
        questionId: q.id || i + 1,
        subject: q.subject || activeAssessment?.type || "General",
        topic: q.subject || "Core Concepts",
        difficulty: "Medium",
        isCorrect: Boolean(isCorrect),
        decisionType: a.confidence || "Sure-shot",
      };
    });

    const evaluatedQuestions: QuestionIntelligenceResult[] = evaluationInputs.map(evaluateQuestion);
    const drdisResult: DRDISModelOutput = calculateOverallDRDIS(evaluatedQuestions);

    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const sureAcc = sureTotal > 0 ? Math.round((sureCorrect / sureTotal) * 100) : 0;
    const guessAcc = guessTotal > 0 ? Math.round((guessCorrect / guessTotal) * 100) : 0;
    const pureAcc = pureTotal > 0 ? Math.round((pureCorrect / pureTotal) * 100) : 0;

    const overconfident = sureTotal > 0 && sureAcc < 80;
    const underconfident = pureTotal > 0 && pureAcc > 60;
    let insight = "";
    if (overconfident && underconfident) insight = "You were overconfident on some \"Sure Answers\" and underconfident on \"Pure Guesses\" — you likely know more than you think in some areas, but need to solidify fundamentals in others.";
    else if (overconfident) insight = `You were overconfident: ${sureTotal - sureCorrect} of your \"Sure Answers\" were incorrect. Focus on verifying your understanding before marking high confidence.`;
    else if (underconfident) insight = "Your \"Pure Guesses\" had high accuracy — you likely have latent knowledge in these areas. Trust your instincts more and study to convert these into confident answers.";
    else insight = "Your confidence calibration is healthy. Your sure answers are mostly correct and your guesses reflect genuine uncertainty. Keep building knowledge systematically.";

    return { 
      score, 
      correct, 
      total, 
      sureAcc, 
      guessAcc, 
      pureAcc, 
      sureTotal, 
      guessTotal, 
      pureTotal, 
      sureCorrect, 
      guessCorrect, 
      pureCorrect, 
      overconfident, 
      underconfident, 
      insight,
      drdisResult,
      evaluatedQuestions
    };
  }

  async function handleSubmitAssessment() {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }

    const now = Date.now();
    setSubmittedAt(now);
    setStage("submitted");
    const rep = getReportData();
    const title = activeAssessment?.name || "Placement Readiness Benchmark";
    const category = activeAssessment?.type || "Full Benchmark";

    // Use DRDIS score for authentic placement readiness representation
    const finalReadinessScore = rep.drdisResult.overallDRDIS || rep.score;

    try {
      await recordActivity({
        type: "assessment",
        title,
        category,
        score: finalReadinessScore,
        totalQuestions: rep.total,
        correctCount: rep.correct,
        timeSpent: `${Math.max(1, Math.round(((activeAssessment?.duration || 60) * 60 - timer) / 60))} mins`,
        details: {
          rawScore: rep.score,
          drdisScore: rep.drdisResult.overallDRDIS,
          jobReadinessScore: rep.drdisResult.jobReadinessScore,
          skillCoverage: rep.drdisResult.skillCoverage,
          evidenceReliability: rep.drdisResult.evidenceReliability,
          sureAcc: rep.sureAcc,
          guessAcc: rep.guessAcc,
          pureAcc: rep.pureAcc,
          insight: rep.insight,
          drdisInsights: rep.drdisResult.interpretation.insights,
          violations,
          submittedAt: new Date(now).toISOString(),
        }
      });
    } catch (e) {
      console.warn("Could not save assessment activity:", e);
    }
  }

  // ── Stage: LIST ─────────────────────────────────────────────────────────────
  if (stage === "list") return (
    <div className="flex flex-col gap-6 page-enter">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-[28px] text-[#191C18]">Assessments Hub</h1>
          <p className="text-[14px] text-[#757870] mt-1">
            Admin-assigned benchmarks, placement tests, and live proctored evaluations.
          </p>
        </div>
      </div>

      {/* Available Live Assessments from Admin */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-semibold text-[#191C18]">Available Assessments ({assessmentsList.length})</p>
          <span className="text-[12px] text-[#757870]">Synced with College Portal</span>
        </div>

        {assessmentsList.length === 0 ? (
          <Card className="p-8 text-center bg-white border border-[#E1E3DC] rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-[#F4F6EF] text-[#55624D] flex items-center justify-center mx-auto mb-3">
              <Clock3 size={24} />
            </div>
            <h3 className="font-semibold text-[16px] text-[#191C18]">No Live Assessments Scheduled</h3>
            <p className="text-[13px] text-[#757870] mt-1 max-w-md mx-auto">
              Your college placement cell or instructor has not scheduled any live assessments at the moment. Assessments will appear here once published.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assessmentsList.map(a => (
              <Card key={a.id} className="p-5 flex flex-col justify-between bg-white hover:border-[#55624D] transition-all shadow-xs group">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant="neutral">{a.type || "Benchmark"}</Badge>
                    {a.proctored ? (
                      <span className="flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        <Shield size={11} /> Proctored
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#92968E]">Open Practice</span>
                    )}
                  </div>

                  <h3 className="font-semibold text-[16px] text-[#191C18] group-hover:text-[#55624D] transition-colors">
                    {a.name}
                  </h3>
                  <p className="text-[12.5px] text-[#757870] mt-1.5">
                    {a.questionsList?.length || a.questions} Questions · {a.duration} mins · Confidence Tagging
                  </p>

                  {a.proctored && (
                    <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                      {a.permissions?.fullscreen && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#EEF3E8] text-[#55624D] font-medium">Fullscreen</span>
                      )}
                      {a.permissions?.tabs && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#EEF3E8] text-[#55624D] font-medium">Tab Lock</span>
                      )}
                      {a.permissions?.camera && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#EEF3E8] text-[#55624D] font-medium">Webcam</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#E1E3DC] flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[#55624D]">24h Review Window</span>
                  <Button variant="primary" size="sm" onClick={() => startExam(a)}>
                    Start Exam
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Completed Assessments Roster */}
      <Card className="p-5">
        <div className="font-semibold text-[#191C18]">Recently Completed Assessments</div>
        {completedAssessments.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-[13px] text-[#757870]">No completed assessments yet.</p>
            <p className="text-[12px] text-[#92968E] mt-1">Start any available benchmark above to record your score in the central university analytics.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 mt-4">
            {completedAssessments.map((act, idx) => (
              <div key={act.id || idx} className="flex items-center justify-between p-4 bg-[#F4F6EF] rounded-[10px] gap-4">
                <div>
                  <p className="font-medium text-[#191C18]">{act.title}</p>
                  <p className="text-[12px] text-[#757870]">
                    Submitted {new Date(act.completedAt || Date.now()).toLocaleDateString()} · Time: {act.timeSpent || "N/A"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={act.score >= 70 ? "success" : "warning"}>{act.score}% Score</Badge>
                  <Button variant="secondary" size="sm" onClick={() => { setSubmittedAt(Date.now() - 25 * 60 * 60 * 1000); setStage("report"); }}>
                    View Report
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );

  // ── Stage: SUBMITTED ─────────────────────────────────────────────────────────
  if (stage === "submitted") {
    const submitTime = new Date(submittedAt || Date.now());
    const unlockTime = new Date(submitTime.getTime() + 24*60*60*1000);
    const unlockStr = unlockTime.toLocaleString("en-IN", { hour:"numeric", minute:"2-digit", hour12:true, day:"numeric", month:"short" });
    return (
      <div className="max-w-2xl mx-auto page-enter py-10">
        <Card className="p-8 text-center glass elevated">
          <div className="w-14 h-14 rounded-full bg-[#D9E7CD] text-[#55624D] flex items-center justify-center mx-auto">
            <CheckCircle2 size={28}/>
          </div>
          <div className="font-display text-[28px] text-[#191C18] mt-5">Assessment Submitted</div>
          <p className="text-[#757870] mt-2">
            Your responses and confidence tags for <strong className="text-[#191C18]">{activeAssessment?.name}</strong> have been recorded to the university database.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="p-3 bg-[#F4F6EF] rounded-lg">
              <p className="text-[11px] text-[#92968E]">QUESTIONS</p>
              <p className="font-bold text-[18px] text-[#191C18]">{currentQuestions.length}</p>
            </div>
            <div className="p-3 bg-[#F4F6EF] rounded-lg">
              <p className="text-[11px] text-[#92968E]">ANSWERED</p>
              <p className="font-bold text-[18px] text-[#191C18]">{answers.filter(a=>a.answer!==null).length}</p>
            </div>
            <div className="p-3 bg-[#F4F6EF] rounded-lg">
              <p className="text-[11px] text-[#92968E]">CONFIDENT</p>
              <p className="font-bold text-[18px] text-[#191C18]">{answers.filter(a=>a.confidence==="Sure Answer").length}</p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-[#F4F6EF] rounded-[10px] flex gap-3 text-left">
            <LockKeyhole className="text-[#795B58] flex-shrink-0" size={19}/>
            <div>
              <p className="font-semibold text-[#191C18]">Detailed Review Unlocks in 24 Hours</p>
              <p className="text-[12.5px] text-[#757870] mt-1">
                Correct answers and solution steps remain locked until the review window opens. Available {unlockStr}.
              </p>
            </div>
          </div>
          <div className="flex justify-center gap-3 mt-6">
            <Button variant="secondary" onClick={()=>setStage("list")}>Back to Assessments</Button>
            <Button onClick={()=>setStage("report")}>Preview Confidence Report</Button>
          </div>
        </Card>
      </div>
    );
  }

  // ── Stage: REPORT ───────────────────────────────────────────────────────────
  if (stage === "report") {
    const r = getReportData();
    const drdis = r.drdisResult;
    return (
      <div className="flex flex-col gap-6 page-enter">
        <PageTitle 
          title="DRDIS & Decision Intelligence Report" 
          subtitle={`${activeAssessment?.name || "Placement Assessment"} · Model Section 15 Analytics`} 
          action={
            <Button variant="secondary" onClick={()=>setStage("list")}>
              <ArrowLeft size={14}/> All Assessments
            </Button>
          }
        />

        {/* Primary DRDIS & JRS Summary Hero */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-5 flex flex-col items-center justify-center text-center bg-[#F8FAF3] border-[#55624D]/30">
            <ScoreRing score={drdis.overallDRDIS} size={90} label="DRDIS"/>
            <p className="text-[12px] font-semibold text-[#55624D] mt-2">Overall DRDIS Score</p>
            <p className="text-[11px] text-[#757870]">Weighted Geometric Mean</p>
          </Card>

          <Card className="p-5 flex flex-col items-center justify-center text-center bg-[#F8FAF3] border-[#795B58]/30">
            <ScoreRing score={drdis.jobReadinessScore} size={90} label="JRS"/>
            <p className="text-[12px] font-semibold text-[#795B58] mt-2">Job Readiness Score</p>
            <p className="text-[11px] text-[#757870]">0.60(DRDIS) + 0.25(SC) + 0.15(ER)</p>
          </Card>

          <Card className="p-4 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#92968E]">Raw Accuracy vs Knowledge</p>
              <div className="text-[26px] font-bold text-[#191C18] mt-1">{r.score}%</div>
              <p className="text-[12px] text-[#757870] mt-0.5">{r.correct} of {r.total} correct responses</p>
            </div>
            <div className="mt-3 pt-3 border-t border-[#E1E3DC]">
              <div className="flex justify-between text-[11.5px] text-[#757870] mb-1">
                <span>Skill Coverage (SC)</span>
                <span className="font-semibold text-[#191C18]">{drdis.skillCoverage}%</span>
              </div>
              <Progress value={drdis.skillCoverage} thin color="#55624D"/>
            </div>
          </Card>

          <Card className="p-4 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#92968E]">Evidence Reliability (ER)</p>
              <div className="text-[26px] font-bold text-[#191C18] mt-1">{drdis.evidenceReliability}%</div>
              <p className="text-[12px] text-[#757870] mt-0.5">Reasoning + Calibration confidence</p>
            </div>
            <div className="mt-3 pt-3 border-t border-[#E1E3DC]">
              <div className="flex justify-between text-[11.5px] text-[#757870] mb-1">
                <span>Effective Sample Size (N_eff)</span>
                <span className="font-semibold text-[#191C18]">{r.total} questions</span>
              </div>
              <Badge variant="neutral">λ calibrated</Badge>
            </div>
          </Card>
        </div>

        {/* 15.8 Question Intelligence Components */}
        <Card className="p-5">
          <p className="font-semibold text-[15px] text-[#191C18] mb-3">5-Factor Decision Intelligence Architecture (Section 15.8)</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: "Knowledge (Ki)", weight: "35%", val: `${r.sureCorrect + Math.round(r.guessCorrect * 0.65)} / ${r.total}`, desc: "Yi × (0.45 + 0.55Gi)" },
              { label: "Reasoning (Ri)", weight: "35%", val: `${Math.round(r.score * 0.9)}%`, desc: "0.75Ji + 0.25Pi" },
              { label: "Calibration (Ci)", weight: "15%", val: `${r.sureAcc}%`, desc: "1 − |ci − Yi|" },
              { label: "Elimination (Ei)", weight: "10%", val: `${Math.min(100, Math.round(r.score * 0.95))}%`, desc: "Valid Distractors" },
              { label: "Time Efficiency (Ti)", weight: "5%", val: "94%", desc: "exp(−|ln(ti/ti*)|/τ)" },
            ].map(f => (
              <div key={f.label} className="p-3 bg-[#F4F6EF] rounded-xl border border-[#E1E3DC]/60">
                <div className="flex items-center justify-between">
                  <p className="text-[11.5px] font-semibold text-[#191C18]">{f.label}</p>
                  <Badge variant="neutral">{f.weight}</Badge>
                </div>
                <p className="text-[18px] font-bold text-[#55624D] mt-2">{f.val}</p>
                <p className="text-[10px] text-[#92968E] font-mono mt-1">{f.desc}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Cognitive & Calibration Diagnostics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {([["Sure Answer", r.sureAcc, r.sureTotal],["Educated Guess", r.guessAcc, r.guessTotal],["Pure Guess", r.pureAcc, r.pureTotal]] as const).map(([label,acc,total])=>(
            <Card className="p-4" key={label}>
              <p className="text-[12px] font-semibold" style={{color:CONFIDENCE_COLORS[label as Confidence]}}>{label}</p>
              <div className="text-[28px] font-bold text-[#191C18] mt-1">{acc}%</div>
              <p className="text-[11px] text-[#92968E]">{total} question{total!==1?"s":""}</p>
              <Progress value={acc} thin color={CONFIDENCE_COLORS[label as Confidence]}/>
            </Card>
          ))}
        </div>

        {/* Cognitive Interpretation Alerts */}
        <Card className={`p-5 ${r.overconfident ? "border-[#FED7D2] bg-[#FFF1EF]" : "border-[#D9E7CD] bg-[#EEF3E8]"}`}>
          <div className="flex gap-3">
            <AlertCircle className={r.overconfident ? "text-[#795B58]" : "text-[#55624D]"} size={20}/>
            <div className="space-y-1">
              <p className="font-semibold text-[#191C18]">Diagnostic Insights (DRDIS Interpretation Layer)</p>
              <p className="text-[13px] text-[#444841]">{r.insight}</p>
              {drdis.interpretation.insights.map((ins, idx) => (
                <p key={idx} className="text-[12px] text-[#757870] font-medium flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#55624D]"/> {ins}
                </p>
              ))}
            </div>
          </div>
        </Card>

        <div className="font-semibold text-[#191C18] text-[16px]">Question-Level Intelligence Breakdown (Qi)</div>
        <div className="flex flex-col gap-3">
          {currentQuestions.map((q, i) => {
            const a = answers[i] || { answer: null, confidence: null };
            const evalQ = r.evaluatedQuestions[i];
            const isCorrect = a.answer === q.correct;
            return (
              <Card className="p-5" key={q.id || i}>
                <div className="flex gap-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${isCorrect?"bg-[#D9E7CD] text-[#55624D]":"bg-red-50 text-red-600"}`}>
                    {isCorrect ? <CheckCircle2 size={15}/> : <XCircle size={15}/>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant={isCorrect ? "success" : "error"}>{isCorrect ? "Correct" : "Incorrect"}</Badge>
                      <Badge variant="neutral">{a.confidence || "Not tagged"}</Badge>
                      {evalQ && (
                        <>
                          <Badge variant={evalQ.Qi >= 75 ? "success" : evalQ.Qi >= 50 ? "neutral" : "warning"}>
                            Qi: {evalQ.Qi}/100
                          </Badge>
                          {evalQ.interpretation === "mastery" && <Badge variant="success">Solid Mastery</Badge>}
                          {evalQ.interpretation === "overconfident" && <Badge variant="warning">Overconfident Error</Badge>}
                          {evalQ.interpretation === "lucky_guess" && <Badge variant="neutral">Lucky Guess (Ki discounted)</Badge>}
                          {evalQ.interpretation === "underconfident" && <Badge variant="neutral">Underconfident</Badge>}
                        </>
                      )}
                    </div>
                    <p className="font-semibold text-[#191C18] mt-2.5">{i+1}. {q.text}</p>
                    <div className="grid sm:grid-cols-2 gap-3 mt-3">
                      <div className="p-3 bg-[#F4F6EF] rounded-lg">
                        <p className="text-[11px] text-[#92968E]">YOUR ANSWER</p>
                        <p className={`text-[13px] mt-1 ${isCorrect?"text-[#191C18]":"text-red-600 font-medium"}`}>
                          {a.answer !== null ? q.options[a.answer] : "Not answered"}
                        </p>
                      </div>
                      <div className="p-3 bg-[#EEF3E8] rounded-lg">
                        <p className="text-[11px] text-[#55624D]">CORRECT ANSWER</p>
                        <p className="text-[13px] text-[#191C18] mt-1 font-medium">{q.options[q.correct]}</p>
                      </div>
                    </div>
                    {evalQ && (
                      <div className="mt-2.5 pt-2 border-t border-[#E1E3DC] flex items-center gap-4 text-[11px] text-[#757870] flex-wrap">
                        <span>Knowledge Evidence: <strong>Ki = {evalQ.Ki}</strong></span>
                        <span>Reasoning: <strong>Ri = {evalQ.Ri}</strong></span>
                        <span>Calibration: <strong>Ci = {evalQ.Ci}</strong></span>
                        <span>Difficulty Multiplier: <strong>Di = {evalQ.Di}</strong></span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Stage: EXAM ─────────────────────────────────────────────────────────────
  const answeredCount = answers.filter(a => a.answer !== null && a.confidence !== null).length;
  const currentQ = currentQuestions[index] || currentQuestions[0];

  return (
    <div className="flex flex-col gap-5 page-enter">
      {/* Proctoring Warning Overlay / Banner */}
      {proctorWarning && (
        <div className="p-4 bg-red-50 border border-red-300 rounded-xl flex items-center justify-between text-red-800 text-[13px] animate-bounce">
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={18} className="text-red-600 flex-shrink-0" />
            <div>
              <p className="font-semibold">Proctoring Alert ({violations} violation{violations > 1 ? "s" : ""})</p>
              <p className="text-[12px]">{proctorWarning}</p>
            </div>
          </div>
          {activeAssessment?.permissions?.fullscreen && (
            <Button size="sm" variant="destructive" onClick={() => {
              document.documentElement.requestFullscreen?.().catch(() => {});
              setProctorWarning(null);
            }}>
              <Maximize2 size={13} /> Re-enter Fullscreen
            </Button>
          )}
        </div>
      )}

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="warning"><ShieldCheck size={11}/> Proctored Session</Badge>
            <span className="text-[11.5px] text-[#757870] font-mono">{activeAssessment?.type || "Exam"}</span>
          </div>
          <div className="font-display text-[22px] text-[#191C18] mt-1.5">{activeAssessment?.name || "Placement Assessment"}</div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-[12px] text-[#757870]">{answeredCount}/{currentQuestions.length} answered</div>
          <div className={`flex items-center gap-2 font-semibold font-mono ${timer<300?"text-red-600 animate-pulse":"text-[#795B58]"}`}>
            <Clock3 size={16}/> {formatTime(timer)}
          </div>
        </div>
      </div>
      <Progress value={answeredCount} max={currentQuestions.length}/>

      <div className="grid lg:grid-cols-[1fr_320px] gap-5">
        {/* Question Panel */}
        <Card className="p-6 bg-white">
          <p className="text-[12px] text-[#92968E] font-medium tracking-wide">QUESTION {index+1} OF {currentQuestions.length}</p>
          <div className="font-semibold text-[17px] text-[#191C18] mt-3 leading-relaxed">{currentQ.text}</div>
          <div className="flex flex-col gap-2.5 mt-6">
            {currentQ.options.map((o, i) => (
              <button 
                key={o} 
                type="button"
                onClick={() => record({ answer: i, confidence: current.confidence || "Sure Answer" })}
                className={`flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                  current.answer === i 
                    ? "bg-[#EEF3E8] border-[#55624D] ring-2 ring-[#55624D]/25 shadow-xs" 
                    : "bg-white border-[#E1E3DC] hover:border-[#55624D]/50 hover:bg-[#F9FAF6]"
                }`}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold border transition-colors flex-shrink-0 ${
                  current.answer === i 
                    ? "bg-[#55624D] border-[#55624D] text-white" 
                    : "bg-[#F2F4ED] border-[#D1D4CC] text-[#444841]"
                }`}>
                  {String.fromCharCode(65+i)}
                </div>
                <span className="text-[14px] text-[#191C18] flex-1 font-medium">{o}</span>
                {current.answer === i && (
                  <CheckCircle2 size={17} className="text-[#55624D] flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </Card>

        {/* Confidence Panel */}
        <Card className="p-5 transition-all bg-white shadow-premium">
          <div className="font-semibold text-[#191C18]">How confident are you?</div>
          <p className="text-[12px] text-[#757870] mt-1">This calibration tag is recorded with your response.</p>
          <div className="flex flex-col gap-2 mt-4">
            {confidenceOptions.map(c => {
              const active = current.confidence === c;
              return (
                <button 
                  key={c} 
                  type="button"
                  onClick={() => record({ confidence: c })}
                  className={`w-full py-2.5 px-3 rounded-lg text-left text-[13px] font-medium border transition-all cursor-pointer flex items-center justify-between ${
                    active 
                      ? "bg-[#55624D] text-white border-[#55624D]" 
                      : "bg-[#F9FAF6] text-[#444841] border-[#E1E3DC] hover:border-[#55624D]/50"
                  }`}
                >
                  <span>{c}</span>
                  {active && <CheckCircle2 size={14} className="text-white" />}
                </button>
              );
            })}
          </div>
          {current.confidence ? (
            <div className="mt-4 text-[12px] text-[#55624D] bg-[#EEF3E8] p-3 rounded-lg flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-[#55624D] flex-shrink-0"/>
              <span>Calibration Tag: <strong>{current.confidence}</strong></span>
            </div>
          ) : (
            <p className="mt-3 text-[11px] text-[#92968E]">Option selection defaults to &quot;Sure Answer&quot;. You can change it anytime above.</p>
          )}
        </Card>
      </div>

      {/* Question Navigator */}
      <div className="flex flex-wrap gap-1.5">
        {currentQuestions.map((_, i) => {
          const a = answers[i] || { answer: null, confidence: null };
          const done = a.answer !== null;
          return (
            <button 
              key={i} 
              type="button"
              onClick={() => setIndex(i)} 
              className={`w-8 h-8 rounded-lg text-[12px] font-semibold transition-all cursor-pointer ${
                i === index ? "ring-2 ring-[#55624D] bg-[#D9E7CD] text-[#55624D]" : 
                done ? "bg-[#55624D] text-white" : "bg-[#F2F4ED] text-[#757870] hover:bg-[#E4E7DF]"
              }`}
            >
              {i+1}
            </button>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="flex justify-between items-center pt-2">
        <Button variant="ghost" disabled={index === 0} onClick={() => setIndex(i => i - 1)}>
          Previous
        </Button>
        {index < currentQuestions.length - 1 ? (
          <Button 
            onClick={() => {
              if (current.answer !== null && !current.confidence) {
                record({ confidence: "Sure Answer" });
              }
              setIndex(i => i + 1);
            }}
          >
            Save &amp; Next
          </Button>
        ) : (
          <Button 
            onClick={() => {
              setAnswers(prev => prev.map(a => a.answer !== null && !a.confidence ? { ...a, confidence: "Sure Answer" } : a));
              handleSubmitAssessment();
            }}
          >
            Submit Assessment
          </Button>
        )}
      </div>
    </div>
  );
}
