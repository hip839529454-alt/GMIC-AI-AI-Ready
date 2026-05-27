import { motion } from "motion/react";
import { Sparkles, ArrowDown, ChevronRight, Cpu, Layers, Disc } from "lucide-react";

interface HeroSectionProps {
  onExploreProducts: () => void;
  onOpenCustomizer: () => void;
}

export default function HeroSection({ onExploreProducts, onOpenCustomizer }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-28 px-4 md:px-8 bg-slate-950 overflow-hidden">
      {/* Cyber Grid Pattern & Radial Ambient Lights */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-blue-600/10 blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[20%] right-[15%] w-[450px] h-[450px] bg-indigo-500/10 blur-[150px] pointer-events-none rounded-full animate-tech-pulse" />

      {/* Decorative floating line elements (technical borders) */}
      <div className="absolute left-6 top-1/3 bottom-12 w-[1px] bg-gradient-to-b from-blue-500/25 via-transparent to-transparent hidden xl:block" />
      <div className="absolute right-6 top-1/3 bottom-12 w-[1px] bg-gradient-to-b from-blue-500/25 via-transparent to-transparent hidden xl:block" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT COLUMN: Highly refined elegant display typography */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Animated release tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-6"
          >
            <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>AI-READY VOICE HARDWARE // ODM/OEM PARTNER</span>
          </motion.div>

          {/* Premium Luxury Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight mb-6"
          >
            AI-ready <br />
            communication hardware <br />
            <span className="text-gradient-blue font-light">for real-world operations.</span>
          </motion.h1>

          {/* Minimalist Subheading description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-slate-300 leading-relaxed max-w-xl mb-8"
          >
            GMIC AI helps companies capture voice, calls, and workflow signals through practical communication hardware — from device trial and pilot validation to ODM/OEM production.
          </motion.p>

          {/* Core Interactive Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onExploreProducts}
              id="hero-explore-btn"
              className="px-8 py-4 rounded-full font-sans text-xs font-semibold uppercase tracking-wider text-slate-950 bg-white hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-[0_4px_15px_rgba(255,255,255,0.12)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.35)] cursor-pointer text-center flex items-center justify-center gap-1.5"
            >
              <span>Explore a Device Trial</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenCustomizer}
              id="hero-custom-btn"
              className="px-8 py-4 rounded-full font-sans text-xs font-semibold tracking-wider text-slate-300 border border-white/10 hover:border-blue-400 hover:text-white hover:bg-blue-900/10 transition-all duration-300 cursor-pointer text-center"
            >
              Discuss ODM/OEM Needs
            </button>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Glassmorphic bento-styled features panel (Visual Masterpiece) */}
        <div className="lg:col-span-5 relative">
          
          {/* Animated decorative orb */}
          <motion.div 
            className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-blue-500/10 border border-blue-500/20"
            animate={{ scale: [1, 1.15, 1], rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col gap-5 border-white/5"
          >
            {/* Identity element placed above the image */}
            <div>
              <span className="font-mono text-[9px] text-blue-400 tracking-widest uppercase">MIC SERIES // COMMUNICATION DEVICE</span>
              <h4 className="font-sans font-bold text-lg text-white mt-1">HA-MIC06 Smart Voice Terminal</h4>
            </div>

            {/* Single Product Terminal Showcase Image */}
            <div className="group relative rounded-2xl border border-white/5 bg-slate-950/50 aspect-[16/11]">
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <img 
                  src="https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-1.jpg" 
                  alt="GMIC AI Enterprise Voice Terminal" 
                  className="w-full h-full object-cover transition-all duration-700 ease-in-out scale-100 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Badge Left: App Connection */}
              <motion.div 
                className="absolute -left-5 top-1/3 -translate-y-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.5)] text-[10px] text-blue-300 font-mono tracking-wide"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shrink-0" />
                <span>App Connection</span>
              </motion.div>

              {/* Floating Badge Right: Cloud Connection */}
              <motion.div 
                className="absolute -right-5 bottom-1/3 translate-y-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.5)] text-[10px] text-cyan-300 font-mono tracking-wide"
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shrink-0" />
                <span>Cloud Connection</span>
              </motion.div>
            </div>

            {/* Specifications & launch status placed below the image */}
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="border border-white/10 px-2 py-0.5 rounded bg-slate-900/40">Hardware + Software</span>
              <span className="text-blue-400 font-semibold tracking-wider">READY FOR PILOT</span>
            </div>

          </motion.div>

        </div>

      </div>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 mt-12 md:mt-16 w-full max-w-5xl mx-auto flex flex-row flex-nowrap items-center justify-start md:justify-center gap-x-3 sm:gap-x-4 md:gap-x-6 px-4 overflow-x-auto scrollbar-none whitespace-nowrap"
      >
        {[
          "Integrated",
          "Trial Ready",
          "ODM/OEM",
          "Production Ready"
        ].map((badge, idx) => (
          <div 
            key={idx} 
            className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/5 bg-slate-900/30 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-[1.02] hover:border-blue-500/20 shrink-0"
          >
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-400 font-bold shrink-0">
              ✓
            </span>
            <span className="font-sans text-[10px] md:text-xs font-semibold text-slate-300 tracking-wide uppercase">
              {badge}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Floating Scroll Indicator arrow */}
      <div 
        onClick={onExploreProducts}
        className="absolute bottom-6 mx-auto cursor-pointer flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity"
      >
        <span className="font-sans text-xs md:text-sm text-slate-300 font-medium tracking-wide">
          Start with a device, validate the workflow, then scale what works.
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-blue-400" />
        </motion.div>
      </div>
    </section>
  );
}
