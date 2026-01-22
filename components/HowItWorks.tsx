"use client";
import { useState } from "react";
import { ArrowRight, Calculator, Sparkles, Undo2, Sun, Zap } from "lucide-react";

const steps = [
  {
    phase: "01. Engagement",
    title: "Value-First Contact",
    description: "Homeowners interact with the SolX Rand-Savings tool. They input their monthly Eskom/Municipal bill to see their potential ROI.",
    icon: "📊"
  },
  {
    phase: "02. Qualification",
    title: "Vetting for Quality",
    description: "The qualifier asks about roof type, phases (Single vs Three), and backup needs. It filters out non-owners and low-budget inquiries.",
    icon: "⚡"
  },
  {
    phase: "03. Conversion",
    title: "Ready-to-Quote Leads",
    description: "You receive a complete lead profile: monthly spend, estimated system size, and loadshedding requirements.",
    icon: "🎯"
  }
];

export function HowItWorks() {
  const [isTesting, setIsTesting] = useState(false);
  const [utilityBill, setUtilityBill] = useState(2500); // Average SA mid-tier bill

  // SA Solar Math Demo:
  // Roughly, a system saves ~90% of a bill over time in SA's high-sun climate
  const annualSavings = Math.round((utilityBill * 12) * 0.90);
  const systemSize = (utilityBill / 350).toFixed(1); // Rough SA kW estimate for current rates

  return (
    <section id="how-it-works" className="scroll-mt-20 py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-action font-mono text-sm tracking-widest uppercase mb-4">The SA Solar Lead Engine</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground">
            From High Bills to <span className="text-action">Grid Independence</span>
          </h3>
          <p className="mt-6 text-foreground/60 max-w-2xl mx-auto text-lg">
            Stop chasing low-quality leads. Our qualifier ensures you only talk to 
            homeowners ready to invest in solar and backup solutions.
          </p>
        </div>

        {/* --- STEPS GRID --- */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="hidden md:block absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-action/30 to-transparent" />
          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-action text-black flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(255,215,0,0.3)] mb-6">
                {step.icon}
              </div>
              <div className="text-action font-mono text-xs uppercase tracking-tighter mb-2">{step.phase}</div>
              <h4 className="text-xl font-bold text-foreground mb-4">{step.title}</h4>
              <p className="text-foreground/70 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* --- SOUTH AFRICAN SOLAR CALCULATOR --- */}
        <div className="mt-20 relative overflow-hidden">
          <div className={`transition-all duration-500 ease-in-out ${isTesting ? 'opacity-0 scale-95 pointer-events-none absolute inset-0' : 'opacity-100 scale-100'}`}>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h4 className="text-2xl font-bold text-foreground">See the SA Solar Qualifier</h4>
                <p className="text-foreground/60">Experience the lead flow that qualifies homeowners based on Rand-savings.</p>
              </div>
              <button 
                onClick={() => setIsTesting(true)}
                className="whitespace-nowrap bg-action hover:bg-action/90 text-black px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105 flex items-center gap-2"
              >
                <Sun size={20} />
                Launch Demo
              </button>
            </div>
          </div>

          <div className={`transition-all duration-500 ease-in-out ${!isTesting ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
            <div className="p-8 md:p-12 rounded-3xl bg-white/5 border border-action/30 backdrop-blur-sm relative">
                <button 
                    onClick={() => setIsTesting(false)}
                    className="absolute top-4 right-6 text-foreground/40 hover:text-action flex items-center gap-1 text-xs uppercase font-mono transition-colors"
                >
                    <Undo2 size={14} /> Close Demo
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="flex items-center gap-2 text-action mb-4">
                            <Zap size={18} />
                            <span className="font-mono text-xs uppercase tracking-widest">Client Experience Demo</span>
                        </div>
                        <h4 className="text-2xl font-bold text-foreground mb-6">Monthly Electricity Bill</h4>
                        <div className="space-y-8">
                            <div>
                                <div className="flex justify-between mb-4">
                                    <span className="text-foreground/60">Current Eskom/Council Spend</span>
                                    <span className="text-action font-bold text-xl">R{utilityBill.toLocaleString()}</span>
                                </div>
                                <input
                                    title="Monthly Electricity Cost" 
                                    type="range" 
                                    min="800" 
                                    max="15000" 
                                    step="100"
                                    value={utilityBill}
                                    onChange={(e) => setUtilityBill(Number(e.target.value))}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-action"
                                />
                                <div className="flex justify-between mt-2 text-[10px] uppercase font-mono text-foreground/30">
                                  <span>R800</span>
                                  <span>R15,000+</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-action/5 border border-action/20 rounded-2xl p-6 flex flex-col items-center text-center">
                        <p className="text-xs uppercase font-mono text-foreground/40 mb-2">Est. Annual Rand Savings</p>
                        <div className="text-6xl font-black text-action mb-4">R{annualSavings.toLocaleString()}</div>
                        <div className="text-foreground/60 text-sm font-medium mb-6 space-y-2">
                           <div className="flex items-center gap-2 justify-center">
                             <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                             Recommended System: ~{systemSize} kW
                           </div>
                           <p className="text-xs italic text-foreground/40 italic">Lead Qualification: Homeowner, Pre-paid/Post-paid vetted</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}