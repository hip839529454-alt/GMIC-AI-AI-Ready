import { Sparkles, Building2, Factory } from "lucide-react";
import { COMPANY_STATS } from "../data";

interface AboutUsProps {
  id?: string;
}

export default function AboutUs({ id = "about" }: AboutUsProps) {
  return (
    <section id={id} className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Background orbs */}
      <div className="absolute top-[25%] left-[25%] w-[380px] h-[380px] bg-blue-600/[0.03] blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[20%] right-[15%] w-[250px] h-[250px] bg-blue-500/[0.02] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Module Title */}
        <div className="text-center md:text-left max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-4">
            <Building2 className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>COMPANY FOUNDATION // R&D + MANUFACTURING</span>
          </div>
          <h2 className="font-sans font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-4 leading-tight">
            Built on Product Experience,<br />
            <span className="text-gradient-blue font-light">Engineered for Scalable Delivery</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed max-w-2xl">
            Behind every GMIC AI product is a complete development and delivery foundation — from acoustic design and embedded engineering to software integration, testing, assembly, and scalable manufacturing.
          </p>
        </div>

        {/* Floating statistics panel (Bento grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {COMPANY_STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className="glass-panel rounded-2xl p-6.5 flex flex-col justify-between min-h-[180px] hover:border-blue-500/20 transition-all duration-300 group"
            >
              <div>
                <span className="block font-mono text-2xl sm:text-3xl font-black text-white tracking-tight whitespace-nowrap group-hover:text-blue-400 transition-colors">
                  {stat.value}
                </span>
                <span className="block font-sans text-xs font-bold text-slate-200 mt-2 tracking-wide uppercase">
                  {stat.label}
                </span>
              </div>
              <p className="font-sans text-xs text-slate-400 mt-4 leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Industrial Facilities & R&D Lab Showcase */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-6">
            <Factory className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>R&D AND MANUFACTURING FACILITIES // GLOBAL BASES</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900/10 hover:border-blue-500/20 transition-all duration-300 aspect-[16/10]">
              <img 
                src="https://hearit.ai/wp-content/uploads/2026/05/GS1.jpg" 
                alt="Acoustic Testing Chamber" 
                className="w-full h-full object-cover transition-all duration-500 ease-in-out scale-100 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900/10 hover:border-blue-500/20 transition-all duration-300 aspect-[16/10]">
              <img 
                src="https://hearit.ai/wp-content/uploads/2026/05/GS2.jpg" 
                alt="SMT Micro-Assembly" 
                className="w-full h-full object-cover transition-all duration-500 ease-in-out scale-100 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900/10 hover:border-blue-500/20 transition-all duration-300 aspect-[16/10]">
              <img 
                src="https://hearit.ai/wp-content/uploads/2026/05/GS3.jpg" 
                alt="Embedded Algorithm Calibration" 
                className="w-full h-full object-cover transition-all duration-500 ease-in-out scale-100 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
