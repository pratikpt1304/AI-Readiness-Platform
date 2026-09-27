import React, { useState, useEffect, useRef } from "react";
import LoginScreen from "./screens/auth/LoginScreen";
import Dashboard from "./screens/student/Dashboard";
import PracticeLab from "./screens/student/PracticeLab";
import {
  Learning, Readiness, Performance, Challenges,
  ResumeStudio, CompanyArena, Profile, Achievements,
  Certificates, Notifications, Settings,
} from "./screens/student/OtherScreens";
import AssessmentFlow from "./screens/student/AssessmentFlow";
import InterviewSystem from "./screens/student/InterviewSystem";
import CodingHub from "./screens/student/CodingHub";
import AdminDashboard from "./screens/admin/AdminDashboard";
import {
  AdminStudents, AdminAssessments, AdminQuestions, AdminProctoring,
  AdminReports, AdminSettings,
} from "./screens/admin/AdminScreens";
import { AdminCoding, AdminInterviews, PdfAssessment, ProctoringMonitor } from "./screens/admin/AdminWorkflows";
import Sidebar from "./components/navigation/Sidebar";
import TopNav from "./components/navigation/TopNav";
import { Avatar } from "./components/ui";
import { getUnreadNotificationCount } from "./data/userNotifications";
import { Search, X, Command, Menu, Moon, Sun, Bell, Home, FlaskConical, Zap, Target, LogOut, Shield } from "lucide-react";

import { auth, signOut } from "./firebase";
import { UserProvider, useUser } from "./context/UserContext";

// ── Global Search (⌘K) ───────────────────────────────────────────────────────
const SEARCH_ITEMS = [
  {label:"Dashboard",page:"dashboard",cat:"Navigation"},{label:"Practice Lab",page:"practice",cat:"Navigation"},
  {label:"Readiness Center",page:"readiness",cat:"Navigation"},{label:"Performance",page:"performance",cat:"Navigation"},
  {label:"AI Interview",page:"ai-interview",cat:"Navigation"},{label:"Resume Studio",page:"resume",cat:"Navigation"},
  {label:"Company Arena",page:"company",cat:"Navigation"},{label:"Challenges",page:"challenges",cat:"Navigation"},
  {label:"Certificates",page:"certificates",cat:"Navigation"},{label:"Achievements",page:"achievements",cat:"Navigation"},
  {label:"Notifications",page:"notifications",cat:"Navigation"},{label:"Settings",page:"settings",cat:"Navigation"},
  {label:"Profile",page:"profile",cat:"Navigation"},
  {label:"Admin Dashboard",page:"admin-dashboard",cat:"Admin"},{label:"Admin Students",page:"admin-students",cat:"Admin"},
  {label:"Admin Assessments",page:"admin-assessments",cat:"Admin"},{label:"Admin Questions",page:"admin-questions",cat:"Admin"},
  {label:"Log Out",page:"login",cat:"Account"},
];

function GlobalSearch({ onNavigate, onClose }: { onNavigate:(p:string)=>void; onClose:()=>void }) {
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(()=>{ ref.current?.focus(); },[]);
  const filtered = q.trim()===""?SEARCH_ITEMS:SEARCH_ITEMS.filter(i=>i.label.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-[#191C18]/20 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-lg glass rounded-[16px] shadow-float overflow-hidden" onClick={e=>e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E1E3DC]">
          <Search size={16} className="text-[#92968E] flex-shrink-0"/>
          <input ref={ref} value={q} onChange={e=>setQ(e.target.value)} placeholder="Search pages, features…" className="flex-1 bg-transparent outline-none text-[14px] text-[#191C18] placeholder:text-[#92968E]"/>
          <button onClick={onClose} className="text-[#92968E] hover:text-[#757870]"><X size={15}/></button>
        </div>
        <div className="py-2 max-h-80 overflow-y-auto">
          {filtered.length===0 && <p className="text-center text-[13px] text-[#92968E] py-6">No results.</p>}
          {filtered.map(item=>(
            <button key={item.page} onClick={()=>{onNavigate(item.page);onClose();}}
              className="flex items-center gap-3 w-full px-4 py-2.5 hover:bg-[#F2F4ED] transition-colors text-left">
              <div className="flex-1"><p className="text-[13.5px] font-medium text-[#191C18]">{item.label}</p></div>
              <span className="text-[11px] text-[#92968E] bg-[#F2F4ED] px-2 py-0.5 rounded-[5px]">{item.cat}</span>
            </button>
          ))}
        </div>
        <div className="border-t border-[#E1E3DC] px-4 py-2 flex items-center gap-2 text-[11px] text-[#92968E]">
          <kbd className="bg-[#F2F4ED] border border-[#E1E3DC] rounded px-1.5 py-0.5 font-mono">↵</kbd> to select
          <kbd className="bg-[#F2F4ED] border border-[#E1E3DC] rounded px-1.5 py-0.5 font-mono ml-2">Esc</kbd> to close
        </div>
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
function AppInner() {
  const { user, profile, loading, updateUserProfile } = useUser();
  const [role, setRole]             = useState<"student"|"admin">("student");
  const [page, setPage]             = useState("dashboard");
  const [navStyle, setNavStyle]     = useState<"sidebar"|"topnav">("sidebar");
  const [collapsed, setCollapsed]   = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dark, setDark] = useState(()=>localStorage.getItem("doap-theme")==="dark");

  const currentRole = role;
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const update = () => setUnread(getUnreadNotificationCount(user?.uid, profile.fullName, profile.college));
    update();
    window.addEventListener("doap_notifications_updated", update);
    return () => window.removeEventListener("doap_notifications_updated", update);
  }, [user?.uid, profile.fullName, profile.college]);

  useEffect(()=>{
    function handler(e: KeyboardEvent) {
      if ((e.metaKey||e.ctrlKey) && e.key==="k") { e.preventDefault(); setSearchOpen(o=>!o); }
      if (e.key==="Escape") setSearchOpen(false);
    }
    window.addEventListener("keydown", handler);
    return ()=>window.removeEventListener("keydown", handler);
  },[]);

  useEffect(()=>{
    if (dark) {
      document.documentElement.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
    }
    localStorage.setItem("doap-theme", dark ? "dark" : "light");
    window.dispatchEvent(new Event("doap_theme_changed"));
  }, [dark]);

  useEffect(() => {
    const handleThemeChange = () => {
      const isDark = localStorage.getItem("doap-theme") === "dark" || document.documentElement.classList.contains("dark");
      setDark(isDark);
    };
    window.addEventListener("doap_theme_changed", handleThemeChange);
    return () => window.removeEventListener("doap_theme_changed", handleThemeChange);
  }, []);

  const adminEmails = ["thoratpratik2323@gmail.com", "parthsatpute246@gmail.com", "admin@doap.edu", "admin@sanjivani.edu"];
  const userEmail = (user?.email || profile.email || "").toLowerCase();
  const isAdminUser = profile.role === "admin" || adminEmails.includes(userEmail);

  useEffect(() => {
    const currentEmail = (user?.email || profile.email || "").toLowerCase();
    const hasAdminAccess = profile.role === "admin" || adminEmails.includes(currentEmail);

    if (hasAdminAccess) {
      localStorage.setItem("doap_admin_mode", "true");
      const savedView = localStorage.getItem("doap_active_view") as ("student" | "admin" | null);
      const activeRole = savedView || "admin";
      setRole(activeRole);
      if (activeRole === "admin" && page === "dashboard") {
        setPage("admin-dashboard");
      }
    } else if (profile.role) {
      setRole(profile.role);
    }
  }, [profile.role, profile.email, user?.email]);

  function handleLogin(r: "student"|"admin") {
    setRole(r);
    localStorage.setItem("doap_active_view", r);
    setPage(r==="admin"?"admin-dashboard":"dashboard");
  }

  function handleSwitchRole(r: "student"|"admin") {
    setRole(r);
    localStorage.setItem("doap_active_view", r);
    setPage(r === "admin" ? "admin-dashboard" : "dashboard");
  }

  function handleNavigate(p: string) {
    setMobileMenuOpen(false);
    if (p==="login") {
      signOut(auth).catch(() => {});
      setPage("dashboard");
      return;
    }
    setPage(p);
    window.scrollTo({top:0,behavior:"smooth"});
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAF3] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 flex items-center justify-center animate-pulse">
            <img src="/logo.png" alt="DOAP" className="h-9 w-auto object-contain" />
          </div>
          <p className="text-[13px] text-[#757870] font-medium">Loading DOAP…</p>
        </div>
      </div>
    );
  }

  if (!user) return <LoginScreen onLogin={handleLogin}/>;

  function renderContent() {
    switch(page) {
      case "dashboard":         return <Dashboard      onNavigate={handleNavigate}/>;
      case "practice":          return <PracticeLab    onNavigate={handleNavigate}/>;
      case "learning":          return <Learning       onNavigate={handleNavigate}/>;
      case "readiness":         return <Readiness      onNavigate={handleNavigate}/>;
      case "performance":       return <Performance    onNavigate={handleNavigate}/>;
      case "challenges":        return <Challenges     onNavigate={handleNavigate}/>;
      case "ai-interview":
      case "interview":         return <InterviewSystem/>;
      case "resume":            return <ResumeStudio   onNavigate={handleNavigate}/>;
      case "company":           return <CompanyArena   onNavigate={handleNavigate}/>;
      case "assessments":       return <AssessmentFlow/>;
      case "coding":            return <CodingHub/>;
      case "profile":           return <Profile        onNavigate={handleNavigate}/>;
      case "achievements":      return <Achievements/>;
      case "certificates":      return <Certificates/>;
      case "history":           return <InterviewSystem initialHistory/>;
      case "notifications":     return <Notifications/>;
      case "settings":          return (
        <Settings
          navStyle={navStyle}
          onNavStyleChange={setNavStyle}
          sidebarCollapsed={collapsed}
          onSidebarCollapseChange={setCollapsed}
        />
      );
      case "admin-dashboard":   return <AdminDashboard  onNavigate={handleNavigate}/>;
      case "admin-students":    return <AdminStudents   onNavigate={handleNavigate}/>;
      case "admin-assessments": return <AdminAssessments onNavigate={handleNavigate}/>;
      case "admin-questions":   return <AdminQuestions/>;
      case "admin-pdf":         return <PdfAssessment/>;
      case "admin-proctoring":  return <ProctoringMonitor/>;
      case "admin-interviews":  return <AdminInterviews/>;
      case "admin-coding":      return <AdminCoding/>;
      case "admin-analytics":   return <AdminReports/>;
      case "admin-reports":     return <AdminReports/>;
      case "admin-settings":    return <AdminSettings/>;
      default:                  return <Dashboard onNavigate={handleNavigate}/>;
    }
  }

  if (navStyle==="topnav") {
    return (
      <div className={`min-h-screen flex flex-col transition-colors duration-200 ${dark ? "bg-[#121411] text-[#F4F2ED]" : "bg-[#F8FAF3] text-[#191C18]"}`}>
        {searchOpen && <GlobalSearch onNavigate={handleNavigate} onClose={()=>setSearchOpen(false)}/>}
        <TopNav currentPage={page} onNavigate={handleNavigate} onSearch={()=>setSearchOpen(true)} dark={dark} onToggleDark={()=>setDark(v=>!v)}/>
        <main className="flex-1 px-3.5 py-4 sm:px-6 sm:py-6 max-w-[1200px] w-full mx-auto pb-20 md:pb-6">
          {renderContent()}
        </main>
        {/* Mobile bottom navigation bar */}
        {currentRole === "student" && (
          <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E1E3DC] h-14 flex items-center justify-around px-2 shadow-lg">
            {[
              { id: "dashboard", label: "Home", icon: Home },
              { id: "practice", label: "Practice", icon: FlaskConical },
              { id: "challenges", label: "Challenges", icon: Zap },
              { id: "readiness", label: "Readiness", icon: Target },
              { id: "settings", label: "Settings", icon: Menu },
            ].map(tab => {
              const active = page === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleNavigate(tab.id)}
                  className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
                    active ? "text-[#55624D] font-semibold" : "text-[#757870] hover:text-[#191C18]"
                  }`}
                >
                  <Icon size={18} className={active ? "stroke-[2.2]" : "stroke-[1.8]"} />
                  <span className="text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
                  {active && <span className="w-1 h-1 bg-[#55624D] rounded-full mt-0.5" />}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex relative overflow-x-hidden transition-colors duration-200 ${dark ? "bg-[#121411] text-[#F4F2ED]" : "bg-[#F8FAF3] text-[#191C18]"}`}>
      {searchOpen && <GlobalSearch onNavigate={handleNavigate} onClose={()=>setSearchOpen(false)}/>}

      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden transition-opacity"
          onClick={()=>setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        currentPage={page}
        onNavigate={handleNavigate}
        collapsed={collapsed}
        onToggleCollapse={()=>setCollapsed(c=>!c)}
        role={currentRole}
        onSwitchRole={handleSwitchRole}
        notifCount={unread}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={()=>setMobileMenuOpen(false)}
        dark={dark}
        onToggleDark={()=>setDark(v=>!v)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <header className={`premium-topbar h-[60px] border-b flex items-center justify-between px-3 sm:px-6 backdrop-blur-md sticky top-0 z-30 flex-shrink-0 transition-colors duration-200 ${
          dark ? "bg-[#161814]/95 border-[#2D302A]" : "bg-[#F8FAF3]/90 border-[#E1E3DC]"
        }`}>
          <div className="flex items-center gap-2.5">
            {/* Hamburger for mobile */}
            <button
              onClick={()=>setMobileMenuOpen(true)}
              className="md:hidden p-1.5 -ml-1 rounded-lg text-[#191C18] hover:bg-[#F2F4ED] transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu size={20}/>
            </button>

            {/* Mobile Brand Mark */}
            <div className="flex md:hidden items-center">
              <img src="/logo.png" alt="DOAP" className="h-6 w-auto max-w-[100px] object-contain" />
            </div>

            {/* Search button on tablet & desktop */}
            <button
              onClick={()=>setSearchOpen(true)}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 border rounded-[8px] text-[13px] transition-all ${
                dark 
                  ? "bg-[#1E211B] border-[#2D302A] text-[#A6A9A0] hover:border-[#444841]" 
                  : "bg-white border-[#E1E3DC] text-[#92968E] hover:border-[#C5C8BE]"
              }`} 
              style={{minWidth:180}}
            >
              <Search size={13}/>
              <span>Search…</span>
              <kbd className={`ml-auto flex items-center gap-0.5 rounded px-1 py-0.5 text-[10px] font-mono ${
                dark ? "bg-[#282B24] text-[#A6A9A0]" : "bg-[#F2F4ED] text-[#92968E]"
              }`}><Command size={9}/>K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Admin Switcher Button for Admins */}
            {isAdminUser && (
              <button
                onClick={() => handleSwitchRole(role === "admin" ? "student" : "admin")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer shadow-xs ${
                  role === "admin"
                    ? "bg-[#795B58] text-white hover:bg-[#5E4441]"
                    : "bg-[#55624D] text-white hover:bg-[#3E4A37]"
                }`}
                title={role === "admin" ? "Switch to Student View" : "Open Admin Console"}
              >
                <Shield size={13} />
                <span className="hidden sm:inline">
                  {role === "admin" ? "Switch to Student View" : "Open Admin Console"}
                </span>
                <span className="sm:hidden">
                  {role === "admin" ? "Student" : "Admin"}
                </span>
              </button>
            )}

            {/* Dark mode toggle */}
            <button 
              onClick={()=>setDark(v=>!v)} 
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                dark ? "text-[#EFA698] hover:bg-[#252822]" : "text-[#757870] hover:bg-[#F2F4ED]"
              }`} 
              aria-label="Toggle dark mode"
              title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {dark ? <Sun size={16}/> : <Moon size={16}/>}
            </button>

            {/* User Profile */}
            <button
              onClick={()=>handleNavigate("profile")}
              className={`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                dark 
                  ? "bg-[#1E211B] border-[#2D302A] hover:bg-[#252822] text-[#F4F2ED]" 
                  : "bg-white border-[#E1E3DC] hover:bg-[#F2F4ED] text-[#191C18]"
              }`}
              title="View Profile"
              aria-label="Profile"
            >
              <Avatar initials={currentRole === "admin" ? "AD" : (profile.avatar || "PT")} size="sm" />
              <div className="hidden sm:flex flex-col text-left leading-tight min-w-0">
                <span className={`text-[12px] font-semibold truncate max-w-[140px] md:max-w-[170px] ${
                  dark ? "text-[#F4F2ED]" : "text-[#191C18]"
                }`}>
                  {currentRole === "admin" ? "Platform Admin" : (profile.fullName || profile.name || "Pratik Balasaheb Thorat")}
                </span>
                <span className={`text-[10px] truncate max-w-[140px] md:max-w-[170px] ${
                  dark ? "text-[#92968E]" : "text-[#757870]"
                }`}>
                  {currentRole === "admin" ? "Management Console" : (profile.college || "Sanjvani University")}
                </span>
              </div>
            </button>

            {/* Log Out */}
            <button 
              onClick={()=>handleNavigate("login")} 
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                dark ? "text-[#A6A9A0] hover:text-red-400 hover:bg-red-950/40" : "text-[#757870] hover:text-red-600 hover:bg-red-50"
              }`} 
              title="Log Out" 
              aria-label="Log Out"
            >
              <LogOut size={15}/>
            </button>
          </div>
        </header>

        <main className="flex-1 px-3.5 py-4 sm:px-6 sm:py-6 overflow-y-auto pb-20 md:pb-6">
          {renderContent()}
        </main>

        {/* Mobile bottom navigation bar for student */}
        {currentRole === "student" && (
          <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-30 backdrop-blur-md border-t h-14 flex items-center justify-around px-2 shadow-lg transition-colors ${
            dark ? "bg-[#161814]/95 border-[#2D302A]" : "bg-white/95 border-[#E1E3DC]"
          }`}>
            {[
              { id: "dashboard", label: "Home", icon: Home },
              { id: "practice", label: "Practice", icon: FlaskConical },
              { id: "challenges", label: "Challenges", icon: Zap },
              { id: "readiness", label: "Readiness", icon: Target },
              { id: "menu", label: "Menu", icon: Menu },
            ].map(tab => {
              const active = tab.id === "menu" ? mobileMenuOpen : page === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === "menu") {
                      setMobileMenuOpen(o => !o);
                    } else {
                      handleNavigate(tab.id);
                    }
                  }}
                  className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
                    active ? "text-[#55624D] font-semibold" : "text-[#757870] hover:text-[#191C18]"
                  }`}
                >
                  <Icon size={18} className={active ? "stroke-[2.2]" : "stroke-[1.8]"} />
                  <span className="text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
                  {active && <span className="w-1 h-1 bg-[#55624D] rounded-full mt-0.5" />}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppInner />
    </UserProvider>
  );
}
