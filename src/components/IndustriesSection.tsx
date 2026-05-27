import { 
  Lightbulb, 
  Hammer, 
  Cpu, 
  ShieldCheck, 
  Sparkles
} from "lucide-react";

interface IndustriesSectionProps {
  id?: string;
}

const PROCESS_STEPS = [
  {
    id: "concept",
    num: "01",
    tag: "CONCEPT & DESIGN",
    title: "Device Concept",
    desc: "Clarify use case, form factor, interaction, and constraints.",
    detailDesc: "An idea transitions into physical reality. We clarify exactly how front-line workers interact with the device—defining microphone placement, acoustic paths, and selecting the optimal form factor.",
    icon: Lightbulb,
    img: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-6.1.jpg",
    signals: ["Ergonomic profile mapping", "Acoustic field simulation", "Power source configuration"]
  },
  {
    id: "prototype",
    num: "02",
    tag: "HARDWARE VALIDATION",
    title: "Prototype Development",
    desc: "Build samples for voice capture, connectivity, buttons, and app interaction.",
    detailDesc: "We build high-fidelity working prototypes to validate the mechanical feel, button feedback, and audio collection performance under noisy operational environments.",
    icon: Hammer,
    img: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-6.2.jpg",
    signals: ["Chassis rapid prototyping", "Audio stream capture tests", "Tactile switch adjustments"]
  },
  {
    id: "firmware",
    num: "03",
    tag: "SOFTWARE EMBEDDED",
    title: "Firmware & Integration",
    desc: "Support BLE / Wi-Fi, app communication, cloud connection, and workflow triggers.",
    detailDesc: "We write robust firmware to manage low-latency BLE/Wi-Fi transmissions, optimize standby battery footprint, and connect to custom application or AI orchestration backends.",
    icon: Cpu,
    img: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-6.3.jpg",
    signals: ["BLE connection stability", "Streaming payload formatting", "Webhook/API event mapping"]
  },
  {
    id: "production",
    num: "04",
    tag: "SCALE READY",
    title: "Production Readiness",
    desc: "Prepare testing, documentation, reliability review, and production planning.",
    detailDesc: "Preparing for volume manufacturing with custom test fixtures, reliable materials supply lines, assembly instructions, and rigorous multi-condition quality assurances.",
    icon: ShieldCheck,
    img: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-6.4.jpg",
    signals: ["Automated assembly validation", "Environmental stress tests", "Production test jigs setup"]
  }
];

export default function IndustriesSection({ id = "industries" }: IndustriesSectionProps) {
  return (
    <section id={id} className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Background aesthetic enhancements */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-blue-600/[0.02] blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[30%] right-[5%] w-[400px] h-[400px] bg-cyan-500/[0.03] blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Module Title Section */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-4">
            <Hammer className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>CO-DEVELOPMENT JOURNEY</span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-5 leading-[1.1] animate-fade-in">
            Development path <br />
            <span className="text-gradient-blue font-light">From prototype to production-ready communication hardware.</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed max-w-2xl">
            GMIC AI supports the practical steps between a device idea and a deployable product.
          </p>
        </div>

        {/* 4-Column Responsive Grid Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={step.id}
                className="group flex flex-col justify-between rounded-3xl border border-white/5 bg-slate-900/15 hover:border-blue-500/35 hover:bg-slate-900/25 transition-all duration-300 p-5 md:p-6 shadow-lg hover:shadow-[0_15px_35px_rgba(59,130,246,0.05)] relative overflow-hidden"
              >
                {/* Floating connector link visual effect */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-[28%] -right-3 w-6 h-[1px] border-t border-dashed border-white/10 z-20 group-hover:border-blue-500/20 transition-colors" />
                )}
                
                <div>
                  {/* High Quality Image Placeholder Container at the top of each item */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/5 mb-5 shadow-inner bg-slate-950/40">
                    <img 
                      src={step.img} 
                      alt={step.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    
                    {/* Phase Number Badge */}
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-950/75 border border-white/10 text-[9px] text-blue-400 font-mono tracking-widest font-bold">
                      PHASE {step.num}
                    </div>
                  </div>

                  {/* Header Tag Description */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/10">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-bold">
                      {step.tag}
                    </span>
                  </div>

                  {/* Title and descriptions kept as requested */}
                  <h3 className="font-sans font-extrabold text-lg text-white tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                    {step.title}
                  </h3>
                  
                  {/* The concise subtitle matches the requested input */}
                  <p className="font-sans text-xs md:text-sm text-slate-400 font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
