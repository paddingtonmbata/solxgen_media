import Hero from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { CheckCircle, BarChart3, ShieldCheck, Zap } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Link from "next/link";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Home() {
  return (
    <main className="bg-solx-charcoal min-h-screen text-white">
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. THE PROBLEM (Pain Point Section) */}
      <section className="py-24 bg-black/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Stop Paying for <span className="text-action">"Empty Inquiries"</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Most solar marketing agencies flood your inbox with leads who can't afford a battery. 
              We solve the quality crisis by pre-vetting every prospect before they hit your CRM.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Financial Filtering", 
                desc: "We verify monthly spend (R3,500+) so your team only works high-margin projects.",
                icon: <BarChart3 className="text-action" />
              },
              { 
                title: "Property Verification", 
                desc: "Only confirmed residential or commercial property owners enter our funnel.",
                icon: <ShieldCheck className="text-action" />
              },
              { 
                title: "Instant Delivery", 
                desc: "Speed to lead is vital. Our Next.js engine pushes leads to you in < 5 seconds.",
                icon: <Zap className="text-action" />
              },
            ].map((item, i) => (
              <div key={i} className="p-8 border border-white/10 rounded-2xl bg-white/5 hover:border-solx-gold/50 transition-colors">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quality" className="py-24 bg-background scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-action font-mono text-sm tracking-widest uppercase mb-4">Lead Quality</h2>
              <h3 className="text-4xl font-bold text-foreground mb-6">
                Stop Paying for <span className="opacity-50 line-through">Contact Info</span>. <br />
                Start Buying <span className="text-action">Intent</span>.
              </h3>
              <p className="text-foreground/60 text-lg mb-8">
                Most agencies count a name and email as a "lead." We don't. Our multi-step 
                calculators filter out users based on budget, timeline, and technical fit 
                before you ever see their name.
              </p>
              <ul className="space-y-4">
                {['90% Higher Appointment Rates', 'Zero Manual Vetting Required', 'Rich Prospect Profiles'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground font-medium">
                    <div className="w-5 h-5 rounded-full bg-action/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-action" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
  
            {/* Visual Comparison Card */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <span className="bg-action/10 text-action text-xs font-bold px-3 py-1 rounded-full uppercase">SolX Standard</span>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-6">What you receive:</h4>
              <div className="space-y-4">
                {[
                  { label: "Lead Score", value: "9.8/10", width: "w-[98%]" },
                  { label: "Purchase Intent", value: "High", width: "w-[92%]" },
                  { label: "Budget Verified", value: "R70k+", width: "w-[85%]" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-foreground/60">{stat.label}</span>
                      <span className="text-action font-mono">{stat.value}</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className={cn("h-full bg-action", stat.width)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />

      {/* 3. THE "PERFECT LEAD" PREVIEW (B2B Authority) */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for Cape Town's <br/>Top 1% Installers</h2>
            <ul className="space-y-4">
              {[
                "Targeted exclusively at Constantia, Durbanville & Atlantic Seaboard",
                "POPIA-compliant data handling protocols",
                "Custom ROI calculators for your specific brand partners",
                "Detailed municipal 'Cash for Power' earning estimates"
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-action shrink-0 mt-1" size={20} />
                  <span className="text-gray-300">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Visual Lead Profile Mockup */}
          <div className="flex-1 w-full max-w-md p-6 rounded-2xl bg-gradient-to-br from-solx-slate to-black border border-action/20 shadow-2xl">
             <div className="mb-4 flex justify-between items-center">
                <span className="text-xs font-bold text-action uppercase">Sample Lead Profile</span>
                <span className="text-[10px] text-gray-500 italic">5 Minutes Ago</span>
             </div>
             <div className="space-y-3">
                <div className="h-4 w-1/2 bg-white/10 rounded"></div>
                <div className="h-4 w-3/4 bg-white/10 rounded"></div>
                <hr className="border-white/5 my-4" />
                <div className="flex justify-between text-sm">
                   <span className="text-gray-400">Monthly Bill:</span>
                   <span className="text-action font-bold">R4,800.00</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-gray-400">Location:</span>
                   <span className="text-white">Bishopscourt</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-gray-400">Owner:</span>
                   <span className="text-green-400">Verified ✅</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. FINAL CALL TO ACTION */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6 bg-action p-12 rounded-3xl">
          <h2 className="text-background text-4xl font-black mb-4">Ready to Own Your Market?</h2>
          <p className="text-baackground/80 text-lg mb-8 max-w-xl mx-auto font-medium">
            We are only taking on 2 new agency partners in the Western Cape for Q1 2026.
          </p>
          <button className="bg-background text-white font-bold py-4 px-10 rounded-xl hover:scale-105 transition-transform shadow-xl">
            <Link href="/audit">
                Book Capacity Audit
            </Link>
            
          </button>
        </div>
      </section>
    </main>
  );
}