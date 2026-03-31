import { Zap, Gamepad2, Cpu, ShieldCheck } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: "FPS Maximizer",
      description: "Advanced registry and kernel tweaks to ensure your GPU is never bottlenecked by Windows processes.",
      icon: <Gamepad2 className="w-8 h-8 text-red-500" />
    },
    {
      title: "Input Lag Reduction",
      description: "Optimizes USB polling rates and HID device interrupts for the fastest possible response time.",
      icon: <Zap className="w-8 h-8 text-red-500" />
    },
    {
      title: "Intelligent RAM",
      description: "Our 'Windows Ascension' mode flushes non-essential services to free up maximum system memory.",
      icon: <Cpu className="w-8 h-8 text-red-500" />
    },
    {
      title: "Kernel Safety",
      description: "All optimizations are reversible. We use safe system calls that don't trigger anti-cheats.",
      icon: <ShieldCheck className="w-8 h-8 text-red-500" />
    }
  ];

  return (
    <section className="py-6 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div className="max-w-xl">
            <h2 className="text-red-600 font-black uppercase tracking-[0.3em] text-sm mb-4">Core Technology</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">BUILT FOR THE <br/> ELITE GAMER</h3>
          </div>
          <p className="text-gray-500 max-w-sm font-medium">
            BigLou's Optimizer isn't just a tool; it's a complete system overhaul for maximum competitive advantage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="p-8 bg-[#121212] border border-white/5 rounded-3xl hover:border-red-600/50 transition-all duration-500 hover:-translate-y-2 group">
              <div className="mb-6 p-3 bg-red-600/5 rounded-2xl w-fit group-hover:bg-red-600/20 transition-colors">
                {feature.icon}
              </div>
              <h4 className="text-xl font-black text-white mb-3 uppercase italic tracking-tighter">
                {feature.title}
              </h4>
              <p className="text-gray-500 leading-relaxed text-sm font-medium">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}