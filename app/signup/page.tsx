"use client";
import Image from 'next/image';
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";


export default function SignUp() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        // 1. Local Storage update for Navbar
        localStorage.setItem('user', JSON.stringify({ 
          username: form.username, 
          tier: 'Basic' 
        }));
        
        // 2. Direct Redirect to Home (Window location used to force Navbar refresh)
        window.location.href = "/"; 
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
      {/* Main Container */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-[#121212] rounded-3xl overflow-hidden border border-red-900/20 shadow-2xl shadow-red-900/10">
        
        {/* LEFT SIDE: Branding (Matches EXE Login) */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-red-900/40 to-black p-12 text-center border-r border-red-900/20">
                     <Image 
                            src="/biglou.png" 
                            alt="Biglou's Logo" 
                            width={100} 
                            height={100} 
                            className="rounded-lg mb-5"
                          />
         
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2">BIGLOU'S</h1>
          <p className="text-red-500 font-bold uppercase tracking-[0.3em] text-xs mb-8">Optimizer Suite</p>
          <p className="text-gray-400 text-sm max-w-[200px] leading-relaxed italic">
            "Unlock your PC's true potential."
          </p>
        </div>

        {/* RIGHT SIDE: Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center bg-[#121212]">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
            <p className="text-gray-500 text-sm font-medium">Join the BigLou's community today.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-600/10 border border-red-600/50 text-red-500 p-3 rounded-lg text-xs font-bold text-center">
                {error}
              </div>
            )}

            {/* Username Field */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-red-500 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <input 
                type="text" placeholder="USERNAME" required
                className="w-full bg-[#1a1a1a] border border-gray-800 text-white pl-12 pr-4 py-4 rounded-xl outline-none focus:border-red-600 transition-all text-xs font-bold "
                onChange={(e) => setForm({...form, username: e.target.value})}
              />
            </div>

            {/* Email Field */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-red-500 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <input 
                type="email" placeholder="EMAIL ADDRESS" required
                className="w-full bg-[#1a1a1a] border border-gray-800 text-white pl-12 pr-4 py-4 rounded-xl outline-none focus:border-red-600 transition-all text-xs font-bold"
                onChange={(e) => setForm({...form, email: e.target.value})}
              />
            </div>

            {/* Password Field */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600 group-focus-within:text-red-500 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 11-8 0V4" /></svg>
              </div>
              <input 
                type="password" placeholder="PASSWORD" required
                className="w-full bg-[#1a1a1a] border border-gray-800 text-white pl-12 pr-4 py-4 rounded-xl outline-none focus:border-red-600 transition-all text-xs font-bold"
                onChange={(e) => setForm({...form, password: e.target.value})}
              />
            </div>

            {/* Submit Button */}
            <button 
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-600/20 active:scale-[0.98]"
            >
              {loading ? "PROCESSING..." : "REGISTER NOW"}
            </button>

            <div className="text-center mt-6">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                Already have an account? <Link href="/" className="text-red-500 hover:underline ml-1">Go to Site</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}