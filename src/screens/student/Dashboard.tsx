import React from "react";
import { Card, Badge, Progress, Stat, ScoreRing, SectionHeader, Button } from "../../components/ui";
import { student, readinessBreakdown, performanceTrend, recentAssessments, upcomingAssessments, challenges, courses, subjectPerformance } from "../../data/mockData";
import { ArrowRight, Flame, Target, BookOpen, Brain, FileText, Zap, TrendingUp, Clock, AlertCircle, Code2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useUser } from "../../context/UserContext";
import { subscribeAssessments, AssessmentItem } from "../../services/assessmentSyncService";

const recs = [
  { icon:<AlertCircle size={13}/>, text:"Your OS score is 69 — practice 20 more questions this week.",     action:"Practice Now", page:"practice", color:"#795B58" },
  { icon:<FileText size={13}/>,    text:"Resume is missing measurable outcomes. ATS score: 72%.",         action:"Open Resume",  page:"resume",   color:"#795B58" },
  { icon:<Brain size={13}/>,       text:"Warm up before your next AI interview with 2 mock questions.",    action:"Start",        page:"ai-interview", color:"#55624D" },
  { icon:<TrendingUp size={13}/>,  text:"Java performance improved 8% this month. Keep it up!",           action:null,           page:null,       color:"#55624D" },
];

export default function Dashboard({ onNavigate }: { onNavigate:(p:string)=>void }) {
  const { profile, activities } = useUser();
  const [liveAssessments, setLiveAssessments] = React.useState<AssessmentItem[]>([]);

  React.useEffect(() => {
    const unsubscribe = subscribeAssessments((list) => {
      setLiveAssessments(list.filter(a => a.status === "published"));
    });
    return () => unsubscribe();
  }, []);

  const displayAssessments = activities.length > 0 
    ? activities.slice(0, 5).map((act, idx) => ({
        id: act.id || String(idx),
        name: act.title,
        date: new Date(act.completedAt || Date.now()).toLocaleDateString(),
        score: act.score,
        status: "completed",
        proctored: act.type === "assessment",
      }))
    : [];

  return (
    <div className="flex flex-col gap-6 page-enter">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-[28px] text-[#191C18] leading-tight">Welcome back, {(profile?.fullName || profile?.name || "Student").split(" ")[0]}.</h1>
          <p className="text-[14px] text-[#757870] mt-1">Here's where you stand today.</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="secondary" size="sm" onClick={()=>onNavigate("practice")}><Zap size={13}/> Practice</Button>
          <Button variant="secondary" size="sm" onClick={()=>onNavigate("assessments")}><BookOpen size={13}/> Assessments</Button>
          <Button variant="primary" size="sm" onClick={()=>onNavigate("ai-interview")}><Brain size={13}/> AI Interview</Button>
        </div>
      </div>

      {/* Daily challenge — primary action */}
      <Card className="p-6 glass elevated border-[#FED7D2]">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FED7D2] text-[#795B58] flex items-center justify-center"><Flame size={23}/></div>
            <div><div className="flex items-center gap-2"><Badge variant="warning">Today's challenge</Badge><Badge variant="neutral">Medium</Badge></div><div className="font-semibold text-[17px] text-[#191C18] mt-2">Two Sum Variant</div><p className="text-[12.5px] text-[#757870] mt-1">5 questions · 20 min · 50 XP · {profile?.streak || 0}-day streak</p></div>
          </div>
          <div className="min-w-48"><div className="flex justify-between text-[11px] text-[#757870] mb-2"><span>Today's progress</span><span>0/5</span></div><Progress value={0}/><Button className="w-full mt-3" onClick={()=>onNavigate("challenges")}>Start daily challenge</Button></div>
        </div>
      </Card>

      {/* KPI row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { 
            label: "Readiness Score",  
            value: `${profile?.readinessScore ?? 0}%`,   
            sub: (profile?.readinessScore ?? 0) > 0 ? "Current assessment score" : "Take assessments to calculate",   
            trend: (profile?.readinessScore ?? 0) > 0 ? 3 : undefined, 
            color: "#55624D" 
          },
          { 
            label: "Tests Completed",  
            value: (profile?.testsCompleted ?? 0).toString(),    
            sub: (profile?.testsCompleted ?? 0) > 0 ? `${profile?.testsCompleted} tests completed` : "No tests completed yet" 
          },
          { 
            label: "Practice Streak",  
            value: `${profile?.streak ?? 0}d`,   
            sub: (profile?.streak ?? 0) > 0 ? "Active streak" : "Start your daily streak", 
            color: "#795B58" 
          },
          { 
            label: "Questions Solved", 
            value: (profile?.questionsSolved ?? 0).toLocaleString(), 
            sub: (profile?.questionsSolved ?? 0) > 0 ? `${profile?.questionsSolved} solved` : "No questions solved yet" 
          },
        ].map(s=><Card key={s.label} className="p-4"><Stat {...s}/></Card>)}
      </div>

      {/* Readiness + trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5">
          <SectionHeader title="Overall Readiness" action="View Details" onAction={()=>onNavigate("readiness")}/>
          <div className="flex flex-col items-center py-5"><ScoreRing score={profile?.readinessScore ?? 0} size={130}/></div>
          <div className="flex flex-col gap-2.5">
            {readinessBreakdown.slice(0,5).map(r=>(
              <div key={r.label} className="flex items-center gap-3">
                <p className="text-[12px] text-[#757870] w-28 flex-shrink-0">{r.label}</p>
                <Progress value={(profile?.readinessScore ?? 0) > 0 ? r.score : 0} color={r.color} thin/>
                <p className="text-[12px] font-semibold text-[#444841] w-6 flex-shrink-0">{(profile?.readinessScore ?? 0) > 0 ? r.score : 0}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 lg:col-span-2">
          <SectionHeader title="Performance Trend" subtitle="Score & accuracy over 6 months" action="Full Analytics" onAction={()=>onNavigate("performance")}/>
          <div className="mt-4 h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceTrend} margin={{top:4,right:8,left:-20,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F2F4ED"/>
                <XAxis dataKey="month" tick={{fontSize:11,fill:"#92968E"}}/>
                <YAxis tick={{fontSize:11,fill:"#92968E"}} domain={[50,100]}/>
                <Tooltip contentStyle={{background:"white",border:"1px solid #E1E3DC",borderRadius:8,fontSize:12}}/>
                <Line type="monotone" dataKey="score" stroke="#55624D" strokeWidth={2} dot={{fill:"#55624D",r:3}} name="Score"/>
                <Line type="monotone" dataKey="accuracy" stroke="#795B58" strokeWidth={2} strokeDasharray="4 2" dot={{fill:"#795B58",r:3}} name="Accuracy %"/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {subjectPerformance.slice(0,4).map(s=>(
              <div key={s.subject} className="text-center p-2 rounded-lg bg-[#F4F6EF]">
                <p className="text-[11px] text-[#757870] mb-0.5">{s.subject}</p>
                <p className="text-[16px] font-bold text-[#191C18]">{s.score}</p>
                <Progress value={s.score} thin color={s.score>=80?"#55624D":"#795B58"}/>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Second row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Upcoming */}
        <Card className="p-5">
          <SectionHeader title="Upcoming Assessments" action="View All" onAction={()=>onNavigate("assessments")}/>
          {liveAssessments.length === 0 ? (
            <div className="py-6 text-center text-[#757870]">
              <p className="text-[13px] font-medium text-[#191C18]">No upcoming assessments</p>
              <p className="text-[11.5px] mt-1 text-[#92968E]">New scheduled tests will appear here.</p>
              <Button variant="secondary" size="sm" className="mt-3 text-[12px]" onClick={()=>onNavigate("assessments")}>Browse Assessments</Button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 mt-4">
              {liveAssessments.slice(0, 4).map(a=>(
                <div key={a.id || a.name} className="flex items-start gap-3 p-3 rounded-[9px] bg-[#F4F6EF] hover:bg-[#F2F4ED] transition-colors cursor-pointer group" onClick={()=>onNavigate("assessments")}>
                  <div className="w-8 h-8 rounded-lg bg-[#D9E7CD] flex items-center justify-center flex-shrink-0"><BookOpen size={14} className="text-[#55624D]"/></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#191C18] truncate">{a.name}</p>
                    <p className="text-[11.5px] text-[#757870]">{a.duration} mins · {a.questions} questions</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Badge variant="neutral">{a.type || "Benchmark"}</Badge>
                      {a.proctored && <Badge variant="warning">Proctored</Badge>}
                    </div>
                  </div>
                  <ArrowRight size={13} className="text-[#92968E] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1"/>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Recommendations */}
        <Card className="p-5">
          <SectionHeader title="AI Recommendations"/>
          <div className="flex flex-col gap-3 mt-4">
            {recs.map((r,i)=>(
              <div key={i} className="flex items-start gap-2.5 p-3 rounded-[9px] border border-[#E1E3DC] hover:border-[#C5C8BE] transition-colors">
                <div className="mt-0.5 flex-shrink-0" style={{color:r.color}}>{r.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] text-[#444841] leading-snug">{r.text}</p>
                  {r.action && <button className="text-[12px] font-semibold mt-1 hover:underline" style={{color:r.color}} onClick={()=>r.page&&onNavigate(r.page)}>{r.action} →</button>}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Coding Practice Card */}
        <Card className="p-5 cursor-pointer" onClick={()=>onNavigate("coding")}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#F2F4ED] flex items-center justify-center"><Code2 size={18} className="text-[#55624D]"/></div>
            <div>
              <p className="font-semibold text-[#191C18]">Coding Practice</p>
              <p className="text-[12px] text-[#757870]">Solve problems in fullscreen mode</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Courses */}
      <Card className="p-5">
        <SectionHeader title="Learning Progress" action="All Courses" onAction={()=>onNavigate("learning")}/>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {courses.map(c=>(
            <div key={c.id} className="p-4 rounded-[10px] border border-[#E1E3DC] hover:border-[#55624D]/30 hover:shadow-premium transition-all cursor-pointer group" onClick={()=>onNavigate("learning")}>
              <div className="flex items-center justify-between mb-2">
                <Badge variant={c.progress===100?"success":"neutral"}>{c.progress===100?"Done":`${c.progress}%`}</Badge>
                <Badge variant="neutral">{c.difficulty}</Badge>
              </div>
              <p className="text-[13px] font-semibold text-[#191C18] leading-snug mb-1 group-hover:text-[#55624D] transition-colors">{c.title}</p>
              <p className="text-[11.5px] text-[#92968E] mb-3">{c.completed}/{c.modules} modules</p>
              <Progress value={c.progress} color="#55624D"/>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent assessments */}
      <Card className="p-5">
        <SectionHeader title="Recent Assessments" action="View All" onAction={()=>onNavigate("performance")}/>
        {displayAssessments.length === 0 ? (
          <div className="py-8 text-center text-[#757870]">
            <p className="text-[14px] font-medium text-[#191C18]">No assessments completed yet</p>
            <p className="text-[12px] mt-1 text-[#92968E]">Take your first practice test or assessment to see your scores and analysis here.</p>
            <Button variant="primary" size="sm" className="mt-3" onClick={()=>onNavigate("assessments")}>Start an Assessment</Button>
          </div>
        ) : (
          <div className="overflow-x-auto mt-4">
            <table className="data-table">
              <thead><tr><th>Assessment</th><th>Date</th><th>Score</th><th>Status</th><th>Proctored</th></tr></thead>
              <tbody>
                {displayAssessments.map(a=>(
                  <tr key={a.id} className="cursor-pointer" onClick={()=>onNavigate("performance")}>
                    <td className="font-medium text-[#191C18]">{a.name}</td>
                    <td className="text-[#757870]">{a.date}</td>
                    <td>{a.score!==null?<span className={`font-semibold ${a.score>=80?"text-[#55624D]":a.score>=60?"text-[#795B58]":"text-red-600"}`}>{a.score}/100</span>:<span className="text-[#92968E]">Pending</span>}</td>
                    <td><Badge variant={a.status==="completed"?"success":"info"}>{a.status==="completed"?"Completed":"Upcoming"}</Badge></td>
                    <td>{a.proctored?<Badge variant="warning">Yes</Badge>:<span className="text-[#92968E] text-[12px]">No</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
