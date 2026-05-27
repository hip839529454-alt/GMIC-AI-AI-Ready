import { motion } from "motion/react";
import { 
  Route, 
  ArrowRight
} from "lucide-react";

interface MemorySectionProps {
  id?: string;
}

export default function MemorySection({ id = "memory" }: MemorySectionProps) {
  const steps = [
    {
      stepNum: "01",
      title: "Voice, Calls & Workflow Inputs",
      desc: "Field conversations, phone calls, customer requests, and daily service updates captured right as they happen.",
      imageUrl: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-3.1.jpg",
      imageAlt: "A physical equipment technician doing field troubleshooting with client",
      accent: "from-white via-blue-200 to-blue-500"
    },
    {
      stepNum: "02",
      title: "GMIC AI Hardware",
      desc: "Wearable voice devices, phone entry hardware, and custom communication devices capture signals at the source.",
      imageUrl: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-3.2.jpg",
      imageAlt: "GMIC AI Enterprise Voice Terminal",
      accent: "from-white via-blue-200 to-blue-500"
    },
    {
      stepNum: "03",
      title: "App / Cloud / AI Workflow",
      desc: "Captured signals seamlessly connect with mobile apps, cloud tools, CRM databases, or custom AI services.",
      imageUrl: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-3.3.jpg",
      imageAlt: "Phone lines and computer setups",
      accent: "from-white via-blue-200 to-blue-500"
    },
    {
      stepNum: "04",
      title: "Usable Business Records",
      desc: "Teams receive structured notes, follow-up items, workflow evidence, and reusable operational memory.",
      imageUrl: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-3.4.jpg",
      imageAlt: "A desk with notes and pens",
      accent: "from-white via-blue-200 to-blue-500"
    }
  ];

  return (
    <section id={id} className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Background glow styling */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/[0.02] blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-0 left-10 w-96 h-96 bg-cyan-500/[0.01] blur-[120px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Centered Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-4">
            <Route className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>THE OPERATIONAL PATH</span>
          </div>
          
          <h2 className="font-sans font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-5 leading-[1.1] animate-fade-in">
            Capture real-world signals <br />
            <span className="text-gradient-blue font-light">with AI-ready hardware.</span>
          </h2>
          
          <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto animate-fade-in">
            GMIC AI connects physical work environments with AI workflows through practical communication hardware.
          </p>
        </div>

        {/* 4-Step Horizontal Flow Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, idx) => {
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group relative flex flex-col h-full bg-slate-900/20 border border-white/5 hover:border-blue-500/20 rounded-2xl p-5 md:p-6 transition-all duration-300 hover:bg-slate-900/30"
              >
                {/* Step indicator tag - elevated above the image */}
                <div className="flex items-center justify-between mb-3 text-left">
                  <span className="font-mono font-bold text-[10px] tracking-wider text-blue-400 group-hover:text-blue-300 transition-colors">
                    STAGE {item.stepNum}
                  </span>
                </div>

                {/* Aspect Ratio Image with zoom effect */}
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mb-5 bg-slate-950 border border-white/5">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Accent Line in step active phase */}
                  <div className={`absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r ${item.accent} transition-all duration-500`} />
                </div>

                {/* Title */}
                <h4 className="font-sans font-extrabold text-sm md:text-base text-slate-200 group-hover:text-white transition-colors mb-3.5 text-left">
                  {item.title}
                </h4>

                {/* Step Description */}
                <p className="font-sans text-xs md:text-sm text-slate-400 leading-relaxed flex-grow text-left">
                  {item.desc}
                </p>

                {/* Optional Chevron icon pointing to next card (Desktop only layout) */}
                {idx < 3 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3.5 -translate-y-1/2 z-20 items-center justify-center w-7 h-7 bg-slate-950 rounded-full border border-white/5 text-slate-500 group-hover:text-blue-400 transition-all shadow-md">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
        
        {/* Sub-text bottom line */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/40 border border-white/5 shadow-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-sans text-xs text-slate-300 font-semibold">
              The hardware is the entry point between real work and usable AI records.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
