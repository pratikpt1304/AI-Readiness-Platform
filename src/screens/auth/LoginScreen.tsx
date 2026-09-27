import React, { useState } from "react";
import { Button, Input } from "../../components/ui";
import { Eye, EyeOff, Shield, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import {
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  doc,
  setDoc
} from "../../firebase";
import { useUser } from "../../context/UserContext";

function getFriendlyErrorMessage(err: any): string {
  const code = err?.code || "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Invalid email or password. Please try again.";
    case "auth/email-already-in-use":
      return "An account with this email address already exists.";
    case "auth/weak-password":
      return "Password should be at least 6 characters long.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/operation-not-allowed":
      return "Email/Password sign-in is not enabled in Firebase Console. Please enable it under Firebase Authentication > Sign-in method.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again in a few moments.";
    case "auth/network-request-failed":
      return "Network connection error. Please check your internet connection.";
    default:
      return err?.message || "Authentication failed. Please check your details.";
  }
}

export default function LoginScreen({ onLogin }: { onLogin: (role: "student" | "admin") => void }) {
  const { updateUserProfile } = useUser();
  const [authType, setAuthType] = useState<"signin" | "signup">("signin");
  const [mode, setMode] = useState<"student" | "admin">("student");
  const [step, setStep] = useState<"creds" | "2fa">("creds");
  const [showPw, setShowPw] = useState(false);

  // Sign in fields
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [code, setCode] = useState("");

  // Sign up fields
  const [fullName, setFullName] = useState("");
  const [college, setCollege] = useState("");
  const [program, setProgram] = useState("");
  const [year, setYear] = useState("");
  const [batch, setBatch] = useState("");
  const [phone, setPhone] = useState("");
  const [designation, setDesignation] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);

  // States
  const [loading, setLoading] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMsg, setResetMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signupSuccess, setSignupSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setLoading(true);

    try {
      if (authType === "signup") {
        if (!fullName.trim() || !email.trim() || !pw || !college.trim()) {
          setLoading(false);
          setAuthError("Please fill in all mandatory fields.");
          return;
        }
        if (mode === "student" && (!program.trim() || !year.trim() || !batch.trim())) {
          setLoading(false);
          setAuthError("Please select your program, year, and batch.");
          return;
        }
        if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
          setLoading(false);
          setAuthError("Please enter a valid 10-digit mobile number.");
          return;
        }
        if (!agreedTerms) {
          setLoading(false);
          setAuthError("Please agree to the Terms of Service and Privacy Policy.");
          return;
        }

        const userCred = await createUserWithEmailAndPassword(auth, email.trim(), pw);
        const resolvedName = fullName.trim();
        const newProfile = {
          uid: userCred.user.uid,
          fullName: resolvedName,
          college: college.trim(),
          program: mode === "student" ? program.trim() : "",
          year: mode === "student" ? year.trim() : "",
          batch: mode === "student" ? batch.trim() : "",
          phone: phone.trim(),
          skills: [] as string[],
          designation: designation ? designation.trim() : null,
          role: mode,
          email: email.trim(),
          avatar: resolvedName ? (resolvedName.split(" ").length > 1 ? (resolvedName.split(" ")[0][0] + resolvedName.split(" ")[1][0]).toUpperCase() : resolvedName.slice(0, 2).toUpperCase()) : "ST",
          readinessScore: 0,
          testsCompleted: 0,
          questionsSolved: 0,
          interviewsCompleted: 0,
          streak: 0,
          xp: 0,
          createdAt: new Date().toISOString()
        };

        try {
          localStorage.setItem(`doap_user_profile_${userCred.user.uid}`, JSON.stringify(newProfile));
        } catch {}

        if (resolvedName) {
          try {
            await updateProfile(userCred.user, { displayName: resolvedName });
          } catch (err) {
            console.warn("Could not update display name:", err);
          }
        }
        try {
          await setDoc(doc(db, "users", userCred.user.uid), newProfile, { merge: true });
        } catch (err) {
          console.warn("Could not write user profile to firestore:", err);
        }

        try {
          await updateUserProfile(newProfile);
        } catch {}

        setLoading(false);
        setSignupSuccess(true);
        setTimeout(() => {
          onLogin(mode);
        }, 1200);
        return;
      }

      // Sign in flow
      if (mode === "student") {
        await signInWithEmailAndPassword(auth, email.trim(), pw);
        setLoading(false);
        onLogin("student");
      } else if (step === "creds") {
        await signInWithEmailAndPassword(auth, email.trim(), pw);
        setLoading(false);
        setStep("2fa");
      } else {
        setLoading(false);
        onLogin("admin");
      }
    } catch (err: any) {
      setLoading(false);
      setAuthError(getFriendlyErrorMessage(err));
    }
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!resetEmail) return;
    setResetLoading(true);
    setResetMsg(null);
    try {
      await sendPasswordResetEmail(auth, resetEmail.trim());
      setResetMsg({ type: "success", text: "Reset email sent! Please check your inbox." });
    } catch (err: any) {
      setResetMsg({ type: "error", text: getFriendlyErrorMessage(err) });
    } finally {
      setResetLoading(false);
    }
  }

  if (forgot) return (
    <div className="min-h-screen bg-[#F8FAF3] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <button onClick={() => { setForgot(false); setResetMsg(null); }} className="text-[13px] text-[#757870] mb-8 hover:text-[#191C18]">← Back to sign in</button>
        <div className="w-10 h-10 rounded-[10px] bg-black flex items-center justify-center mb-5 overflow-hidden"><img src="/logo.png" alt="DOAP" className="w-full h-full object-contain" /></div>
        <h1 className="font-display text-2xl text-[#191C18] mb-1">Reset password</h1>
        <p className="text-[13.5px] text-[#757870] mb-6">{"We'll send a reset link to your email."}</p>
        <form className="flex flex-col gap-4" onSubmit={handleResetPassword}>
          {resetMsg && (
            <div className={`p-3 rounded-[9px] text-[13px] flex items-center gap-2 ${resetMsg.type === "success" ? "bg-[#D9E7CD] text-[#3E4A37]" : "bg-red-50 text-red-700"}`}>
              {resetMsg.type === "success" ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
              <span>{resetMsg.text}</span>
            </div>
          )}
          <Input
            label="Email address"
            type="email"
            placeholder="Enter your registered email"
            value={resetEmail}
            onChange={e => setResetEmail(e.target.value)}
            required
          />
          <Button variant="primary" size="lg" className="w-full" loading={resetLoading} type="submit">Send reset link</Button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAF3] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-col justify-between w-[46%] bg-[#191C18] p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[.03]" style={{backgroundImage:"radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",backgroundSize:"32px 32px"}}/>
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#55624D] opacity-20 translate-x-20 translate-y-20 blur-3xl"/>
        <div className="absolute top-0 left-0 w-48 h-48 rounded-full bg-[#795B58] opacity-10 -translate-x-12 -translate-y-12 blur-2xl"/>
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-8 h-8 rounded-[8px] bg-black flex items-center justify-center overflow-hidden"><img src="/logo.png" alt="DOAP" className="w-full h-full object-contain" /></div>
          <span className="font-display text-xl text-white">DOAP</span>
        </div>
        <div className="relative z-10">
          <h2 className="font-display text-4xl text-white leading-tight mb-4">Your readiness<br/>operating system.</h2>
          <p className="text-[15px] text-[#8F928B] leading-relaxed">Practice intelligently. Interview confidently.<br/>Get placed precisely.</p>
        </div>
        <p className="relative z-10 text-[11px] text-[#444841]">© 2026 DOAP. All rights reserved.</p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 py-8 sm:py-10 overflow-y-auto">
        <div className="w-full max-w-sm">
          {/* Mobile brand header */}
          <div className="lg:hidden flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-[8px] bg-black flex items-center justify-center overflow-hidden">
              <img src="/logo.png" alt="DOAP" className="w-full h-full object-contain" />
            </div>
            <span className="font-display text-xl text-[#191C18]">DOAP</span>
          </div>

          {/* Auth Type Switcher (Sign In vs Sign Up) */}
          <div className="flex items-center justify-between border-b border-[#E1E3DC] pb-3 mb-6">
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => { setAuthType("signin"); setAuthError(null); setSignupSuccess(false); }}
                className={`relative text-[14px] font-semibold pb-1 transition-colors ${authType === "signin" ? "text-[#191C18]" : "text-[#92968E] hover:text-[#757870]"}`}
              >
                Sign In
                {authType === "signin" && <div className="absolute bottom-[-13px] left-0 right-0 h-[2px] bg-[#55624D]" />}
              </button>
              {mode === "student" && (
                <button
                  type="button"
                  onClick={() => { setAuthType("signup"); setAuthError(null); setSignupSuccess(false); }}
                  className={`relative text-[14px] font-semibold pb-1 transition-colors ${authType === "signup" ? "text-[#191C18]" : "text-[#92968E] hover:text-[#757870]"}`}
                >
                  Sign Up
                  {authType === "signup" && <div className="absolute bottom-[-13px] left-0 right-0 h-[2px] bg-[#55624D]" />}
                </button>
              )}
            </div>
            {mode === "admin" && (
              <span className="text-[11.5px] font-medium text-[#757870] bg-[#F2F4ED] px-2.5 py-1 rounded-full flex items-center gap-1.5">
                <Shield size={12} className="text-[#55624D]" /> Admin Portal
              </span>
            )}
          </div>

          {/* Mode toggle (Student / Admin) */}
          <div className="flex bg-[#F2F4ED] rounded-[10px] p-1 mb-6">
            {(["student", "admin"] as const).map(m => (
              <button key={m} onClick={() => {
                setMode(m);
                if (m === "admin") {
                  setAuthType("signin");
                }
                setStep("creds");
                setAuthError(null);
              }}
                className={`flex-1 py-2 rounded-[8px] text-[13px] font-semibold transition-all capitalize ${mode === m ? "bg-white shadow-sm text-[#191C18]" : "text-[#757870]"}`}>
                {m === "admin" ? "Administrator" : "Student"}
              </button>
            ))}
          </div>

          <div className="mb-5">
            <h1 className="font-display text-[28px] text-[#191C18] leading-tight mb-1">
              {authType === "signup" ? "Create account" : mode === "student" ? "Welcome back" : "Admin Access"}
            </h1>
            <p className="text-[13.5px] text-[#757870]">
              {authType === "signup"
                ? "Join DOAP to start your readiness journey."
                : mode === "student"
                  ? "Sign in to continue your readiness journey."
                  : step === "2fa" ? "Enter your two-factor authentication code." : "Secure administrative access only."}
            </p>
          </div>

          {/* Success message */}
          {signupSuccess && (
            <div className="p-3 rounded-[9px] text-[13px] flex items-center gap-2 bg-[#D9E7CD] text-[#3E4A37] mb-4">
              <CheckCircle2 size={15} />
              <span>Account created successfully! Redirecting…</span>
            </div>
          )}

          {/* Error message */}
          {authError && (
            <div className="p-3 rounded-[9px] text-[13px] flex items-center gap-2 bg-red-50 text-red-700 mb-4">
              <AlertCircle size={15} />
              <span>{authError}</span>
            </div>
          )}

          {/* Admin 2FA step */}
          {authType === "signin" && mode === "admin" && step === "2fa" ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex items-center gap-2 bg-[#F2F4ED] rounded-[9px] px-3 py-2.5 mb-2">
                <Shield size={13} className="text-[#55624D]"/>
                <p className="text-[12.5px] text-[#444841]">Code sent to <strong>{email}</strong></p>
              </div>
              <input type="text" inputMode="numeric" maxLength={6} value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,""))}
                placeholder="000000"
                className="w-full px-4 py-3 text-center tracking-[.5em] text-xl font-mono bg-white border border-[#E1E3DC] rounded-[9px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15"/>
              <Button variant="primary" size="lg" className="w-full" loading={loading} type="submit">Verify & Sign In</Button>
              <button type="button" onClick={()=>setStep("creds")} className="text-[12.5px] text-[#757870] text-center hover:text-[#191C18]">← Back</button>
            </form>
          ) : authType === "signup" ? (
            /* Sign Up Form */
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              <Input label="Full Name" type="text" placeholder="Enter your full name" value={fullName} onChange={e => setFullName(e.target.value)} required />
              <Input label="Email Address" type="email" placeholder="you@institution.edu" value={email} onChange={e => setEmail(e.target.value)} required />
              <div className="flex flex-col gap-1.5">
                <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">Password</label>
                <div className="relative">
                  <input type={showPw ? "text" : "password"} value={pw} onChange={e => setPw(e.target.value)} placeholder="Min 6 characters" required
                    className="w-full px-3 pr-10 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15 transition-all" />
                  <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#92968E] hover:text-[#757870]">
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <Input label="College / Institution" type="text" placeholder="Enter your college / university name" value={college} onChange={e => setCollege(e.target.value)} required />
              {mode === "student" && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">
                      Program / Branch <span className="text-red-500">*</span>
                    </label>
                    <input
                      list="program-list"
                      type="text"
                      placeholder="e.g. B.Tech Computer Science"
                      value={program}
                      onChange={e => setProgram(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15 transition-all placeholder:text-[#92968E]"
                    />
                    <datalist id="program-list">
                      <option value="B.Tech Computer Science" />
                      <option value="B.Tech IT" />
                      <option value="B.Tech Electronics" />
                      <option value="B.Tech Mechanical" />
                      <option value="BCA" />
                      <option value="MCA" />
                      <option value="B.Sc Computer Science" />
                    </datalist>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">
                        Year <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={year}
                        onChange={e => setYear(e.target.value)}
                        required
                        className="w-full px-3 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15"
                      >
                        <option value="" disabled>Select Year</option>
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">
                        Batch <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={batch}
                        onChange={e => setBatch(e.target.value)}
                        required
                        className="w-full px-3 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15"
                      >
                        <option value="" disabled>Select Batch</option>
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                        <option value="2029">2029</option>
                      </select>
                    </div>
                  </div>
                </>
              )}
              {mode === "admin" && (
                <Input label="Designation" type="text" placeholder="e.g. Placement Officer" value={designation} onChange={e => setDesignation(e.target.value)} required />
              )}
              <Input
                label="Mobile Number"
                type="tel"
                maxLength={10}
                placeholder="Enter 10-digit mobile number"
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                required
              />
              <label className="flex items-start gap-2 cursor-pointer mt-1">
                <input type="checkbox" checked={agreedTerms} onChange={e => setAgreedTerms(e.target.checked)} required className="rounded mt-0.5" />
                <span className="text-[12px] text-[#757870]">I agree to the Terms of Service and Privacy Policy</span>
              </label>
              <Button variant="primary" size="lg" className="w-full mt-1" loading={loading} type="submit" disabled={!agreedTerms}>
                Create Account <ArrowRight size={15} />
              </Button>
            </form>
          ) : (
            /* Sign In Form */
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {mode === "admin" && (
                <div className="flex items-center gap-2 text-[12px] text-[#757870] bg-[#F2F4ED] rounded-[9px] px-3 py-2">
                  <Shield size={12} className="text-[#55624D]"/> Secure portal — 2FA required after login
                </div>
              )}
              <Input label={mode === "student" ? "Email or Student ID" : "Admin email"} type={mode === "student" ? "text" : "email"}
                placeholder={mode === "student" ? "student@university.edu" : "admin@institution.edu"}
                value={email} onChange={e => setEmail(e.target.value)} required />
              <div className="flex flex-col gap-1.5">
                <label className="text-[10.5px] font-semibold uppercase tracking-wide text-[#444841]">Password</label>
                <div className="relative">
                  <input type={showPw ? "text" : "password"} value={pw} onChange={e => setPw(e.target.value)} placeholder="••••••••" required
                    className="w-full px-3 pr-10 py-2.5 bg-white border border-[#E1E3DC] rounded-[9px] text-[13.5px] outline-none focus:border-[#55624D] focus:ring-2 focus:ring-[#55624D]/15 transition-all" />
                  <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#92968E] hover:text-[#757870]">
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded"/><span className="text-[12.5px] text-[#757870]">Remember me</span></label>
                <button type="button" onClick={() => { setForgot(true); if (email) setResetEmail(email.trim()); }} className="text-[12.5px] text-[#55624D] hover:underline">Forgot password?</button>
              </div>
              <Button variant="primary" size="lg" className="w-full mt-1" loading={loading} type="submit">
                {mode === "admin" ? "Continue" : "Sign In"}<ArrowRight size={15}/>
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
