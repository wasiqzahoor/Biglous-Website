// app/contact/page.tsx
"use client";
import { Send, MessageSquare, ShieldAlert, CheckCircle, Loader2 } from 'lucide-react';
import { useContactForm } from '../hooks/useContactForm';


export default function ContactPage() {
  // ViewModel se logic nikal li
  const { formData, status, errorMsg, handleChange, handleSubmit } = useContactForm();

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-24 px-4 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-red-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4">24/7 Priority Support</h2>
          <h1 className="text-4xl md:text-7xl font-black text-white italic uppercase tracking-tighter">
            CONTACT <span className="text-red-600">BIGLOU</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side: Info & Discord */}
          <div className="space-y-8">
            <div className="bg-[#111] border border-white/5 p-8 rounded-[2rem] hover:border-red-900/30 transition-all">
              <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-4 flex items-center gap-3">
                <MessageSquare className="text-red-600 w-6 h-6" /> Live Community
              </h3>
              <p className="text-gray-500 text-sm font-medium mb-8 leading-relaxed">
                Need instant help? Join our Discord server. Our moderators and Apex members are online 24/7 to help you tweak your system.
              </p>
              <a href="https://discord.gg/FYuPnyQY" target="_blank" className="w-full py-4 bg-[#5865F2]/10 text-[#5865F2] hover:bg-[#5865F2] hover:text-white border border-[#5865F2]/20 rounded-xl font-black uppercase tracking-widest text-xs transition-all flex justify-center items-center gap-3">
                JOIN DISCORD SERVER
              </a>
            </div>

            <div className="bg-red-600/5 border border-red-900/20 p-8 rounded-[2rem]">
               <h3 className="text-xl font-black text-red-600 uppercase italic tracking-tighter mb-2 flex items-center gap-2">
                 <ShieldAlert className="w-5 h-5" /> HWID Resets
               </h3>
               <p className="text-gray-400 text-xs leading-relaxed font-bold">
                 If you changed your PC hardware and your Apex key is locked, please include your <strong>OLD HWID</strong> and <strong>NEW HWID</strong> in the message.
               </p>
            </div>
          </div>

          {/* Right Side: The Form (View bound to ViewModel) */}
          <div className="bg-[#111] border-2 border-red-600/20 p-8 md:p-12 rounded-[2.5rem] shadow-[0_0_50px_rgba(220,38,38,0.05)]">
            {status === 'success' ? (
              <div className="text-center py-20 animate-in zoom-in duration-500">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">Ticket Submitted</h3>
                <p className="text-gray-500 text-sm mt-2 font-bold uppercase tracking-widest">We will reply via email shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-6">Open a Ticket</h3>
                
                {status === 'error' && <p className="text-red-500 text-xs font-bold bg-red-500/10 p-3 rounded-lg">{errorMsg}</p>}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="YOUR NAME" className="w-full bg-[#1a1a1a] border border-white/5 text-white px-6 py-4 rounded-xl outline-none focus:border-red-600 transition-all text-xs font-black tracking-widest uppercase" />
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="EMAIL ADDRESS" className="w-full bg-[#1a1a1a] border border-white/5 text-white px-6 py-4 rounded-xl outline-none focus:border-red-600 transition-all text-xs font-black tracking-widest uppercase" />
                </div>
                
                <input name="hwid" value={formData.hwid} onChange={handleChange} type="text" placeholder="HARDWARE ID (OPTIONAL)" className="w-full bg-[#1a1a1a] border border-white/5 text-white px-6 py-4 rounded-xl outline-none focus:border-red-600 transition-all text-xs font-black tracking-widest uppercase" />
                
                <textarea required name="message" value={formData.message} onChange={handleChange} placeholder="DESCRIBE YOUR ISSUE..." rows={5} className="w-full bg-[#1a1a1a] border border-white/5 text-white px-6 py-4 rounded-xl outline-none focus:border-red-600 transition-all text-xs font-black tracking-widest uppercase resize-none" />

                <button disabled={status === 'loading'} className="w-full py-5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-black uppercase tracking-[0.2em] text-sm transition-all shadow-xl shadow-red-600/20 active:scale-[0.98] flex items-center justify-center gap-3">
                  {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-5 h-5" /> SUBMIT TICKET</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}