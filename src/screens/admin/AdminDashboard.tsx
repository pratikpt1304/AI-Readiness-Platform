import React, { useState, useEffect } from "react";
import { Card, Badge, SectionHeader, Button, Progress, Avatar, Stat } from "../../components/ui";
import { adminStats, adminGrowth, adminStudents } from "../../data/mockData";
import { db, collection, getDocs } from "../../firebase";
import { Users, FileText, Shield, TrendingUp, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

export default function AdminDashboard({ onNavigate }: { onNavigate:(p:string)=>void }) {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeTests: 3,
    attempts: 0,
    avgScore: 0,
    completionRate: 0,
    activeInterviews: 0,
    codingSubmissions: 0,
    proctoringAlerts: 0,
  });

  useEffect(() => {
    async function loadStats() {
      try {
        let studentsCount = 0;
        let totalScore = 0;
        let scoredStudents = 0;
        let totalCoding = 0;
        let totalInterviews = 0;

        const usersSnap = await getDocs(collection(db, "users"));
        usersSnap.forEach(d => {
          const u = d.data();
          if (u.role !== "admin") {
            studentsCount++;
            if (u.readinessScore > 0) {
              totalScore += Number(u.readinessScore);
              scoredStudents++;
            }
            totalCoding += Number(u.questionsSolved || 0);
            totalInterviews += Number(u.interviewsCompleted || 0);
          }
        });

        const subSnap = await getDocs(collection(db, "assessments_submissions"));
        const attemptsCount = subSnap.size;

        const avgScore = scoredStudents > 0 ? Math.round(totalScore / scoredStudents) : 0;
        const completionRate = studentsCount > 0 ? Math.min(100, Math.round((attemptsCount / studentsCount) * 100)) : 0;

        setStats({
          totalStudents: studentsCount,
          activeTests: 3,
          attempts: attemptsCount,
          avgScore,
          completionRate,
          activeInterviews: totalInterviews,
          codingSubmissions: totalCoding,
          proctoringAlerts: 0,
        });
      } catch (err) {
        console.warn("Could not load admin stats from Firestore:", err);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="flex flex-col gap-6 page-enter">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div><h1 className="font-display text-[28px] text-[#191C18]">Admin Dashboard</h1><p className="text-[14px] text-[#757870] mt-1">Platform overview · Real-time college analytics</p></div>
        <Button variant="primary" size="sm" onClick={()=>onNavigate("admin-assessments")}>+ New Assessment</Button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {label:"Total Students",value:stats.totalStudents.toString(),icon:<Users size={18}/>,color:"#55624D"},
          {label:"Active Assessments",value:stats.activeTests.toString(),icon:<FileText size={18}/>,color:"#795B58"},
          {label:"Attempts",value:stats.attempts.toString(),icon:<CheckCircle2 size={18}/>,color:"#55624D"},
          {label:"Average Score",value:`${stats.avgScore}%`,icon:<TrendingUp size={18}/>,color:"#55624D"},
          {label:"Completion Rate",value:`${stats.completionRate}%`,icon:<CheckCircle2 size={18}/>,color:"#55624D"},
          {label:"Active Interviews",value:stats.activeInterviews.toString(),icon:<Clock size={18}/>,color:"#795B58"},
          {label:"Coding Submissions",value:stats.codingSubmissions.toString(),icon:<FileText size={18}/>,color:"#55624D"},
          {label:"Proctoring Alerts",value:stats.proctoringAlerts.toString(),icon:<AlertTriangle size={18}/>,color:"#795B58"},
        ].map(s=>(
          <Card key={s.label} className="p-4 flex items-center gap-3.5 min-w-0 overflow-hidden shadow-xs hover:border-[#C5C8BE] transition-all">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:s.color==="#55624D"?"#EEF3E8":"#FDF2F0",color:s.color}}>{s.icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-[22px] font-bold text-[#191C18] leading-tight">{s.value}</p>
              <p className="text-[12px] font-medium text-[#757870] truncate mt-0.5" title={s.label}>{s.label}</p>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <SectionHeader title="Student Growth" subtitle="Monthly active students"/>
          <div className="h-48 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adminGrowth} margin={{top:4,right:8,left:-20,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F2F4ED"/>
                <XAxis dataKey="month" tick={{fontSize:11,fill:"#92968E"}}/>
                <YAxis tick={{fontSize:11,fill:"#92968E"}} domain={[0, 10]}/>
                <Tooltip contentStyle={{background:"white",border:"1px solid #E1E3DC",borderRadius:8,fontSize:12}}/>
                <Bar dataKey="students" fill="#55624D" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5">
          <SectionHeader title="Quick Actions"/>
          <div className="flex flex-col gap-2 mt-4">
            {[
              {label:"Manage Students",page:"admin-students",icon:<Users size={14}/>},
              {label:"Build Assessment",page:"admin-assessments",icon:<FileText size={14}/>},
              {label:"Question Bank",page:"admin-questions",icon:<CheckCircle2 size={14}/>},
              {label:"Proctoring Dashboard",page:"admin-proctoring",icon:<Shield size={14}/>},
              {label:"Reports & Analytics",page:"admin-reports",icon:<TrendingUp size={14}/>},
            ].map(a=>(
              <button key={a.label} onClick={()=>onNavigate(a.page)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-[9px] text-[13px] font-medium text-[#444841] hover:bg-[#F2F4ED] transition-colors text-left w-full">
                <span className="text-[#757870]">{a.icon}</span>{a.label}
              </button>
            ))}
          </div>
        </Card>
      </div>
      <Card className="p-5">
        <SectionHeader title="Recent Students" action="View All" onAction={()=>onNavigate("admin-students")}/>
        {adminStudents.length === 0 ? (
          <div className="py-8 text-center text-[#757870]">
            <p className="text-[14px] font-medium text-[#191C18]">No enrolled student records yet</p>
            <p className="text-[12px] mt-1 text-[#92968E]">When students register and take tests on DOAP, their progress and proctoring metrics will be listed here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto mt-4">
            <table className="data-table">
              <thead><tr><th>Student</th><th>Program</th><th>Readiness</th><th>Assessments</th><th>Status</th></tr></thead>
              <tbody>
                {adminStudents.slice(0,6).map(s=>(
                  <tr key={s.id} className="cursor-pointer" onClick={()=>onNavigate("admin-students")}>
                    <td><div className="flex items-center gap-2"><Avatar initials={s.avatar} size="sm"/><div><p className="font-medium text-[#191C18]">{s.name}</p><p className="text-[11.5px] text-[#92968E]">{s.id}</p></div></div></td>
                    <td className="text-[#757870]">{s.program}</td>
                    <td><div className="flex items-center gap-2"><Progress value={s.readiness} thin color={s.readiness>=80?"#55624D":"#795B58"} className="w-16"/><span className={`text-[12.5px] font-semibold ${s.readiness>=80?"text-[#55624D]":"text-[#795B58]"}`}>{s.readiness}%</span></div></td>
                    <td className="text-[#757870]">{s.assessments}</td>
                    <td><Badge variant={s.status==="active"?"success":"neutral"}>{s.status}</Badge></td>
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
