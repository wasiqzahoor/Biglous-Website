'use client';
import Link from 'next/link';
import Image from 'next/image'; 
import { Rocket, Download, ChevronRight } from 'lucide-react';

export default function Hero(
) {
  const handleDownload = () => {
    // Direct API route ko hit karein, browser download khud handle kar lega
    window.location.href = '/api/download';
};
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0a0a0a] pt-10">
      {/* Red Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-red-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[20%] w-[400px] h-[400px] rounded-full bg-red-900/10 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/5 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-red-500 mb-8 animate-pulse">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          Version 2.0 Live
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 uppercase italic">
          Dominate Your <br />
          <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">Competition</span>
        </h1>

        <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl font-medium leading-relaxed mb-12">
          The ultimate Windows tweaking utility designed for competitive gamers. 
          Zero bloat. Maximum frames. Minimum delay.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
           
          <button
  onClick={handleDownload}
  className="group relative px-10 py-5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-black text-lg transition-all shadow-[0_0_30px_rgba(220,38,38,0.3)] flex items-center gap-3"
>
  <Download className="w-6 h-6 group-hover:animate-bounce" />
  DOWNLOAD NOW
</button>
          
          <Link href="/pricing" className="group flex items-center gap-2 text-white font-bold tracking-widest text-sm hover:text-red-500 transition-colors">
            VIEW PREMIUM TIERS
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Dashboard Mockup Preview */}
        <div className="mt-20 relative px-2 md:px-4 max-w-5xl mx-auto group">
          {/* Outer Glow */}
          <div className="absolute inset-0 bg-red-600/20 blur-[100px] -z-10 h-full w-full opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
          
          <div className="rounded-2xl border border-white/10 bg-[#121212]/50 backdrop-blur-xl p-2 shadow-2xl transform transition-transform duration-700 hover:scale-[1.01]">
             <div className="rounded-xl border border-white/5 overflow-hidden relative aspect-video shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                {/* Actual Image */}
                <Image 
                  src="/Homes.png" 
                  alt="Biglou's Optimizer Dashboard" 
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Subtle Overlay to match theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
             </div>
          </div>

          {/* Decorative Elements around the image */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-red-600/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-red-600/20 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
}