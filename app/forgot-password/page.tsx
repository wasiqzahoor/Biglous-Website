"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, ShieldQuestion } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Check your email! Reset link has been sent.");
      } else {
        setError(data.message || "User not found");
      }
    } catch (err) {
      setError("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 font-sans text-white">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-[#121212] rounded-[2.5rem] overflow-hidden border border-red-900/20 shadow-2xl">
        
        {/* LEFT SIDE: Branding */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-red-900/40 to-black p-12 text-center border-r border-red-900/20">
          <div className="bg-red-600 p-6 rounded-3xl shadow-2xl shadow-red-600/40 mb-6">
             <ShieldQuestion className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter mb-2 italic uppercase">Recovery</h1>
          <p className="text-red-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-8">Secure Account Access</p>
          <p className="text-gray-400 text-sm max-w-[220px] leading-relaxed italic opacity-70">
            "Forgot your keys? We'll help you get back into the game."
          </p>
        </div>

        {/* RIGHT SIDE: Form */}
        <div className="p-8 md:p-14 flex flex-col justify-center bg-[#121212]">
          <div className="mb-10">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">Reset Password</h2>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest leading-relaxed">
              Enter your registered email to receive a secure reset link.
            </p>
          </div>

          <form onSubmit={handleRequest} className="space-y-6">
            {message && <div className="bg-green-600/10 border border-green-600/50 text-green-500 p-4 rounded-xl text-xs font-black text-center">{message}</div>}
            {error && <div className="bg-red-600/10 border border-red-600/50 text-red-500 p-4 rounded-xl text-xs font-black text-center">{error}</div>}

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-red-500 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input 
                type="email" placeholder="EMAIL ADDRESS" required
                className="w-full bg-[#1a1a1a] border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-red-600 transition-all text-xs font-black "
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button 
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-600/20 active:scale-[0.98]"
            >
              {loading ? "SENDING LINK..." : "GET RESET LINK"}
            </button>

            <div className="text-center mt-8">
              <Link href="/login" className="text-gray-600 text-[10px] font-black uppercase tracking-widest hover:text-white flex items-center justify-center gap-2 transition-all">
                <ArrowLeft className="w-3 h-3" /> Back to Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}