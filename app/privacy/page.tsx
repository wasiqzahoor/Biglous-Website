import { ShieldCheck, Lock, Database, Mail, HardDrive, Info } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-400 font-medium">
      <div className="max-w-4xl mx-auto px-6 py-24">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 text-red-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4">
            <ShieldCheck className="w-4 h-4" /> Security & Privacy
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter">
            PRIVACY <span className="text-red-600">POLICY</span>
          </h1>
          <p className="mt-4 text-gray-500 uppercase tracking-widest text-xs">Last Updated: February 2026</p>
        </div>

        <div className="space-y-12">
          
          {/* 1. INTRODUCTION */}
          <section className="relative p-8 bg-[#111] border border-white/5 rounded-3xl group hover:border-red-600/20 transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-600/10 rounded-xl text-red-500"><Info className="w-6 h-6" /></div>
              <h2 className="text-xl font-black text-white uppercase italic tracking-tight">1. Overview</h2>
            </div>
            <p className="leading-relaxed">
              At <span className="text-white">BIGLOU'S OPTIMIZER</span>, we value the trust you place in our performance utility. This Privacy Policy describes how your personal information is collected, used, and protected when you visit our website or use our desktop application. By using our services, you agree to the practices described herein.
            </p>
          </section>

          {/* 2. DATA COLLECTION */}
          <section className="relative p-8 bg-[#111] border border-white/5 rounded-3xl group hover:border-red-600/20 transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-600/10 rounded-xl text-red-500"><Database className="w-6 h-6" /></div>
              <h2 className="text-xl font-black text-white uppercase italic tracking-tight">2. Information We Collect</h2>
            </div>
            <div className="space-y-4">
              <p>We collect specific data points to ensure the software functions correctly and your license remains secure:</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <li className="p-4 bg-black/40 rounded-2xl border border-white/5">
                  <strong className="text-red-500 block mb-1 uppercase text-xs">Account Data</strong>
                  Your chosen username, email address, and encrypted password.
                </li>
                <li className="p-4 bg-black/40 rounded-2xl border border-white/5">
                  <strong className="text-red-500 block mb-1 uppercase text-xs">Hardware ID (HWID)</strong>
                  A unique identifier generated from your hardware components to prevent license sharing.
                </li>
                <li className="p-4 bg-black/40 rounded-2xl border border-white/5">
                  <strong className="text-red-500 block mb-1 uppercase text-xs">System Specs</strong>
                  Non-identifiable info (CPU/GPU model, RAM size) used only to display your dashboard stats.
                </li>
                <li className="p-4 bg-black/40 rounded-2xl border border-white/5">
                  <strong className="text-red-500 block mb-1 uppercase text-xs">Usage Logs</strong>
                  Basic logs of which optimization modules were activated for troubleshooting purposes.
                </li>
              </ul>
            </div>
          </section>

          {/* 3. HOW WE USE DATA */}
          <section className="relative p-8 bg-[#111] border border-white/5 rounded-3xl group hover:border-red-600/20 transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-600/10 rounded-xl text-red-500"><HardDrive className="w-6 h-6" /></div>
              <h2 className="text-xl font-black text-white uppercase italic tracking-tight">3. Data Utilization</h2>
            </div>
            <p className="mb-4">Your data is strictly utilized for the following purposes:</p>
            <ul className="list-disc list-inside space-y-3 text-sm">
              <li><span className="text-white">Authentication:</span> Verifying your identity across the web portal and EXE app.</li>
              <li><span className="text-white">Licensing:</span> Linking your "Apex" or "Free" tier status to your specific machine via HWID.</li>
              <li><span className="text-white">Performance Analytics:</span> Tailoring registry tweaks based on your detected hardware version.</li>
              <li><span className="text-white">Support:</span> Processing password recovery and account-related technical issues.</li>
            </ul>
          </section>

          {/* 4. SECURITY PROTOCOLS */}
          <section className="relative p-8 bg-red-600/5 border border-red-900/20 rounded-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-600/10 rounded-xl text-red-500"><Lock className="w-6 h-6" /></div>
              <h2 className="text-xl font-black text-white uppercase italic tracking-tight">4. Security Standards</h2>
            </div>
            <p className="leading-relaxed mb-4">
              Security is our core priority. We do not use kernel-level drivers or "backdoor" methods. Your data is stored on secure <strong>MongoDB Atlas</strong> infrastructure with industry-standard encryption.
            </p>
            <div className="p-4 bg-black/60 rounded-xl border border-red-600/20 text-sm italic border-l-4 border-l-red-600">
               <span className="text-white font-bold">Note:</span> We never sell, trade, or share your data with third-party marketing companies. Your privacy remains within the BIGLOU'S ecosystem.
            </div>
          </section>

          {/* 5. CONTACT */}
          <section className="text-center pt-12">
            <div className="flex flex-col items-center gap-4">
              <Mail className="w-12 h-12 text-red-600 opacity-50" />
              <h2 className="text-2xl font-black text-white uppercase italic tracking-tight">Need Clarity?</h2>
              <p className="max-w-md mx-auto text-sm text-gray-500">
                If you have questions about how we handle your information, reach out to our team via Discord or our official support email.
              </p>
              <button className="mt-4 px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all border border-white/5">
                Contact Support
              </button>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}