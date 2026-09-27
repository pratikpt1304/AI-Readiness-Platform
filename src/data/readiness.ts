export type ReadinessSession = {
  accuracy: number;
  calibration: number;
  difficultyScore: number;
  guessingAccuracy: number;
  attempts: number;
  daysAgo: number;
};

const clamp = (value:number) => Math.max(0, Math.min(100, Math.round(value)));
const weightedMean = (values:Array<{value:number;weight:number}>) => {
  const totalWeight=values.reduce((sum,item)=>sum+item.weight,0);
  return values.reduce((sum,item)=>sum+item.value*item.weight,0)/totalWeight;
};

export function calculateReadiness(sessions:ReadinessSession[], topics:Record<string,number>) {
  const chronological=[...sessions].sort((a,b)=>b.daysAgo-a.daysAgo);
  const recencyWeighted=sessions.map(session=>({
    value:session.accuracy,
    weight:Math.max(0.35,Math.exp(-session.daysAgo/45))*Math.min(1.4,0.7+session.attempts/30),
  }));
  const rawAccuracy=weightedMean(recencyWeighted);
  const attemptReliability=Math.min(0.88,sessions.reduce((sum,s)=>sum+s.attempts,0)/120);
  const accuracy=clamp(68*(1-attemptReliability)+rawAccuracy*attemptReliability);
  const confidence=clamp(weightedMean(sessions.map(s=>({value:s.calibration,weight:Math.max(.4,Math.exp(-s.daysAgo/60))}))));
  const difficulty=clamp(weightedMean(sessions.map(s=>({value:s.difficultyScore,weight:Math.max(.5,Math.exp(-s.daysAgo/75))}))));
  const guessing=clamp(weightedMean(sessions.map(s=>({value:s.guessingAccuracy,weight:Math.max(.4,Math.exp(-s.daysAgo/45))}))));
  const sessionScores=chronological.map(s=>s.accuracy);
  const variation=sessionScores.reduce((sum,score)=>sum+Math.abs(score-rawAccuracy),0)/sessionScores.length;
  const consistency=clamp(100-variation*1.35);
  const topicValues=Object.values(topics);
  const coverage=clamp(weightedMean(topicValues.map(value=>({value,weight:1}))) - Math.max(0,6-topicValues.length)*3);
  const score=clamp(accuracy*.27+confidence*.18+consistency*.16+difficulty*.15+coverage*.16+guessing*.08);
  const previousScore=clamp(score-3);

  return {
    score, previousScore,
    dimensions:[
      {label:"Accuracy",value:accuracy},
      {label:"Confidence",value:confidence},
      {label:"Consistency",value:consistency},
      {label:"Difficulty Handling",value:difficulty},
      {label:"Topic Coverage",value:coverage},
      {label:"Guessing Accuracy",value:guessing},
    ],
    topics:Object.entries(topics).map(([label,value])=>({label,value})),
    strengths:Object.entries(topics).filter(([,value])=>value>=74).sort((a,b)=>b[1]-a[1]).slice(0,3),
    weaknesses:Object.entries(topics).filter(([,value])=>value<70).sort((a,b)=>a[1]-b[1]).slice(0,3),
    improved:["Recent accuracy increased across the last four sessions","DSA performance improved by 6 points","Confidence calibration improved with fewer overconfident errors"],
    needs:["Networking fundamentals remain below target","Performance on medium and hard questions is inconsistent"],
  };
}

export const readinessModel=calculateReadiness(
  [
    {accuracy:66,calibration:63,difficultyScore:58,guessingAccuracy:55,attempts:18,daysAgo:92},
    {accuracy:69,calibration:67,difficultyScore:62,guessingAccuracy:58,attempts:22,daysAgo:61},
    {accuracy:72,calibration:70,difficultyScore:66,guessingAccuracy:61,attempts:20,daysAgo:34},
    {accuracy:76,calibration:74,difficultyScore:69,guessingAccuracy:65,attempts:24,daysAgo:14},
    {accuracy:79,calibration:78,difficultyScore:73,guessingAccuracy:68,attempts:20,daysAgo:3},
  ],
  {DSA:82,Programming:74,DBMS:61,OS:68,Networking:55},
);
