"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Eye, EyeOff, ShieldCheck, ArrowRight, AlertTriangle } from "lucide-react";

export default function ResetPassword() {
  const { token } = useParams();
  const router = useRouter();
  
  const [form, setForm] = useState({ newPassword: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // 1. Client-side Validation
    if (form.newPassword !== form.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (form.newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: form.newPassword }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push("/login"), 3000);
      } else {
        setError(data.message || "Failed to reset password.");
      }
    } catch (err) {
      setError("Server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 font-sans text-white">
      {/* Main Container */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-[#121212] rounded-[2.5rem] overflow-hidden border border-red-900/20 shadow-2xl">
        
        {/* LEFT SIDE: Branding */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-red-900/40 to-black p-12 text-center border-r border-red-900/20">
          <div className="bg-red-600 p-6 rounded-3xl shadow-2xl shadow-red-600/40 mb-6">
             <ShieldCheck className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter mb-2 italic uppercase">Secure</h1>
          <p className="text-red-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-8">Update Your Credentials</p>
          <p className="text-gray-400 text-sm max-w-[220px] leading-relaxed italic opacity-70">
            "Your security is our priority. Set a strong new password."
          </p>
        </div>

        {/* RIGHT SIDE: Form */}
        <div className="p-8 md:p-14 flex flex-col justify-center bg-[#121212]">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">New Password</h2>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest leading-relaxed">
              Create a secure password for your BigLou's account.
            </p>
          </div>

          {success ? (
            <div className="text-center space-y-4 animate-in fade-in zoom-in duration-500">
               <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto border border-green-500/50">
                  <ShieldCheck className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold">Password Updated!</h3>
               <p className="text-gray-400 text-sm">Redirecting you to login...</p>
            </div>
          ) : (
            <form onSubmit={handleReset} className="space-y-5">
              {error && (
                <div className="bg-red-600/10 border border-red-600/50 text-red-500 p-4 rounded-xl text-xs font-black text-center flex items-center justify-center gap-2">
                  <AlertTriangle className="w-4 h-4" /> {error}
                </div>
              )}

              {/* New Password Input */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-red-500 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="NEW PASSWORD" 
                  required
                  className="w-full bg-[#1a1a1a] border border-white/5 text-white pl-12 pr-12 py-4 rounded-2xl outline-none focus:border-red-600 transition-all text-xs font-black tracking-widest uppercase"
                  onChange={(e) => setForm({...form, newPassword: e.target.value})}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-600 hover:text-red-500 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Confirm Password Input */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-red-500 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="CONFIRM PASSWORD" 
                  required
                  className="w-full bg-[#1a1a1a] border border-white/5 text-white pl-12 pr-12 py-4 rounded-2xl outline-none focus:border-red-600 transition-all text-xs font-black tracking-widest uppercase"
                  onChange={(e) => setForm({...form, confirmPassword: e.target.value})}
                />
              </div>

              <button 
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-600/20 active:scale-[0.98] flex items-center justify-center gap-3"
              >
                {loading ? "UPDATING..." : (
                  <>
                    UPDATE PASSWORD <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="text-center mt-8">
            <Link href="/login" className="text-gray-600 text-[10px] font-black uppercase tracking-widest hover:text-white transition-all">
              Cancel and Return
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}