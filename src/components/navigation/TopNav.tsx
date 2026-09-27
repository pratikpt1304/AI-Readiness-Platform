import React, { useState, useEffect } from "react";
import { Bell, Search, ChevronDown, Moon, Sun } from "lucide-react";
import { Avatar } from "../ui";
import { student } from "../../data/mockData";
import { useUser } from "../../context/UserContext";
import { getUnreadNotificationCount } from "../../data/userNotifications";
import { Home, BookOpen, FlaskConical, Zap, Mic, Code2, History, User } from "lucide-react";

const NAV = [
  { id:"dashboard",    label:"Home",         icon: Home        },
  { id:"assessments",  label:"Assessments",  icon: BookOpen    },
  { id:"challenges",   label:"Daily",        icon: Zap         },
  { id:"practice",     label:"Practice",     icon: FlaskConical},
  { id:"interview",    label:"Interview",    icon: Mic         },
  { id:"coding",       label:"Coding",       icon: Code2       },
  { id:"history",      label:"History",      icon: History     },
];

export default function TopNav({ currentPage, onNavigate, onSearch, dark=false, onToggleDark }: { currentPage:string; onNavigate:(p:string)=>void; onSearch?:()=>void; dark?:boolean; onToggleDark?:()=>void }) {
  const { profile, user } = useUser();
  const [profileOpen, setProfileOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const update = () => setUnread(getUnreadNotificationCount(user?.uid, profile.fullName, profile.college));
    update();
    window.addEventListener("doap_notifications_updated", update);
    return () => window.removeEventListener("doap_notifications_updated", update);
  }, [user?.uid, profile.fullName, profile.college]);

  return (
    <nav className="premium-topbar h-[60px] bg-[#F8FAF3]/90 backdrop-blur-md border-b border-[#E1E3DC] flex items-center px-4 gap-1 sticky top-0 z-40 flex-shrink-0">
      <div className="flex items-center gap-2.5 mr-3 flex-shrink-0">
        <div className="w-7 h-7 rounded-[7px] bg-black flex items-center justify-center overflow-hidden">
          <img src="/logo.png" alt="DOAP" className="w-full h-full object-contain" />
        </div>
        <span className="font-display text-[17px] text-[#191C18] hidden sm:block">DOAP</span>
      </div>

      <div className="flex items-center gap-0.5 flex-1 overflow-hidden">
        {NAV.slice(0,8).map(({id,label,icon:Icon})=>{
          const active=currentPage===id;
          return (
            <button key={id} onClick={()=>onNavigate(id)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-[12.5px] font-medium transition-all whitespace-nowrap ${active?"bg-[rgba(85,98,77,.10)] text-[#55624D]":"text-[#757870] hover:bg-[#F2F4ED] hover:text-[#191C18]"}`}>
              <Icon size={13}/>
              <span className="hidden md:block">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1 ml-auto flex-shrink-0">
        <button onClick={onSearch} className="p-2 rounded-lg text-[#757870] hover:bg-[#F2F4ED] transition-all"><Search size={15}/></button>
        <button onClick={onToggleDark} className="p-2 rounded-lg text-[#757870] hover:bg-[#F2F4ED] transition-all" aria-label="Toggle dark mode">{dark?<Sun size={15}/>:<Moon size={15}/>}</button>
        <div className="relative">
          <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#F2F4ED] transition-all" onClick={()=>setProfileOpen(o=>!o)}>
            <Avatar initials={profile.avatar || student.avatar} size="sm"/>
            <ChevronDown size={11} className="text-[#92968E] hidden sm:block"/>
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 glass rounded-[12px] shadow-float z-50 py-1.5 overflow-hidden">
              <div className="px-4 py-3 border-b border-[#E1E3DC]">
                <p className="text-[13px] font-semibold text-[#191C18]">{profile.name || student.name}</p>
                <p className="text-[11.5px] text-[#92968E]">{profile.email || student.email}</p>
              </div>
              {[{label:"Profile",page:"profile"},{label:"Settings",page:"settings"},{label:"Notifications",page:"notifications"}].map(i=>(
                <button key={i.page} onClick={()=>{onNavigate(i.page);setProfileOpen(false);}} className="w-full text-left px-4 py-2.5 text-[13px] text-[#444841] hover:bg-[#F2F4ED] transition-colors">{i.label}</button>
              ))}
              <div className="border-t border-[#E1E3DC] mt-1 pt-1">
                <button onClick={()=>{onNavigate("login");setProfileOpen(false);}} className="w-full text-left px-4 py-2.5 text-[13px] text-red-600 hover:bg-red-50 transition-colors">Sign Out</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
