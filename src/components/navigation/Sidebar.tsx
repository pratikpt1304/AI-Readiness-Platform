import React from "react";
import { Avatar, Tooltip } from "../ui";
import { student } from "../../data/mockData";
import { useUser } from "../../context/UserContext";
import {
  Home, BookOpen, FlaskConical, Target, BarChart2, Zap, Mic,
  FileText, Building2, Award, BadgeCheck, History, Bell, Settings,
  ChevronLeft, ChevronRight, User, Shield, Code2, Upload, LayoutDashboard,
  X, ArrowLeftRight
} from "lucide-react";

interface SidebarProps {
  currentPage: string; onNavigate: (page: string) => void;
  collapsed: boolean; onToggleCollapse: () => void;
  role?: "student"|"admin"; notifCount?: number;
  onSwitchRole?: (role: "student"|"admin") => void;
  mobileOpen?: boolean; onCloseMobile?: () => void;
  dark?: boolean; onToggleDark?: () => void;
}

const studentPrimary = [
  { id:"dashboard",   label:"Home",            icon: Home        },
  { id:"assessments", label:"Assessments",      icon: BookOpen    },
  { id:"challenges",  label:"Daily Challenge",  icon: Zap         },
  { id:"practice",    label:"Practice",          icon: FlaskConical},
  { id:"interview",   label:"Interview",         icon: Mic, badge: "Under Review" },
  { id:"coding",      label:"Coding",            icon: Code2       },
  { id:"history",     label:"History",           icon: History     },
];
const studentSecondary = [
  { id:"notifications",label:"Notifications",     icon: Bell       },
];
const adminPrimary = [
  { id:"admin-dashboard",   label:"Dashboard",     icon: LayoutDashboard},
  { id:"admin-assessments", label:"Assessments",   icon: FileText   },
  { id:"admin-questions",   label:"Question Bank", icon: FlaskConical},
  { id:"admin-pdf",         label:"PDF Upload",    icon: Upload     },
  { id:"admin-students",    label:"Students",      icon: User       },
  { id:"admin-proctoring",  label:"Proctoring",    icon: Shield     },
  { id:"admin-interviews",  label:"Interviews",    icon: Mic, badge: "Review" },
  { id:"admin-coding",      label:"Coding",         icon: Code2      },
  { id:"admin-analytics",   label:"Analytics",      icon: BarChart2  },
];

export default function Sidebar({ currentPage, onNavigate, collapsed, onToggleCollapse, role="student", notifCount=0, onSwitchRole, mobileOpen, onCloseMobile, dark=false, onToggleDark }: SidebarProps) {
  const { profile, user } = useUser();
  const adminEmails = ["thoratpratik2323@gmail.com", "parthsatpute246@gmail.com"];
  const isAdminUser = profile.role === "admin" || role === "admin" ||
    (profile.email && adminEmails.includes(profile.email.toLowerCase().trim())) ||
    (user?.email && adminEmails.includes(user.email.toLowerCase().trim())) ||
    localStorage.getItem("doap_admin_mode") === "true";

  const primary = role === "admin" ? adminPrimary : (
    isAdminUser 
      ? [...studentPrimary, { id: "admin-switch", label: "Admin Console", icon: Shield, badge: "Admin" }] 
      : studentPrimary
  );
  const secondary = role==="student" ? studentSecondary : [];

  function NavItem({ id, label, icon: Icon, badge }: { id:string; label:string; icon: React.ElementType; badge?: string }) {
    const active = currentPage===id;
    const btn = (
      <button 
        className={`sidebar-nav-item ${active?"active":""} ${collapsed?"justify-center":""}`} 
        onClick={() => {
          if (id === "admin-switch") {
            if (onSwitchRole) onSwitchRole("admin");
            else onNavigate("admin-dashboard");
          } else {
            onNavigate(id);
          }
          onCloseMobile?.();
        }}
      >
        <Icon size={16} className="flex-shrink-0"/>
        {!collapsed && <span className="truncate flex-1 text-left">{label}</span>}
        {!collapsed && badge && (
          <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold flex-shrink-0">
            {badge}
          </span>
        )}
        {!collapsed && id==="notifications" && notifCount>0 && (
          <span className="bg-[#795B58] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
            {notifCount>9?"9+":notifCount}
          </span>
        )}
      </button>
    );
    return collapsed ? <Tooltip tip={badge ? `${label} (${badge})` : label}>{btn}</Tooltip> : btn;
  }

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className={`flex items-center border-b border-[#E1E3DC] flex-shrink-0 ${collapsed?"px-2 py-3 justify-center":"px-4 py-3"}`} style={{height:60}}>
        {collapsed ? (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
            <img src="/logo-icon.png" alt="DOAP" className="w-6 h-6 object-contain" />
          </div>
        ) : (
          <div className="h-8 flex items-center">
            <img src="/logo.png" alt="DOAP" className="h-7 w-auto max-w-[130px] object-contain" />
          </div>
        )}
        {/* Mobile close button */}
        {mobileOpen && (
          <button onClick={onCloseMobile} className="ml-auto md:hidden p-1 rounded-lg hover:bg-[#F2F4ED]">
            <X size={16} className="text-[#757870]"/>
          </button>
        )}
      </div>

      {/* Prominent Admin Switcher Banner at top of sidebar */}
      {isAdminUser && !collapsed && (
        <div className="px-3 pt-3 pb-1 flex-shrink-0">
          <button
            onClick={() => onSwitchRole?.(role === "admin" ? "student" : "admin")}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-semibold bg-[#EEF3E8] text-[#55624D] hover:bg-[#D9E7CD] border border-[#D9E7CD] transition-all cursor-pointer shadow-2xs"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <Shield size={14} className="text-[#55624D] flex-shrink-0" />
              <span className="truncate">{role === "admin" ? "Admin Mode Active" : "Student View"}</span>
            </div>
            <span className="text-[10px] font-mono font-bold uppercase bg-white px-2 py-0.5 rounded text-[#55624D] border border-[#D9E7CD] shadow-2xs flex-shrink-0">
              Switch
            </span>
          </button>
        </div>
      )}

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-3 flex flex-col gap-0.5 px-2">
        {primary.map(item=><NavItem key={item.id} {...item}/>)}
        {secondary.length>0 && <div className="my-2 mx-1 border-t border-[#E1E3DC]"/>}
        {secondary.map(item=><NavItem key={item.id} {...item}/>)}
      </div>

      {/* Admin role switcher - also at bottom */}
      {onSwitchRole && isAdminUser && !collapsed && (
        <div className="px-3 pb-1">
          <button
            onClick={() => onSwitchRole(role === "admin" ? "student" : "admin")}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-[12px] font-medium text-[#757870] hover:bg-[#F2F4ED] hover:text-[#191C18] transition-all cursor-pointer"
          >
            <ArrowLeftRight size={13}/>
            Switch to {role === "admin" ? "Student" : "Admin"} View
          </button>
        </div>
      )}

      {/* Profile + Dark Mode + collapse */}
      <div className="border-t border-[#E1E3DC] p-2 flex flex-col gap-1 flex-shrink-0">
        <Tooltip tip={collapsed?"Expand":"Collapse"}>
          <button className={`sidebar-nav-item ${collapsed?"justify-center":""} hidden md:flex`} onClick={onToggleCollapse}>
            {collapsed ? <ChevronRight size={16}/> : <><ChevronLeft size={16}/><span>Collapse</span></>}
          </button>
        </Tooltip>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={`premium-navigation hidden md:flex flex-col h-screen border-r flex-shrink-0 overflow-hidden transition-all duration-200 sticky top-0 ${
        dark ? "bg-[#161814] border-[#2D302A]" : "bg-[#F8FAF3] border-[#E1E3DC]"
      }`} style={{width:collapsed?60:244}}>
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      <aside className={`premium-navigation md:hidden fixed inset-y-0 left-0 z-50 flex flex-col border-r w-[280px] transition-transform duration-300 ${
        mobileOpen?"translate-x-0":"-translate-x-full"
      } ${dark ? "bg-[#161814] border-[#2D302A]" : "bg-[#F8FAF3] border-[#E1E3DC]"}`}>
        {sidebarContent}
      </aside>
    </>
  );
}
