import { motion } from "motion/react";
import { 
  AlertCircle, 
  PhoneOff, 
  MessageSquareOff, 
  BrainCircuit, 
  Layers,
  ArrowRight
} from "lucide-react";

interface ProblemSectionProps {
  id?: string;
  onActionClick?: () => void;
}

export default function ProblemSection({ id = "problem", onActionClick }: ProblemSectionProps) {
  const problems = [
    {
      title: "Field Voice Gets Missed",
      desc: "Important details are spoken on-site, but not recorded clearly.",
      icon: MessageSquareOff,
      iconColor: "text-rose-400",
      iconBg: "bg-rose-950/20 border-rose-500/10",
      imageUrl: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-2.1-1.jpg",
      imageAlt: "A physical equipment technician doing field troubleshooting with client"
    },
    {
      title: "Calls Stay Disconnected",
      desc: "Phone conversations often remain separate from workflow records.",
      icon: PhoneOff,
      iconColor: "text-amber-400",
      iconBg: "bg-amber-950/20 border-amber-500/10",
      imageUrl: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-2.2-1.jpg",
      imageAlt: "Ringing workspace phone on desk representing busy staff or missed lead"
    },
    {
      title: "Workflow Details Disappear",
      desc: "Small updates, exceptions, and follow-ups are easy to forget after the work is done.",
      icon: Layers,
      iconColor: "text-blue-400",
      iconBg: "bg-blue-950/20 border-blue-500/10",
      imageUrl: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-2.3-1.jpg",
      imageAlt: "Notebook, pencil, sticky notes workspace indicating manual records"
    }
  ];

  return (
    <section id={id} className="py-20 px-4 md:px-8 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Subtle light glow effects */}
      <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-blue-500/[0.01] blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[10%] right-[20%] w-[380px] h-[380px] bg-amber-500/[0.01] blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Module Header Section */}
        <div className="text-center md:text-left max-w-3xl mb-14 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-4">
            <AlertCircle className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>THE BUSINESS PROBLEM</span>
          </div>
          
          <h2 className="font-sans font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-4 leading-tight">
            Real Work Signals <br />
            <span className="text-gradient-blue font-light">Are Easy to Lose.</span>
          </h2>

          <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed max-w-2xl">
            Customer needs, service details, field notes, and workflow updates often happen in conversations — but most of them never reach the systems teams rely on.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((prob, idx) => {
            const Icon = prob.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between h-full group"
              >
                <div>
                  {/* Card Icon & Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl border shrink-0 ${prob.iconBg} ${prob.iconColor}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-sans font-bold text-[16px] text-white group-hover:text-blue-400 transition-colors">
                        {prob.title}
                      </h4>
                    </div>
                    <span className="font-mono text-[10px] text-slate-600 group-hover:text-blue-400/50 transition-colors">
                      [0{idx + 1}]
                    </span>
                  </div>

                  {/* English business copy - clean 2 lines */}
                  <p className="font-sans text-xs md:text-sm text-slate-400 leading-relaxed mb-4">
                    {prob.desc}
                  </p>
                </div>

                {/* Highly structured mockup image visual */}
                <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-[4/3] w-full bg-slate-950 mt-auto">
                  <img
                    src={prob.imageUrl}
                    alt={prob.imageAlt}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 animate-fade-in"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic connection callout */}
        <div className="mt-12 p-5 rounded-xl border border-white/5 bg-slate-900/15 backdrop-blur-sm flex items-center justify-center gap-3 max-w-4xl mx-auto">
          <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 animate-pulse" />
          <p className="font-sans text-xs text-slate-300 leading-relaxed text-center">
            GMIC AI helps companies capture these signals at the hardware layer — before they disappear.
          </p>
        </div>

      </div>
    </section>
  );
}
