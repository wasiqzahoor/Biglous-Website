import { TrendingUp, Activity, Users, ShieldCheck } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      label: "Average FPS Boost",
      value: "30%",
      sub: "Across Triple-A Titles",
      icon: <TrendingUp className="w-5 h-5 text-red-500" />
    },
    {
      label: "Latency Reduction",
      value: "-15ms",
      sub: "Lower Input Delay",
      icon: <Activity className="w-5 h-5 text-red-500" />
    },
    {
      label: "Active Optimizers",
      value: "15K+",
      sub: "Gamers Worldwide",
      icon: <Users className="w-5 h-5 text-red-500" />
    },
    {
      label: "Anti-Cheat Safe",
      value: "100%",
      sub: "VAC & EAC Compatible",
      icon: <ShieldCheck className="w-5 h-5 text-red-500" />
    }
  ];

  return (
    <section className="py-10 bg-[#0a0a0a] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-red-600 font-black uppercase tracking-[0.4em] text-xs mb-3">Real-World Performance</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white italic tracking-tighter uppercase">
            THE NUMBERS <span className="text-red-600">DON'T LIE</span>
          </h3>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="relative group p-8 bg-gradient-to-b from-[#121212] to-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden hover:border-red-600/30 transition-all duration-300">
              
              {/* Background Glow Effect on Hover */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-red-600/5 blur-[50px] group-hover:bg-red-600/10 transition-all" />

              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-2 bg-white/5 rounded-lg border border-white/5">
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">
                  {stat.value}
                </div>
                <div className="text-sm font-black uppercase text-red-600 tracking-widest mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="mt-12 text-center text-gray-600 text-[10px] uppercase tracking-[0.2em] font-bold">
          *Results may vary based on hardware specifications and Windows build.
        </p>
      </div>
    </section>
  );
}