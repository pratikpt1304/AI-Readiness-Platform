import React from "react";

// ─── Button ────────────────────────────────────────────────────────────────
type BtnVariant = "primary"|"secondary"|"ghost"|"destructive"|"accent";
type BtnSize    = "sm"|"md"|"lg"|"icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant; size?: BtnSize; loading?: boolean; children: React.ReactNode;
}
export function Button({ variant="primary", size="md", loading, children, className="", ...props }: ButtonProps) {
  const base = "premium-button inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed";
  const variants: Record<BtnVariant,string> = {
    primary:     "bg-[#55624D] text-white hover:bg-[#3E4A37] shadow-sm",
    secondary:   "bg-white/65 text-[#444841] hover:bg-white/85 border border-white/70",
    ghost:       "text-[#757870] hover:bg-white/55 hover:text-[#191C18]",
    destructive: "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200",
    accent:      "bg-[#795B58] text-white hover:bg-[#755754] shadow-sm",
  };
  const sizes: Record<BtnSize,string> = {
    sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm", lg: "px-6 py-2.5 text-sm", icon: "p-2",
  };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} disabled={loading||props.disabled} {...props}>
      {loading && <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="60" strokeDashoffset="20"/></svg>}
      {children}
    </button>
  );
}

// ─── Badge ─────────────────────────────────────────────────────────────────
type BadgeVariant = "default"|"success"|"warning"|"error"|"info"|"neutral"|"primary";
interface BadgeProps { variant?: BadgeVariant; children: React.ReactNode; className?: string; }
export function Badge({ variant="default", children, className="" }: BadgeProps) {
  const v: Record<BadgeVariant,string> = {
    default:"bg-[#F2F4ED] text-[#444841]", success:"bg-[#D9E7CD] text-[#3E4A37]",
    warning:"bg-[#FED7D2] text-[#755754]", error:"bg-red-50 text-red-700",
    info:"bg-blue-50 text-blue-700",        neutral:"bg-[#F2F4ED] text-[#757870]",
    primary:"bg-[#EEF3E8] text-[#55624D] border-[#D9E7CD]",
  };
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-white/45 shadow-[inset_0_1px_0_rgba(255,255,255,.35)] ${v[variant]} ${className}`}>{children}</span>;
}

// ─── Card ──────────────────────────────────────────────────────────────────
interface CardProps { children: React.ReactNode; className?: string; glass?: boolean; elevated?: boolean; onClick?: React.MouseEventHandler<HTMLDivElement>; style?: React.CSSProperties; }
export function Card({ children, className="", glass, elevated, onClick, style }: CardProps) {
  const surface = glass ? "glass" : "premium-surface";
  const shadow  = elevated ? "shadow-premium" : "";
  return <div className={`rounded-[24px] border border-white/65 ${surface} ${shadow} ${onClick?"cursor-pointer":""} ${className}`} onClick={onClick} style={style}>{children}</div>;
}

// ─── Input ─────────────────────────────────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string; icon?: React.ReactNode; }
export function Input({ label, error, icon, className="", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">{label}</label>}
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92968E]">{icon}</div>}
        <input className={`premium-input w-full px-4 py-2.5 ${icon?"pl-9":""} bg-white/65 border ${error?"border-red-400":"border-white/70"} rounded-[16px] text-[13.5px] text-[#191C18] placeholder-[#92968E] outline-none focus:border-[#55624D]/50 focus:ring-4 focus:ring-[#55624D]/10 transition-all ${className}`} {...props}/>
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; }
export function Textarea({ label, className="", ...props }: TextareaProps) {
  return <div className="flex flex-col gap-1.5">
    {label && <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">{label}</label>}
    <textarea className={`premium-input w-full px-4 py-3 bg-white/65 border border-white/70 rounded-[16px] text-[13.5px] text-[#191C18] placeholder-[#92968E] outline-none focus:border-[#55624D]/50 focus:ring-4 focus:ring-[#55624D]/10 transition-all resize-y ${className}`} {...props}/>
  </div>;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label?: string; children: React.ReactNode; }
export function Select({ label, children, className="", ...props }: SelectProps) {
  return <label className="flex flex-col gap-1.5">
    {label && <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">{label}</span>}
    <select className={`premium-input w-full px-4 py-2.5 bg-white/65 border border-white/70 rounded-[16px] text-[13.5px] text-[#191C18] outline-none focus:border-[#55624D]/50 focus:ring-4 focus:ring-[#55624D]/10 transition-all ${className}`} {...props}>{children}</select>
  </label>;
}

export function PageTitle({ title, subtitle, action }: { title:string; subtitle?:string; action?:React.ReactNode }) {
  return <div className="flex items-start justify-between gap-4 flex-wrap">
    <div><div className="font-display text-[28px] text-[#191C18] leading-tight">{title}</div>{subtitle && <p className="text-[13.5px] text-[#757870] mt-1">{subtitle}</p>}</div>
    {action}
  </div>;
}

// ─── Progress ──────────────────────────────────────────────────────────────
interface ProgressProps { value: number; max?: number; color?: string; thin?: boolean; className?: string; }
export function Progress({ value, max=100, color="#55624D", thin, className="" }: ProgressProps) {
  return (
    <div className={`rounded-full bg-[#F2F4ED] overflow-hidden ${thin?"h-[3px]":"h-[5px]"} ${className||"w-full"}`}>
      <div className="h-full rounded-full transition-all duration-700" style={{ width:`${Math.min(100,Math.round((value/max)*100))}%`, background:color }}/>
    </div>
  );
}

// ─── Avatar ────────────────────────────────────────────────────────────────
interface AvatarProps { initials: string; size?: "sm"|"md"|"lg"|"xl"; }
export function Avatar({ initials, size="md" }: AvatarProps) {
  const sizes = { sm:"w-7 h-7 text-[10px]", md:"w-9 h-9 text-sm", lg:"w-12 h-12 text-base", xl:"w-16 h-16 text-xl" };
  return <div className={`${sizes[size]} rounded-full bg-gradient-to-br from-[#55624D] to-[#74816A] text-white font-semibold flex items-center justify-center flex-shrink-0`}>{initials}</div>;
}

// ─── Stat ──────────────────────────────────────────────────────────────────
interface StatProps { label: string; value: string|number; sub?: string; trend?: number; color?: string; }
export function Stat({ label, value, sub, trend, color }: StatProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-[10.5px] font-semibold uppercase tracking-widest text-[#92968E]">{label}</p>
      <p className="text-2xl font-bold text-[#191C18]" style={color?{color}:{}}>{value}</p>
      {sub && <p className="text-[11.5px] text-[#757870]">{sub}</p>}
      {trend!==undefined && <p className={`text-[11px] font-medium ${trend>=0?"text-[#55624D]":"text-red-600"}`}>{trend>=0?"↑":"↓"} {Math.abs(trend)}% this month</p>}
    </div>
  );
}

// ─── Toggle ────────────────────────────────────────────────────────────────
interface ToggleProps { checked: boolean; onChange: (v:boolean)=>void; label?: string; }
export function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <div className={`relative w-9 h-5 rounded-full transition-all duration-200 ${checked?"bg-[#55624D]":"bg-[#C5C8BE]"}`} onClick={()=>onChange(!checked)}>
        <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-200 ${checked?"translate-x-4":"translate-x-0"}`}/>
      </div>
      {label && <span className="text-[13.5px] text-[#444841] font-medium">{label}</span>}
    </label>
  );
}

// ─── Tooltip ───────────────────────────────────────────────────────────────
export function Tooltip({ children, tip }: { children: React.ReactNode; tip: string }) {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 bg-[#191C18] text-white text-[11px] rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">{tip}</div>
    </div>
  );
}

// ─── ScoreRing ─────────────────────────────────────────────────────────────
export function ScoreRing({ score, size=120, label }: { score:number; size?:number; label?:string }) {
  const r=(size-12)/2, circ=2*Math.PI*r, offset=circ-(score/100)*circ;
  const color=score>=80?"#55624D":score>=60?"#795B58":"#8A625F";
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{width:size,height:size}}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#F2F4ED" strokeWidth="8"/>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={offset} transform={`rotate(-90 ${size/2} ${size/2})`}
            style={{transition:"stroke-dashoffset 1s cubic-bezier(.4,0,.2,1)"}}/>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-bold text-[#191C18]" style={{fontSize:size*.22}}>{score}</span>
          <span className="text-[#92968E]" style={{fontSize:size*.1}}>/ 100</span>
        </div>
      </div>
      {label && <p className="text-[12px] font-medium text-[#757870] text-center">{label}</p>}
    </div>
  );
}

// ─── SectionHeader ─────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle, action, onAction }: { title:string; subtitle?:string; action?:string; onAction?:()=>void }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="text-[15px] font-semibold text-[#191C18]">{title}</h2>
        {subtitle && <p className="text-[12.5px] text-[#757870] mt-0.5">{subtitle}</p>}
      </div>
      {action && <button onClick={onAction} className="text-[12.5px] font-medium text-[#55624D] hover:underline flex-shrink-0">{action}</button>}
    </div>
  );
}

// ─── EmptyState ────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, message, action, onAction }: { icon:React.ReactNode; title:string; message:string; action?:string; onAction?:()=>void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-[#F2F4ED] flex items-center justify-center text-[#757870]">{icon}</div>
      <div>
        <p className="font-semibold text-[#191C18] mb-1">{title}</p>
        <p className="text-[13px] text-[#757870] max-w-xs">{message}</p>
      </div>
      {action && <button onClick={onAction} className="text-[13px] font-medium text-[#55624D] hover:underline">{action}</button>}
    </div>
  );
}
