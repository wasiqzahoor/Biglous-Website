"use client";
import Image from 'next/image';
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Lock, ArrowRight, ShieldCheck } from "lucide-react";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        // 1. Save user info to local storage for Navbar state
        localStorage.setItem('user', JSON.stringify({ 
          username: data.username, 
          tier: data.tier 
        }));
        
        // 2. Refresh and redirect to Home
        window.location.href = "/"; 
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 font-sans text-white">
      {/* Main Container - Split Layout */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-[#121212] rounded-[2.5rem] overflow-hidden border border-red-900/20 shadow-2xl shadow-red-900/10">
        
        {/* LEFT SIDE: Branding (Consistent with Signup) */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-red-900/40 to-black p-12 text-center border-r border-red-900/20">
           <Image 
                                        src="/biglou.png" 
                                        alt="Biglou's Logo" 
                                        width={100} 
                                        height={100} 
                                        className="rounded-lg mb-5"
                                      />
          
          <h1 className="text-5xl font-black tracking-tighter mb-2 italic">WELCOME</h1>
          <p className="text-red-500 font-bold uppercase tracking-[0.3em] text-xs mb-8">Access Your Account</p>
          <p className="text-gray-400 text-sm max-w-[200px] leading-relaxed italic opacity-70">
            "Dominate the competition with elite system tweaks."
          </p>
        </div>

        {/* RIGHT SIDE: Login Form */}
        <div className="p-8 md:p-14 flex flex-col justify-center bg-[#121212]">
          <div className="mb-10">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-2">Login Now</h2>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Sign in to manage your premium tiers</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-600/10 border border-red-600/50 text-red-500 p-4 rounded-xl text-xs font-black text-center animate-shake">
                {error}
              </div>
            )}

            {/* Username Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-red-500 transition-colors">
                <User className="w-5 h-5" />
              </div>
              <input 
                type="text" 
                placeholder="USERNAME" 
                required
                className="w-full bg-[#1a1a1a] border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-red-600 transition-all text-xs font-black "
                onChange={(e) => setForm({...form, username: e.target.value})}
              />
            </div>

            {/* Password Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-red-500 transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input 
                type="password" 
                placeholder="PASSWORD" 
                required
                className="w-full bg-[#1a1a1a] border border-white/5 text-white pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-red-600 transition-all text-xs font-black "
                onChange={(e) => setForm({...form, password: e.target.value})}
              />
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end pr-1">
              <Link 
                href="/forgot-password" 
                className="text-[10px] font-black text-gray-500 hover:text-red-500 uppercase tracking-widest transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button 
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-600/20 active:scale-[0.98] flex items-center justify-center gap-3"
            >
              {loading ? "AUTHENTICATING..." : (
                <>
                  LOGIN <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Switch to Signup */}
            <div className="text-center mt-8">
              <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">
                New to BigLou's? <Link href="/signup" className="text-red-500 hover:underline ml-1">Create Account</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}