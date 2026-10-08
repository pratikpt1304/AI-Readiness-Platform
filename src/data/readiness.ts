/**
 * DOAP AI Readiness Platform - DRDIS Engine Bridge
 * Based on Section 15 of DOAP Project Synopsis (Sanjivani University)
 */

import {
  calculateOverallDRDIS,
  evaluateQuestion,
  QuestionEvaluationInput,
  DRDISModelOutput,
  QuestionIntelligenceResult
} from "../services/drdisModel";

export type ReadinessSession = {
  accuracy: number;
  calibration: number;
  difficultyScore: number;
  guessingAccuracy: number;
  attempts: number;
  daysAgo: number;
};

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

export function calculateReadiness(sessions: ReadinessSession[], topics: Record<string, number>) {
  // Convert historical session signals into Question Intelligence equivalents
  const mockQuestions: QuestionEvaluationInput[] = sessions.flatMap((s, idx) => {
    const isCorr = s.accuracy >= 65;
    return [
      {
        questionId: `hist-${idx}-1`,
        subject: "DSA",
        topic: "Data Structures",
        difficulty: s.difficultyScore >= 70 ? "Hard" : s.difficultyScore >= 60 ? "Medium" : "Easy",
        isCorrect: isCorr,
        statedConfidence: s.calibration / 100,
        decisionType: s.guessingAccuracy > 65 ? "Educated Guess" : s.calibration > 75 ? "Sure-shot" : "Pure Guess",
      },
      {
        questionId: `hist-${idx}-2`,
        subject: "Aptitude",
        topic: "Analytical Reasoning",
        difficulty: "Medium",
        isCorrect: s.accuracy >= 55,
        statedConfidence: s.calibration / 100,
        decisionType: s.calibration > 70 ? "Sure-shot" : "Educated Guess",
      }
    ];
  });

  const drdisOutput: DRDISModelOutput = calculateOverallDRDIS(mockQuestions.map(evaluateQuestion));

  const score = clamp(drdisOutput.overallDRDIS);
  const previousScore = clamp(score - 3);

  // 15.12 4 Core DRDIS Domains & 15.8 Signals
  const dimensions = [
    { label: "Knowledge Evidence (Ki)", value: clamp(drdisOutput.evidenceReliability) },
    { label: "Confidence Calibration (Ci)", value: clamp(sessions.reduce((a, b) => a + b.calibration, 0) / sessions.length) },
    { label: "Reasoning & Elimination (Ri+Ei)", value: clamp(drdisOutput.skillCoverage) },
    { label: "Coding & DSA (Sd)", value: clamp(drdisOutput.domains["Coding"]?.adjustedScore || 75) },
    { label: "Aptitude & Analysis (Sd)", value: clamp(drdisOutput.domains["Aptitude"]?.adjustedScore || 70) },
    { label: "Job Readiness Score (JRS)", value: clamp(drdisOutput.jobReadinessScore) },
  ];

  return {
    score,
    previousScore,
    jobReadinessScore: drdisOutput.jobReadinessScore,
    skillCoverage: drdisOutput.skillCoverage,
    evidenceReliability: drdisOutput.evidenceReliability,
    dimensions,
    drdisDomains: drdisOutput.domains,
    topics: Object.entries(topics).map(([label, value]) => ({ label, value })),
    strengths: Object.entries(topics).filter(([, value]) => value >= 74).sort((a, b) => b[1] - a[1]).slice(0, 3),
    weaknesses: Object.entries(topics).filter(([, value]) => value < 70).sort((a, b) => a[1] - b[1]).slice(0, 3),
    improved: [
      "Knowledge Evidence (Ki) validated across recent assessments with verified reasoning",
      "Confidence calibration (Ci) improved with reduced overconfidence penalties",
      "Option elimination behavior (Ei) correctly filtered relevant distractors in DSA"
    ],
    needs: [
      "Computer Networks fundamentals need additional verified evidence to overcome N_eff shrinkage",
      "Time efficiency (Ti) on Hard questions deviates slightly from expected tolerance tau"
    ],
    interpretationInsights: drdisOutput.interpretation.insights,
  };
}

export const readinessModel = calculateReadiness(
  [
    { accuracy: 66, calibration: 63, difficultyScore: 58, guessingAccuracy: 55, attempts: 18, daysAgo: 92 },
    { accuracy: 69, calibration: 67, difficultyScore: 62, guessingAccuracy: 58, attempts: 22, daysAgo: 61 },
    { accuracy: 72, calibration: 70, difficultyScore: 66, guessingAccuracy: 61, attempts: 20, daysAgo: 34 },
    { accuracy: 76, calibration: 74, difficultyScore: 69, guessingAccuracy: 65, attempts: 24, daysAgo: 14 },
    { accuracy: 79, calibration: 78, difficultyScore: 73, guessingAccuracy: 68, attempts: 20, daysAgo: 3 },
  ],
  { DSA: 82, Programming: 74, DBMS: 61, OS: 68, Networking: 55 },
);
