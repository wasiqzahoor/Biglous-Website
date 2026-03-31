import { Gavel, Scale, Ban, ShieldCheck, ShieldAlert, CreditCard, RefreshCcw, FileText, Lock, Globe, HardDrive, Cpu, Zap } from 'lucide-react';
import Image from 'next/image';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-400 font-medium pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        
        {/* Header Section */}
        <div className="text-center mb-16 sm:mb-20 lg:mb-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 sm:w-64 h-48 sm:h-64 bg-red-600/10 blur-[120px] -z-10" />
          <div className="inline-flex items-center gap-2 text-red-600 font-black uppercase tracking-[0.2em] sm:tracking-[0.4em] text-[8px] sm:text-[10px] mb-3 sm:mb-4">
            <Gavel className="w-3 h-3 sm:w-4 sm:h-4" /> Legal Framework & Compliance
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white italic uppercase tracking-tighter mb-4 sm:mb-6 px-2">
            TERMS OF <span className="text-red-600 block sm:inline">SERVICE</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-500 uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[9px] sm:text-[11px] font-bold leading-relaxed px-4">
            PLEASE READ THESE TERMS CAREFULLY BEFORE ACCESSING OR USING THE BIGLOU'S OPTIMIZER SUITE. 
            THESE TERMS GOVERN YOUR USE OF OUR SOFTWARE AND SERVICES.
          </p>
        </div>

        {/* Table of Contents (Quick Nav) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mb-12 sm:mb-14 md:mb-16 px-2 sm:px-0">
          {['Acceptance', 'Licensing', 'Restrictions', 'Liability', 'Payments', 'Termination', 'HWID Policy', 'Safety'].map((item) => (
            <div key={item} className="text-[8px] sm:text-[9px] md:text-[10px] font-black uppercase tracking-wider sm:tracking-widest text-red-600/50 border border-red-900/10 px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 rounded-lg text-center hover:border-red-900/30 transition-colors">
              {item}
            </div>
          ))}
        </div>

        <div className="space-y-8 sm:space-y-10 lg:space-y-12 px-2 sm:px-0">
          
          {/* 1. ACCEPTANCE OF AGREEMENT */}
          <section className="p-5 sm:p-6 md:p-8 lg:p-10 bg-[#0d0d0d] border border-white/5 rounded-xl sm:rounded-2xl md:rounded-[2rem] hover:border-red-900/20 transition-all duration-500">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8 text-white">
              <div className="p-2.5 sm:p-3 md:p-4 bg-red-600/10 rounded-xl sm:rounded-2xl text-red-600 shadow-[0_0_20px_rgba(220,38,38,0.1)]">
                <Scale className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase italic tracking-tight">1. Acceptance of Agreement</h2>
            </div>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-400 leading-6 sm:leading-7 md:leading-8">
              <p>
                By accessing the <span className="text-white font-bold">BIGLOU'S OPTIMIZER</span> website, creating a user account, or initiating the download of our executable software, you hereby represent that you have read, understood, and agreed to be bound by every clause within this Terms of Service agreement.
              </p>
              <p>
                If you are using this software on behalf of another individual or entity, you represent that you have the authority to bind that entity to these terms. Failure to adhere to these terms will result in the immediate revocation of your license and permanent blacklisting from our services.
              </p>
            </div>
          </section>

          {/* 2. SOFTWARE LICENSE & USAGE */}
          <section className="p-5 sm:p-6 md:p-8 lg:p-10 bg-[#0d0d0d] border border-white/5 rounded-xl sm:rounded-2xl md:rounded-[2rem] hover:border-red-900/20 transition-all duration-500">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8 text-white">
              <div className="p-2.5 sm:p-3 md:p-4 bg-red-600/10 rounded-xl sm:rounded-2xl text-red-600">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase italic tracking-tight">2. Scope of License</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-4 sm:mb-6 md:mb-8">
              <div className="space-y-2 sm:space-y-3 md:space-y-4">
                <h4 className="text-white font-bold uppercase text-xs sm:text-sm tracking-widest flex items-center gap-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-600 rounded-full" /> Personal Usage Only
                </h4>
                <p className="text-xs sm:text-sm">BIGLOU grants you a non-exclusive, non-transferable license to use the software for personal, non-commercial system optimization. Redistribution of any file associated with BIGLOU is a felony violation of this agreement.</p>
              </div>
              <div className="space-y-2 sm:space-y-3 md:space-y-4">
                <h4 className="text-white font-bold uppercase text-xs sm:text-sm tracking-widest flex items-center gap-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-600 rounded-full" /> HWID Binding (Apex Tier)
                </h4>
                <p className="text-xs sm:text-sm">Each Premium/Apex license is strictly bound to a single <span className="text-white font-bold">Hardware ID (HWID)</span>. Sharing your credentials to allow use on multiple machines will result in an automated account suspension.</p>
              </div>
            </div>
          </section>

          {/* 3. PROHIBITED CONDUCT (BANS) - MOST CRITICAL FOR SOFTWARE DEVELOPERS */}
          <section className="p-5 sm:p-6 md:p-8 lg:p-10 bg-red-600/5 border border-red-900/20 rounded-xl sm:rounded-2xl md:rounded-[2rem] border-l-4 sm:border-l-8 border-l-red-600">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8 text-white">
              <div className="p-2.5 sm:p-3 md:p-4 bg-red-600/20 rounded-xl sm:rounded-2xl text-red-500">
                <Ban className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase italic tracking-tight">3. Anti-Cracking & Security</h2>
            </div>
            <p className="mb-4 sm:mb-5 md:mb-6 font-bold text-red-500 uppercase tracking-widest text-[10px] sm:text-xs italic">We maintain a strict zero-tolerance policy regarding software integrity:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm">
              <div className="p-4 sm:p-5 md:p-6 bg-black/60 rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/5 space-y-2 sm:space-y-3 md:space-y-4">
                <h5 className="text-white font-black uppercase text-[10px] sm:text-[12px] italic tracking-tighter">I. Forensic Analysis</h5>
                <p className="text-gray-500 text-xs">Attempting to reverse-engineer, decompile, or disassemble the BIGLOU'S executable is strictly prohibited. This includes using tools like IDA Pro, OllyDbg, x64dbg, or .NET decompilers.</p>
              </div>
              <div className="p-4 sm:p-5 md:p-6 bg-black/60 rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/5 space-y-2 sm:space-y-3 md:space-y-4">
                <h5 className="text-white font-black uppercase text-[10px] sm:text-[12px] italic tracking-tighter">II. Network Tampering</h5>
                <p className="text-gray-500 text-xs">The use of packet sniffers (Wireshark, Fiddler) or proxy tools to intercept communication between the software and our MongoDB servers is grounds for an immediate HWID ban.</p>
              </div>
              <div className="p-4 sm:p-5 md:p-6 bg-black/60 rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/5 space-y-2 sm:space-y-3 md:space-y-4">
                <h5 className="text-white font-black uppercase text-[10px] sm:text-[12px] italic tracking-tighter">III. Redistribution</h5>
                <p className="text-gray-500 text-xs">Selling access to accounts, distributing "cracked" versions, or providing the software on third-party forums/marketplaces without written consent will result in legal action.</p>
              </div>
              <div className="p-4 sm:p-5 md:p-6 bg-black/60 rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/5 space-y-2 sm:space-y-3 md:space-y-4">
                <h5 className="text-white font-black uppercase text-[10px] sm:text-[12px] italic tracking-tighter">IV. Fraudulent Disputes</h5>
                <p className="text-gray-500 text-xs">Opening a dispute or chargeback with a payment processor after receiving a license key will be treated as fraud, and the associated HWID will be blacklisted across our entire network.</p>
              </div>
            </div>
          </section>

          {/* 4. PERFORMANCE & SAFETY DISCLAIMER */}
          <section className="p-5 sm:p-6 md:p-8 lg:p-10 bg-[#0d0d0d] border border-white/5 rounded-xl sm:rounded-2xl md:rounded-[2rem] hover:border-red-900/20 transition-all duration-500">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8 text-white">
              <div className="p-2.5 sm:p-3 md:p-4 bg-red-600/10 rounded-xl sm:rounded-2xl text-red-600">
                <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase italic tracking-tight">4. Performance & Safety</h2>
            </div>
            <div className="space-y-4 sm:space-y-5 md:space-y-6 text-xs sm:text-sm leading-relaxed">
              <p>
                BIGLOU'S OPTIMIZER modifies system-level settings, including the Windows Registry, background services, and hardware scheduling. While we strive to provide the safest tweaks:
              </p>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 bg-white/5 rounded-xl sm:rounded-2xl border border-white/5">
                  <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 flex-shrink-0 mb-2 sm:mb-0" />
                  <span><strong className="text-white uppercase block mb-1 text-xs sm:text-sm">Restore Point Requirement:</strong> Users must create a Windows Restore Point before applying any optimizations. BIGLOU is not responsible for data loss or OS corruption if the user fails to create a recovery path.</span>
                </li>
                <li className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 bg-white/5 rounded-xl sm:rounded-2xl border border-white/5">
                  <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 flex-shrink-0 mb-2 sm:mb-0" />
                  <span><strong className="text-white uppercase block mb-1 text-xs sm:text-sm">Hardware Stress:</strong> Optimization presets (especially Power Plans and GPU tweaks) may increase hardware clock speeds. You acknowledge that use of these presets is at your own risk.</span>
                </li>
                <li className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-5 bg-white/5 rounded-xl sm:rounded-2xl border border-white/5">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 flex-shrink-0 mb-2 sm:mb-0" />
                  <span><strong className="text-white uppercase block mb-1 text-xs sm:text-sm">Anti-Cheat Compatibility:</strong> BIGLOU is designed to be compliant with EAC, BattlEye, and Vanguard. However, we cannot guarantee against changes in third-party game policies that may occur after software updates.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* 5. PAYMENTS, REFUNDS & TIER TRANSITIONS */}
          <section className="p-5 sm:p-6 md:p-8 lg:p-10 bg-[#0d0d0d] border border-white/5 rounded-xl sm:rounded-2xl md:rounded-[2rem] hover:border-red-900/20 transition-all duration-500">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8 text-white">
              <div className="p-2.5 sm:p-3 md:p-4 bg-red-600/10 rounded-xl sm:rounded-2xl text-red-600">
                <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase italic tracking-tight">5. Billing & Refund Policy</h2>
            </div>
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <p className="text-sm sm:text-base">The <span className="text-red-500 font-black italic">APEX TIER</span> is a premium service. All payments are non-refundable once the license key has been delivered or assigned to your account.</p>
              <div className="p-4 sm:p-5 md:p-6 bg-red-600/5 rounded-xl sm:rounded-2xl md:rounded-3xl border border-red-900/20 flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">
                <RefreshCcw className="w-8 h-8 sm:w-10 sm:h-10 text-red-600 flex-shrink-0 animate-spin-slow" />
                <p className="text-[10px] sm:text-xs italic font-bold">
                  DIGITAL NATURE NOTICE: Because BIGLOU'S provides digital software that is immediately accessible, we cannot "reclaim" the software once it is used. Therefore, ALL SALES ARE FINAL.
                </p>
              </div>
            </div>
          </section>

          {/* 6. DATA & PRIVACY INTEGRATION */}
          <section className="p-5 sm:p-6 md:p-8 lg:p-10 bg-[#0d0d0d] border border-white/5 rounded-xl sm:rounded-2xl md:rounded-[2rem] hover:border-red-900/20 transition-all duration-500">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8 text-white">
              <div className="p-2.5 sm:p-3 md:p-4 bg-red-600/10 rounded-xl sm:rounded-2xl text-red-600">
                <HardDrive className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase italic tracking-tight">6. Data Retention</h2>
            </div>
            <p className="text-xs sm:text-sm leading-6 sm:leading-7 md:leading-8">
              We collect and store your <span className="text-white font-bold">Username, Email, and Hardware ID</span> for authentication and licensing purposes. This data is handled in accordance with our <a href="/privacy" className="text-red-600 underline">Privacy Policy</a>. We reserve the right to store logs of system errors occurring within the application to improve software stability.
            </p>
          </section>

          {/* FINAL AGREEMENT STATEMENT */}
          <div className="text-center pt-10 sm:pt-12 md:pt-16 border-t border-white/5">
            <div className="flex justify-center mb-6 sm:mb-8">
              <Image 
                src="/logo.ico" 
                alt="Biglou's Logo" 
                width={40} 
                height={40} 
                className="sm:w-[50px] sm:h-[50px] rounded-lg"
              />
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white uppercase italic tracking-tighter mb-3 sm:mb-4 px-4">Ultimate Agreement</h2>
            <p className="max-w-2xl mx-auto text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8 leading-relaxed px-4">
              These terms constitute the entire agreement between you and BIGLOU'S. We reserve the right to modify these terms at any time without prior notice. Continuing to use the software after such changes means you accept the new terms.
            </p>
            <p className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.5em] text-red-600 px-2">
              © {new Date().getFullYear()} BIGLOU'S OPTIMIZER • ESTABLISHED FOR THE ELITE
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}