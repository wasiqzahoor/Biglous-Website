// app/benchmarks/page.tsx
"use client";
import { Activity, Zap, Crosshair } from 'lucide-react';
import { useBenchmarks } from '../hooks/useBenchmarks';
 
export default function BenchmarksPage() {
  const { activeTier, setActiveTier, currentData } = useBenchmarks();

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-24 px-4 font-sans relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-96 bg-red-600/5 blur-[150px] -z-10" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-red-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4">Laboratory Results</h2>
          <h1 className="text-4xl md:text-7xl font-black text-white italic uppercase tracking-tighter mb-6">
            PERFORMANCE <span className="text-red-600">BENCHMARKS</span>
          </h1>
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest max-w-2xl mx-auto">
            Real-world testing using BIGLOU'S Apex Tier. See the difference our engine makes on both High-End and Budget systems.
          </p>
        </div>

        {/* Toggle Buttons (ViewModel interact) */}
        <div className="flex justify-center gap-4 mb-16">
          <button 
            onClick={() => setActiveTier('high')}
            className={`px-8 py-3 rounded-full font-black uppercase tracking-[0.2em] text-xs transition-all ${activeTier === 'high' ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 'bg-[#111] text-gray-500 border border-white/5 hover:text-white'}`}
          >
            High-End Rig (RTX 4080)
          </button>
          <button 
            onClick={() => setActiveTier('low')}
            className={`px-8 py-3 rounded-full font-black uppercase tracking-[0.2em] text-xs transition-all ${activeTier === 'low' ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 'bg-[#111] text-gray-500 border border-white/5 hover:text-white'}`}
          >
            Budget Rig (GTX 1650)
          </button>
        </div>

        {/* Charts Container */}
        <div className="space-y-8">
          {currentData.map((item, index) => {
            // Logic to calculate bar widths dynamically
            const maxVal = Math.max(item.before, item.after) * 1.2;
            const beforeWidth = (item.before / maxVal) * 100;
            const afterWidth = (item.after / maxVal) * 100;

            return (
              <div key={index} className="bg-[#111] p-6 md:p-8 rounded-[2rem] border border-white/5 relative overflow-hidden group hover:border-red-900/40 transition-colors">
                <div className="flex justify-between items-end mb-6">
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tighter flex items-center gap-2">
                    {item.reverse ? <Crosshair className="text-red-500" /> : <Zap className="text-red-500" />} 
                    {item.game}
                  </h3>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{item.metric}</span>
                </div>

                <div className="space-y-4">
                  {/* Before Bar */}
                  <div>
                    <div className="flex justify-between text-[10px] font-black uppercase text-gray-500 mb-1 tracking-widest">
                      <span>Stock Windows</span>
                      <span>{item.before}</span>
                    </div>
                    <div className="w-full bg-black rounded-full h-3 overflow-hidden border border-white/5">
                      <div className="bg-gray-600 h-full rounded-full transition-all duration-1000" style={{ width: `${beforeWidth}%` }} />
                    </div>
                  </div>

                  {/* After Bar */}
                  <div>
                    <div className="flex justify-between text-[10px] font-black uppercase text-red-500 mb-1 tracking-widest">
                      <span>BIGLOU'S APEX</span>
                      <span className="text-white text-sm">{item.after}</span>
                    </div>
                    <div className="w-full bg-black rounded-full h-4 overflow-hidden border border-red-900/30">
                      {/* Red bar with glow inside */}
                      <div className="bg-red-600 h-full rounded-full transition-all duration-1000 relative" style={{ width: `${afterWidth}%` }}>
                        <div className="absolute top-0 right-0 w-10 h-full bg-white/20 blur-[2px]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}