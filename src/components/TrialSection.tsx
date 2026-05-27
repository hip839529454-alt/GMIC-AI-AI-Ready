import { motion } from "motion/react";
import { ArrowRight, Layers, Sparkles, PhoneCall, Check, Play } from "lucide-react";

interface TrialSectionProps {
  id?: string;
}

export default function TrialSection({ id = "trial-copy" }: TrialSectionProps) {
  const steps = [
    {
      num: "01",
      phase: "Select",
      title: "Choose a Starting Point",
      bullets: [
        "Existing device",
        "Phone entry system",
        "Wearable form",
        "ODM/OEM direction"
      ]
    },
    {
      num: "02",
      phase: "Execute",
      title: "Test the Workflow",
      bullets: [
        "Use the device",
        "In a real work scenario"
      ]
    },
    {
      num: "03",
      phase: "Integrate",
      title: "Review Integration Needs",
      bullets: [
        "App connection",
        "Cloud connection",
        "CRM connection",
        "Reporting connection",
        "AI workflow connection"
      ]
    },
    {
      num: "04",
      phase: "Refine",
      title: "Adjust Before Scaling",
      bullets: [
        "Refine the device",
        "Refine the workflow",
        "Refine the production plan"
      ]
    }
  ];

  return (
    <section id={id} className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/[0.03] blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[5%] left-[5%] w-[320px] h-[320px] bg-cyan-500/[0.02] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-4">
            <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/20 animate-pulse" />
            <span>TRIAL RUNWAY</span>
          </div>
          
          <h2 className="font-sans font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-5 leading-[1.1] animate-fade-in">
            Start with a device trial, <br />
            <span className="text-gradient-blue font-light">not a full rollout.</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Validate the device, workflow, and integration path before larger customization or production.
          </p>
        </div>

        {/* 4-STEP HORIZONTAL PROCESS TIMELINE */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-8 justify-center lg:justify-start">
            <Layers className="w-4 h-4 text-blue-400" />
            <span className="font-mono text-[10px] text-slate-500 tracking-wider uppercase">
              Implementation Runway // 4-Step Validation Path
            </span>
          </div>

          <div className="relative">
            {/* Horizontal Line connector decoration running behind elements (visible on lg+) */}
            <div className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -translate-y-1/2 pointer-events-none hidden lg:block" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {steps.map((step, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="group relative glass-panel p-6 rounded-2xl border border-white/5 bg-slate-900/10 hover:border-blue-500/25 hover:bg-slate-900/20 transition-all duration-300 flex flex-col justify-between min-h-[220px]"
                >
                  <div>
                    {/* Top Row with status step index */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-black text-blue-100 bg-blue-500/10 border border-blue-500/15 px-3 py-1 rounded-full">
                        {step.num}
                      </span>
                      <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest bg-white/[0.03] px-2 py-0.5 rounded border border-white/5">
                        {step.phase}
                      </span>
                    </div>

                    <h4 className="font-sans font-extrabold text-base md:text-lg text-white group-hover:text-blue-400 transition-colors leading-snug mb-2">
                      {step.title}
                    </h4>
                    
                    <ul className="mt-3 space-y-1.5 text-slate-450 text-xs sm:text-sm font-sans list-none">
                      {step.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex items-start gap-1.5">
                          <span className="text-blue-500 font-bold shrink-0 mt-0.5">•</span>
                          <span className="text-slate-300 group-hover:text-white transition-colors duration-200">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Flow Arrow Indicator pointing to next step on Desktop (lg+) */}
                  {idx < steps.length - 1 && (
                    <div className="absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 bg-slate-950 p-1 border border-white/5 rounded-full text-slate-500 group-hover:text-blue-400 group-hover:border-blue-500/20 transition-colors hidden lg:flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive CTA Block matching the CTA requirement */}
        <div className="mt-4 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-7xl p-8 md:p-10 rounded-3xl border border-blue-500/10 hover:border-blue-500/20 bg-gradient-to-br from-blue-950/20 via-slate-900/25 to-slate-950/40 backdrop-blur-md grid grid-cols-1 lg:grid-cols-12 gap-8 relative overflow-hidden group shadow-2xl"
          >
            {/* Background elements */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/[0.02] filter blur-3xl pointer-events-none rounded-full" />
            
            {/* Left Column (Content & Action) - 4 cols */}
            <div className="lg:col-span-4 flex flex-col justify-between text-left h-full">
              <div>
                <span className="font-mono text-[10px] text-blue-400 tracking-wider font-bold uppercase block mb-2">
                  TAKE THE FIRST STEP
                </span>
                <h4 className="font-sans font-extrabold text-xl md:text-3xl text-white tracking-tight leading-tight">
                  Ready to evaluate custom hardware for your team?
                </h4>
                <p className="font-sans text-sm text-slate-400 leading-relaxed mt-3 max-w-md">
                  We design, configure, and ship customizable trial equipment configured specifically for your real-world workflows.
                </p>
              </div>

              <div className="mt-8">
                <a 
                  href="#contact" 
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-sans text-sm font-bold transition-all duration-300 shadow-xl shadow-blue-500/15 hover:shadow-blue-500/25 hover:-translate-y-0.5"
                >
                  <span>Plan a Device Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Middle Column (What a pilot can produce) - 4 cols */}
            <div className="lg:col-span-4 p-5 md:p-6 rounded-2xl border border-white/5 bg-slate-950/60 backdrop-blur-sm flex flex-col justify-center">
              <span className="font-mono text-[9px] text-cyan-400 tracking-wider font-bold uppercase block mb-3">
                DELIVERABLES
              </span>
              <h5 className="font-sans font-bold text-white text-base md:text-lg tracking-tight mb-4">
                What a pilot can produce:
              </h5>
              
              <ul className="space-y-3 font-sans text-xs md:text-sm text-slate-300">
                {[
                  "Device brief",
                  "Workflow map",
                  "Integration notes",
                  "Pilot findings",
                  "Scale-up recommendation"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2.5">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="font-medium tracking-wide">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column (Product/Trial Image) - 4 cols */}
            <div className="lg:col-span-4 relative h-full min-h-[220px] rounded-2xl overflow-hidden border border-white/5 bg-slate-950/60 backdrop-blur-sm self-stretch">
              <img
                src="https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-7.1.jpg"
                alt="GMIC AI customizable hardware pilot device"
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
