"use client";
import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Is BigLou's Optimizer safe for Anti-Cheats (EAC/VAC)?",
      answer: "100%. We don't use any kernel-level drivers, DLL injections, or memory modifications that trigger anti-cheats. All our tweaks use official Windows registry and service protocols."
    },
    {
      question: "Which Windows versions are supported?",
      answer: "The utility is fully optimized for 64-bit versions of Windows 10 and Windows 11. We recommend being on the latest Windows build for the best results."
    },
    {
      question: "Can I revert the changes if I don't like them?",
      answer: "Yes. Before applying any tweaks, the software prompts you to create a Windows Restore Point. Additionally, most toggles can be turned OFF to restore default settings."
    },
    {
      question: "How many devices can I use per license?",
      answer: "Each license is tied to a single Hardware ID (HWID). If you need to switch PCs, you can contact support to reset your HWID link."
    },
    {
      question: "Do I need a permanent internet connection?",
      answer: "An internet connection is only required during the initial login and license verification. The actual optimizations work offline."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-red-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4">
            <HelpCircle className="w-4 h-4" /> Got Questions?
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter">
            FREQUENTLY ASKED <span className="text-red-600">QUESTIONS</span>
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl transition-all duration-300 ${
                openIndex === index ? 'border-red-600/50 bg-[#111]' : 'border-white/5 bg-[#0d0d0d] hover:border-white/10'
              }`}
            >
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left outline-none"
              >
                <span className={`text-sm md:text-base font-bold uppercase tracking-tight ${openIndex === index ? 'text-white' : 'text-gray-400'}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-red-600 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-600 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 text-sm text-gray-500 font-medium leading-relaxed border-t border-white/5 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Support CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">
            Still need help? <a href="https://discord.gg/FYuPnyQY" className="text-red-600 hover:underline">Join our Discord</a>
          </p>
        </div>

      </div>
    </section>
  );
}