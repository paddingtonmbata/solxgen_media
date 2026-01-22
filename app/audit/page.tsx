"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, CheckCircle2, PartyPopper } from "lucide-react";

export default function AuditPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false); // New state for success
  const totalSteps = 3;

  const [formData, setFormData] = useState({
    visitors: "0 - 5,000",
    method: "",
    goal: "",
    email: ""
  });

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    // Simulate API call
    console.log("Final Audit Data:", formData);
    
    // Smooth transition to success state
    setSubmitted(true);
  };

  // SUCCESS UI
  if (submitted) {
    return (
      <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-action/5 blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 max-w-lg animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-action/10 border border-action/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(255,215,0,0.1)]">
            <CheckCircle2 className="text-action w-10 h-10" />
          </div>
          
          <h1 className="text-4xl font-bold mb-4">Audit Requested</h1>
          <p className="text-xl text-foreground/80 mb-6">
            Thank you for trusting SolX.
          </p>
          <p className="text-foreground/60 leading-relaxed mb-10">
            We have received your details. Our team is currently analyzing your inputs—you will receive a custom email breakdown at <span className="text-action font-medium">{formData.email}</span> shortly. We can proceed with your strategy from there.
          </p>
          
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:border-action/50 px-8 py-4 rounded-xl font-bold transition-all"
          >
            Return to Dashboard
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 py-20">
      {/* Background Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-action/5 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-2xl relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Lead Quality Audit</h1>
          <p className="text-foreground/60">Complete this 60-second assessment...</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between text-xs font-mono mb-2 uppercase tracking-widest text-action">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-action transition-all duration-500 ease-out" 
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-sm">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6">Tell us about your current traffic</h2>
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm font-medium text-foreground/60 mb-2 block">Monthly Website Visitors</span>
                  <select 
                    value={formData.visitors}
                    onChange={(e) => setFormData({...formData, visitors: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-action outline-none transition-colors"
                  >
                    <option className="bg-[#1A1A1A]">0 - 5,000</option>
                    <option className="bg-[#1A1A1A]">5,000 - 20,000</option>
                    <option className="bg-[#1A1A1A]">20,000 - 100,000</option>
                    <option className="bg-[#1A1A1A]">100,000+</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-foreground/60 mb-2 block">Current Lead Generation Method</span>
                  <input 
                    type="text" 
                    value={formData.method}
                    onChange={(e) => setFormData({...formData, method: e.target.value})}
                    placeholder="e.g. Standard Contact Form..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-action outline-none transition-colors"
                  />
                </label>
              </div>
            </div>
          )}

          {/* STEP 2 - Selection Logic Fixed */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6">Lead Qualification Goals</h2>
              <div className="grid grid-cols-1 gap-4">
                {[
                  "I need higher quality leads",
                  "I need to automate my vetting",
                  "I need more leads in general",
                  "I want to lower my CPL"
                ].map((option) => (
                  <button 
                    key={option}
                    type="button"
                    onClick={() => setFormData({...formData, goal: option})}
                    className={`w-full text-left p-4 rounded-xl border transition-all group flex justify-between items-center ${
                      formData.goal === option 
                        ? "border-action bg-action/5" 
                        : "border-white/10 bg-white/5 hover:border-action/50 hover:bg-action/5"
                    }`}
                  >
                    <span className={formData.goal === option ? "text-action" : "text-foreground"}>
                        {option}
                    </span>
                    <div className={`w-5 h-5 rounded-full border transition-colors ${
                      formData.goal === option ? "border-action bg-action/20" : "border-white/20 group-hover:border-action"
                    }`}>
                        {formData.goal === option && <div className="w-2 h-2 bg-action rounded-full m-1" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-2">Final Step: Secure Your Results</h2>
              <p className="text-foreground/60 mb-8">Where should we send your custom lead-generation audit?</p>
              <div className="space-y-4">
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Business Email Address" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-action outline-none transition-colors"
                />
                <div className="flex items-start gap-3 p-4 bg-action/5 rounded-xl border border-action/20">
                  <CheckCircle2 className="text-action shrink-0" size={20} />
                  <p className="text-xs text-foreground/80">By clicking submit...</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-12">
            {step > 1 && (
              <button onClick={prevStep} className="flex items-center gap-2 text-foreground/60 hover:text-foreground font-bold px-4 py-2">
                <ChevronLeft size={20} /> Back
              </button>
            )}
            <button 
              onClick={step === totalSteps ? handleSubmit : nextStep}
              className="ml-auto bg-action text-black px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform"
            >
              {step === totalSteps ? "Send My Audit" : "Continue"}
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <Link href="/" className="block text-center mt-8 text-foreground/40 hover:text-action text-sm transition-colors">
          ← Return to Home
        </Link>
      </div>
    </main>
  );
}