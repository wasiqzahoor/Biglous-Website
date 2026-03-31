import { 
  Terminal, Shield, Zap, Cpu, Activity, 
  Gamepad2, Download, Key, Monitor, Settings 
} from 'lucide-react';

export default function DocsPage() {
  const sections = [
    { id: "intro", title: "Introduction", icon: <Terminal className="w-4 h-4" /> },
    { id: "install", title: "Installation", icon: <Download className="w-4 h-4" /> },
    { id: "gaming", title: "Gaming & Performance", icon: <Gamepad2 className="w-4 h-4" /> },
    { id: "system", title: "System Optimization", icon: <Cpu className="w-4 h-4" /> },
    { id: "network", title: "Network & GPU", icon: <Zap className="w-4 h-4" /> },
    { id: "licensing", title: "Licensing & Safety", icon: <Shield className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-400">
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row gap-12">
        
        {/* SIDEBAR - Sticky Navigation */}
        <aside className="w-full md:w-72 md:sticky md:top-24 self-start">
          <div className="bg-[#111] border border-red-900/20 rounded-2xl p-6">
            <h3 className="font-black text-white text-xs uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Settings className="w-4 h-4 text-red-600" /> Documentation
            </h3>
            <nav className="flex flex-col gap-1">
              {sections.map((section) => (
                <a 
                  key={section.id}
                  href={`#${section.id}`} 
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold hover:bg-red-600/10 hover:text-red-500 transition-all border border-transparent hover:border-red-600/20"
                >
                  {section.icon}
                  {section.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <div className="flex-grow space-y-20 pb-20">
          
          {/* INTRODUCTION */}
          <section id="intro" className="scroll-mt-24">
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter mb-6">
              BIGLOU'S <span className="text-red-600 underline decoration-red-600/30 underline-offset-8">TWEAKING UTILITY</span>
            </h1>
            <p className="text-lg leading-relaxed text-gray-300">
              BIGLOU'S is a professional-grade Windows optimization suite engineered for 64-bit Windows 10 and 11 systems. 
              Our utility focuses on three core pillars: <strong>Minimum Input Delay</strong>, <strong>Maximum FPS</strong>, and <strong>System Stability</strong>. 
              Whether you are on a low-end laptop or a high-end gaming rig, BIGLOU'S adapts your OS for an elite gaming experience.
            </p>
          </section>

          {/* INSTALLATION */}
          <section id="install" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-xl text-red-500"><Download /></div>
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">Installation Guide</h2>
            </div>
            <div className="grid gap-4">
              <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                <h4 className="font-black text-white mb-2 uppercase text-xs tracking-widest text-red-600">Step 1: Download</h4>
                <p>Download the BIGLOU'S Installer from your dashboard. Our executable is signed and secure.</p>
              </div>
              <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                <h4 className="font-black text-white mb-2 uppercase text-xs tracking-widest text-red-600">Step 2: Security Exclusions</h4>
                <p>Because the utility modifies registry and system scheduling, some anti-virus software may flag it. We recommend adding the software to your exclusion list for uninterrupted performance.</p>
              </div>
              <div className="bg-[#111] p-6 rounded-2xl border border-white/5 border-l-4 border-l-red-600">
                <h4 className="font-black text-white mb-2 uppercase text-xs tracking-widest">⚠️ Critical Requirement</h4>
                <p>The software will prompt you to create a <strong>Windows Restore Point</strong>. We strongly advise you not to skip this step to ensure you can revert any changes instantly.</p>
              </div>
            </div>
          </section>

          {/* GAMING & PERFORMANCE */}
          <section id="gaming" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-xl text-red-500"><Gamepad2 /></div>
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">Gaming & Performance</h2>
            </div>
            <p>Our intelligent algorithms prioritize your active game over any background process.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 bg-[#111] rounded-2xl border border-white/5">
                <h5 className="font-bold text-white mb-2">Intelligent Game Mode</h5>
                <p className="text-sm">Safe process optimization that ensures your CPU cycles are dedicated to your game's engine.</p>
              </div>
              <div className="p-6 bg-[#111] rounded-2xl border border-white/5">
                <h5 className="font-bold text-white mb-2">Input Delay Reduction</h5>
                <p className="text-sm">Custom tweaks for Keyboard, Mouse, and Controllers to achieve the lowest possible response time.</p>
              </div>
              <div className="p-6 bg-[#111] rounded-2xl border border-white/5">
                <h5 className="font-bold text-white mb-2">Game & App Boosters</h5>
                <p className="text-sm">Pre-configured settings to launch your favorite titles with high-priority system status.</p>
              </div>
              <div className="p-6 bg-[#111] rounded-2xl border border-white/5">
                <h5 className="font-bold text-white mb-2">Gameplay Smoothing</h5>
                <p className="text-sm">Reduces micro-stutters by optimizing system interrupts and thread scheduling.</p>
              </div>
            </div>
          </section>

          {/* SYSTEM OPTIMIZATION */}
          <section id="system" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-xl text-red-500"><Cpu /></div>
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">System Optimization</h2>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                <Zap className="text-red-600 flex-shrink-0" />
                <div>
                  <h6 className="font-bold text-white">CPU & RAM Tuning</h6>
                  <p className="text-sm italic">Safe scheduling adjustments and smart memory flushing for zero-waste performance.</p>
                </div>
              </li>
              <li className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                <Monitor className="text-red-600 flex-shrink-0" />
                <div>
                  <h6 className="font-bold text-white">Windows Debloat</h6>
                  <p className="text-sm italic">Removes non-critical background components, apps, and services that drain your resources.</p>
                </div>
              </li>
              <li className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                <Settings className="text-red-600 flex-shrink-0" />
                <div>
                  <h6 className="font-bold text-white">Ultimate Performance Plan</h6>
                  <p className="text-sm italic">Enables the hidden 'Ultimate Performance' power plan to maximize hardware clock speeds.</p>
                </div>
              </li>
            </ul>
          </section>

          {/* NETWORK & GPU */}
          <section id="network" className="scroll-mt-24 space-y-6">
             <div className="flex items-center gap-4">
              <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-xl text-red-500"><Zap /></div>
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">Network & GPU Presets</h2>
            </div>
            <div className="bg-red-600/5 p-8 rounded-3xl border border-red-900/20">
              <h4 className="text-white font-black uppercase mb-4 tracking-tighter italic">Low-Ping Network Stack</h4>
              <p className="mb-6">We provide safe TCP/UDP optimizations and DNS tuning. No "fake 0 ping" gimmicks—just pure latency stability for competitive matches.</p>
              
              <h4 className="text-white font-black uppercase mb-4 tracking-tighter italic">GPU Optimization Presets</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-green-500 font-bold uppercase text-[10px] tracking-widest">NVIDIA Control Panel</span>
                  <p className="text-xs mt-1 italic text-gray-400">Low-latency mode & High-performance power presets.</p>
                </div>
                <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-red-500 font-bold uppercase text-[10px] tracking-widest">AMD Adrenalin Edition</span>
                  <p className="text-xs mt-1 italic text-gray-400">Radeon Anti-Lag & Image Sharpening configurations.</p>
                </div>
              </div>
            </div>
          </section>

          {/* LICENSING & SAFETY */}
          <section id="licensing" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-xl text-red-500"><Shield /></div>
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">Licensing & Safety</h2>
            </div>
            <p>BIGLOU'S uses a secure license key system to manage tiers and prevent unauthorized sharing.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border border-white/5 bg-[#111] rounded-2xl">
                <span className="text-gray-500 font-black uppercase text-xs">Free Version</span>
                <p className="text-sm mt-2 font-bold">Includes basic safe system optimizations with limited performance features.</p>
              </div>
              <div className="p-6 border border-red-600/30 bg-red-600/5 rounded-2xl">
                <span className="text-red-600 font-black uppercase text-xs">Premium (Apex) Tier</span>
                <p className="text-sm mt-2 font-bold text-white">Full access to all advanced optimizations, including Game Mode, Boosters, and Priority Support.</p>
              </div>
            </div>
            <div className="p-6 bg-blue-600/5 border border-blue-600/20 rounded-2xl flex gap-4 items-center">
              <Shield className="text-blue-500 w-12 h-12 flex-shrink-0" />
              <p className="text-sm italic">
                <strong>Anti-Cheat Friendly:</strong> All tweaks are 100% safe for EAC, BattlEye, and Vanguard. We do not use kernel drivers, injections, or any exploits.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}