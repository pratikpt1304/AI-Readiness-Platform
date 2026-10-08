/**
 * DOAP Readiness & Decision Intelligence Score (DRDIS) Engine
 * Implements Section 15 of DOAP Project Synopsis (Sanjivani University / M.Tech CSE)
 * 
 * Includes:
 * 15.1 Question-Level Data Capture
 * 15.2 Knowledge Evidence Score (Ki)
 * 15.3 Reasoning Quality Score (Ri)
 * 15.4 Confidence Calibration Score (Ci)
 * 15.5 Option-Elimination Score (Ei)
 * 15.6 Time-Efficiency Score (Ti)
 * 15.7 Difficulty Adjustment (Di)
 * 15.8 Final Question Intelligence Score (Qi)
 * 15.10 Domain-Level Readiness Score (Sd)
 * 15.11 Sample-Size Reliability Adjustment (lambda and S*d)
 * 15.12 Overall DRDIS Readiness Score (Geometric Mean)
 * 15.13 Job Readiness Score (JRS)
 * 15.14 Interpretation Layer
 */

export type DecisionType = "Sure-shot" | "Educated Guess" | "Pure Guess";

export interface QuestionEvaluationInput {
  questionId: string | number;
  subject?: string;
  topic?: string;
  difficulty?: "Easy" | "Medium" | "Hard" | string;
  normalizedDifficulty?: number; // di in [0, 1]
  isCorrect: boolean; // Yi in {0, 1}
  statedConfidence?: number; // ci in [0, 1]
  decisionType?: DecisionType | "Sure Answer" | "sure-answer" | "educated-guess" | "pure-guess";
  reasoningValidity?: number; // Ji in [0, 1]
  reasoningCompleteness?: number; // Pi in [0, 1]
  eliminatedOptionsCount?: number; // Valid options eliminated
  totalEliminatableOptions?: number; // Options that should be eliminated
  responseTimeSeconds?: number; // ti
  expectedTimeSeconds?: number; // ti*
}

export interface QuestionIntelligenceResult {
  questionId: string | number;
  subject: string;
  topic: string;
  difficulty: string;
  isCorrect: boolean;
  Yi: number; // 0 or 1
  ci: number; // Stated confidence [0, 1]
  Gi: number; // Decision evidence coefficient
  Ki: number; // Knowledge evidence [0, 1]
  Ji: number; // Reasoning validity [0, 1]
  Pi: number; // Reasoning completeness [0, 1]
  Ri: number; // Reasoning quality [0, 1]
  Ci: number; // Confidence calibration [0, 1]
  Ei: number; // Option elimination [0, 1]
  Ti: number; // Time efficiency [0, 1]
  di: number; // Normalized difficulty [0, 1]
  Di: number; // Difficulty multiplier [0.85, 1.15]
  Qi: number; // Question Intelligence Score [0, 100]
  interpretation: "mastery" | "overconfident" | "underconfident" | "lucky_guess" | "cautious_error" | "standard";
}

export interface DomainScoreResult {
  domain: string;
  rawScore: number; // Sd [0, 100]
  effectiveSampleSize: number; // Neff
  reliabilityFactor: number; // lambda [0, 1]
  adjustedScore: number; // S*d [0, 100]
  weight: number; // wd
  questionCount: number;
}

export interface DRDISModelOutput {
  overallDRDIS: number; // 0 - 100
  jobReadinessScore: number; // JRS 0 - 100
  skillCoverage: number; // SC 0 - 100
  evidenceReliability: number; // ER 0 - 100
  domains: Record<string, DomainScoreResult>;
  questionEvaluations: QuestionIntelligenceResult[];
  interpretation: {
    overconfidentCount: number;
    underconfidentCount: number;
    luckyGuessesCount: number;
    solidMasteryCount: number;
    insights: string[];
  };
}

// ─── 15.1 Decision Type Coefficients (Gi) ──────────────────────────────────
export function getDecisionCoefficient(decisionType?: string): { Gi: number; ciDefault: number } {
  if (!decisionType) return { Gi: 1.0, ciDefault: 0.90 };
  const lower = decisionType.toLowerCase().replace(/[-_]/g, " ");
  if (lower.includes("sure") || lower.includes("shot")) {
    return { Gi: 1.00, ciDefault: 0.95 };
  }
  if (lower.includes("educated")) {
    return { Gi: 0.65, ciDefault: 0.65 };
  }
  if (lower.includes("pure") || lower.includes("guess")) {
    return { Gi: 0.20, ciDefault: 0.25 };
  }
  return { Gi: 1.00, ciDefault: 0.85 };
}

// ─── 15.6 Time Efficiency Parameter ─────────────────────────────────────────
const TIME_TOLERANCE_TAU = 0.85;

export function calculateTimeEfficiency(actualSec: number, expectedSec: number): number {
  if (actualSec <= 0 || expectedSec <= 0) return 1.0;
  const ratio = actualSec / expectedSec;
  const dev = Math.abs(Math.log(ratio));
  const score = Math.exp(-dev / TIME_TOLERANCE_TAU);
  return Math.max(0, Math.min(1.0, score));
}

// ─── 15.7 Normalized Difficulty ────────────────────────────────────────────
export function getNormalizedDifficulty(diff?: string): { di: number; Di: number } {
  let di = 0.50; // Medium default
  if (diff) {
    const d = diff.toLowerCase();
    if (d.includes("easy") || d.includes("beginner")) di = 0.20;
    else if (d.includes("hard") || d.includes("advanced")) di = 0.85;
    else di = 0.50;
  }
  // Di = 0.85 + 0.30 * di (synopsis 15.7)
  const Di = 0.85 + 0.30 * di;
  return { di, Di };
}

// ─── 15.8 Single Question Evaluation (Qi) ──────────────────────────────────
export function evaluateQuestion(input: QuestionEvaluationInput): QuestionIntelligenceResult {
  const Yi = input.isCorrect ? 1 : 0;
  const { Gi, ciDefault } = getDecisionCoefficient(input.decisionType);
  const ci = typeof input.statedConfidence === "number" ? Math.max(0, Math.min(1, input.statedConfidence)) : ciDefault;

  // 15.2 Knowledge Evidence Score: Ki = Yi * (0.45 + 0.55 * Gi)
  const Ki = Yi * (0.45 + 0.55 * Gi);

  // 15.3 Reasoning Quality Score: Ri = 0.75 * Ji + 0.25 * Pi
  const Ji = typeof input.reasoningValidity === "number" ? input.reasoningValidity : (input.isCorrect ? 0.85 : 0.40);
  const Pi = typeof input.reasoningCompleteness === "number" ? input.reasoningCompleteness : 0.80;
  const Ri = Math.max(0, Math.min(1, 0.75 * Ji + 0.25 * Pi));

  // 15.4 Confidence Calibration Score: Ci = 1 - |ci - Yi|
  const Ci = Math.max(0, Math.min(1, 1 - Math.abs(ci - Yi)));

  // 15.5 Option Elimination Score: Ei
  let Ei = 0.5;
  if (input.totalEliminatableOptions && input.totalEliminatableOptions > 0) {
    Ei = Math.min(1, (input.eliminatedOptionsCount || 0) / input.totalEliminatableOptions);
  } else if (input.isCorrect) {
    Ei = Gi === 1.0 ? 0.90 : Gi === 0.65 ? 0.65 : 0.30;
  } else {
    Ei = 0.20;
  }

  // 15.6 Time Efficiency Score: Ti
  const { di, Di } = getNormalizedDifficulty(input.difficulty);
  const expectedTime = input.expectedTimeSeconds || (di <= 0.3 ? 45 : di >= 0.7 ? 120 : 75);
  const actualTime = input.responseTimeSeconds || expectedTime;
  const Ti = calculateTimeEfficiency(actualTime, expectedTime);

  // 15.8 Final Question Intelligence Score: Qi = Di * [0.35Ki + 0.35Ri + 0.15Ci + 0.10Ei + 0.05Ti] * 100
  const rawSum = 0.35 * Ki + 0.35 * Ri + 0.15 * Ci + 0.10 * Ei + 0.05 * Ti;
  const Qi = Math.max(0, Math.min(100, Math.round(Di * rawSum * 100 * 10) / 10));

  // 15.14 Interpretation signal
  let interpretation: QuestionIntelligenceResult["interpretation"] = "standard";
  if (ci >= 0.70 && !input.isCorrect) {
    interpretation = "overconfident";
  } else if (ci <= 0.45 && input.isCorrect) {
    interpretation = "underconfident";
  } else if (input.isCorrect && Gi <= 0.25) {
    interpretation = "lucky_guess";
  } else if (input.isCorrect && Gi >= 0.90 && Ri >= 0.75) {
    interpretation = "mastery";
  } else if (!input.isCorrect && ci <= 0.35) {
    interpretation = "cautious_error";
  }

  return {
    questionId: input.questionId,
    subject: input.subject || "General",
    topic: input.topic || "General",
    difficulty: input.difficulty || "Medium",
    isCorrect: input.isCorrect,
    Yi,
    ci,
    Gi,
    Ki: Math.round(Ki * 1000) / 1000,
    Ji,
    Pi,
    Ri: Math.round(Ri * 1000) / 1000,
    Ci: Math.round(Ci * 1000) / 1000,
    Ei: Math.round(Ei * 1000) / 1000,
    Ti: Math.round(Ti * 1000) / 1000,
    di,
    Di: Math.round(Di * 1000) / 1000,
    Qi,
    interpretation
  };
}

// ─── 15.10 & 15.11 Domain-Level Aggregation & Sample Size Reliability ──────
export function calculateDomainReadiness(
  questions: QuestionIntelligenceResult[],
  domainName: string,
  domainWeight: number,
  calibrationK = 5
): DomainScoreResult {
  if (questions.length === 0) {
    return {
      domain: domainName,
      rawScore: 50,
      effectiveSampleSize: 0,
      reliabilityFactor: 0,
      adjustedScore: 50,
      weight: domainWeight,
      questionCount: 0,
    };
  }

  // w_i = weight based on difficulty (harder questions carry more evidence weight)
  const weights = questions.map(q => q.Di);
  const sumWeights = weights.reduce((acc, w) => acc + w, 0);
  const sumSquaredWeights = weights.reduce((acc, w) => acc + w * w, 0);

  // S_d = Sum(wi * Qi) / Sum(wi)
  const weightedSum = questions.reduce((acc, q, i) => acc + weights[i] * q.Qi, 0);
  const rawScore = sumWeights > 0 ? weightedSum / sumWeights : 50;

  // 15.11 Effective sample size: N_eff = (Sum(wi))^2 / Sum(wi^2)
  const Neff = sumSquaredWeights > 0 ? (sumWeights * sumWeights) / sumSquaredWeights : questions.length;

  // lambda = Neff / (Neff + k)
  const lambda = Neff / (Neff + calibrationK);

  // S*_d = lambda * S_d + (1 - lambda) * 50
  const adjustedScore = Math.round((lambda * rawScore + (1 - lambda) * 50) * 10) / 10;

  return {
    domain: domainName,
    rawScore: Math.round(rawScore * 10) / 10,
    effectiveSampleSize: Math.round(Neff * 10) / 10,
    reliabilityFactor: Math.round(lambda * 100) / 100,
    adjustedScore,
    weight: domainWeight,
    questionCount: questions.length,
  };
}

// ─── 15.12 Overall DRDIS Calculation (Geometric Mean) ──────────────────────
export function calculateOverallDRDIS(
  evaluatedQuestions: QuestionIntelligenceResult[],
  customDomainWeights?: Record<string, number>
): DRDISModelOutput {
  // Default Domain Weights defined in Section 15.12
  const defaultWeights: Record<string, number> = {
    "Aptitude": 0.35,
    "Coding": 0.30,
    "Proctored Assessment": 0.25,
    "Behavioural/Decision Reliability": 0.10,
  };
  const weights = customDomainWeights || defaultWeights;

  // Group questions by domain
  const domainQuestions: Record<string, QuestionIntelligenceResult[]> = {
    "Aptitude": [],
    "Coding": [],
    "Proctored Assessment": [],
    "Behavioural/Decision Reliability": [],
  };

  evaluatedQuestions.forEach((q) => {
    const s = q.subject.toLowerCase();
    if (s.includes("code") || s.includes("dsa") || s.includes("java") || s.includes("python") || s.includes("algorithm")) {
      domainQuestions["Coding"].push(q);
    } else if (s.includes("aptitude") || s.includes("reasoning") || s.includes("quant") || s.includes("math")) {
      domainQuestions["Aptitude"].push(q);
    } else {
      domainQuestions["Proctored Assessment"].push(q);
    }
    // All questions contribute calibration signal to Behavioural/Decision Reliability
    domainQuestions["Behavioural/Decision Reliability"].push(q);
  });

  // Calculate S*_d for each domain
  const domains: Record<string, DomainScoreResult> = {};
  for (const [dom, qList] of Object.entries(domainQuestions)) {
    const w = weights[dom] || 0.25;
    domains[dom] = calculateDomainReadiness(qList, dom, w);
  }

  // DRDIS = 100 * Product( (S*_d / 100) ^ w_d )
  let logSum = 0;
  let totalWeight = 0;
  for (const [dom, res] of Object.entries(domains)) {
    const w = weights[dom] || 0.25;
    const normalized = Math.max(0.01, res.adjustedScore / 100);
    logSum += w * Math.log(normalized);
    totalWeight += w;
  }

  const geometricMean = totalWeight > 0 ? Math.exp(logSum / totalWeight) : 0.5;
  const overallDRDIS = Math.max(0, Math.min(100, Math.round(geometricMean * 100 * 10) / 10));

  // 15.13 Job Readiness Score: JRS = 0.60(DRDIS) + 0.25(SC) + 0.15(ER)
  // Calculate Skill Coverage (SC): Ratio of demonstrated topics with pass score
  const uniqueTopics = new Set(evaluatedQuestions.map(q => q.topic));
  const passedTopics = new Set(evaluatedQuestions.filter(q => q.Qi >= 60).map(q => q.topic));
  const skillCoverage = uniqueTopics.size > 0 
    ? Math.round((passedTopics.size / uniqueTopics.size) * 100) 
    : Math.min(100, Math.round(overallDRDIS * 0.9));

  // Calculate Evidence Reliability (ER): Calibration consistency & elimination
  const avgCalibration = evaluatedQuestions.length > 0 
    ? (evaluatedQuestions.reduce((a, b) => a + b.Ci, 0) / evaluatedQuestions.length) * 100 
    : 70;
  const guessDependency = evaluatedQuestions.filter(q => q.Gi <= 0.25).length / Math.max(1, evaluatedQuestions.length);
  const evidenceReliability = Math.max(10, Math.min(100, Math.round(avgCalibration * (1 - guessDependency * 0.35))));

  const jobReadinessScore = Math.max(0, Math.min(100, Math.round(
    0.60 * overallDRDIS + 0.25 * skillCoverage + 0.15 * evidenceReliability
  )));

  // 15.14 Interpretation Layer Insights
  const overconfident = evaluatedQuestions.filter(q => q.interpretation === "overconfident");
  const underconfident = evaluatedQuestions.filter(q => q.interpretation === "underconfident");
  const luckyGuesses = evaluatedQuestions.filter(q => q.interpretation === "lucky_guess");
  const solidMastery = evaluatedQuestions.filter(q => q.interpretation === "mastery");

  const insights: string[] = [];
  if (solidMastery.length > 0) {
    insights.push(`Demonstrated solid mastery on ${solidMastery.length} question(s) with confirmed reasoning and valid elimination.`);
  }
  if (overconfident.length > 0) {
    insights.push(`Detected overconfidence on ${overconfident.length} question(s) marked Sure Answer but answered incorrectly. Calibration penalty applied.`);
  }
  if (underconfident.length > 0) {
    insights.push(`Detected underconfidence on ${underconfident.length} question(s) solved correctly despite low confidence rating.`);
  }
  if (luckyGuesses.length > 0) {
    insights.push(`${luckyGuesses.length} correct question(s) were pure guesses. Knowledge evidence was appropriately discounted (Ki = 0.56 vs 1.00).`);
  }
  if (insights.length === 0) {
    insights.push("Steady baseline performance. Continue taking assessments to increase effective sample size (N_eff).");
  }

  return {
    overallDRDIS,
    jobReadinessScore,
    skillCoverage,
    evidenceReliability,
    domains,
    questionEvaluations: evaluatedQuestions,
    interpretation: {
      overconfidentCount: overconfident.length,
      underconfidentCount: underconfident.length,
      luckyGuessesCount: luckyGuesses.length,
      solidMasteryCount: solidMastery.length,
      insights,
    }
  };
}
