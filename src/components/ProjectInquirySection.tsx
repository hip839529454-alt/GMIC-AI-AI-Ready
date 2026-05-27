import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Check,
  ArrowRight,
  X,
  Send,
  Loader2,
  Building2,
  Mail,
  User,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  ClipboardList
} from "lucide-react";

interface ProjectInquirySectionProps {
  id?: string;
}

type ProjectType = "device-trial" | "pilot" | "odm-oem";

interface Pathway {
  id: ProjectType;
  title: string;
  subtitle: string;
  desc: string;
  badge: string;
  ctaLabel: string;
}

export default function ProjectInquirySection({ id = "contact" }: ProjectInquirySectionProps) {
  const [projectType, setProjectType] = useState<ProjectType>("device-trial");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPathway, setSelectedPathway] = useState<Pathway | null>(null);
  
  // Form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

  const pathways: Pathway[] = [
    {
      id: "device-trial",
      title: "Device Trial",
      subtitle: "TEST HARDWARE DIRECTLY",
      desc: "Validate a real workflow with an existing MIC Series, Telalive, or wearable communication device.",
      badge: "Quick Start",
      ctaLabel: "Ask About Device Trial"
    },
    {
      id: "pilot",
      title: "Controlled Pilot",
      subtitle: "CONTROLLED WORKFLOW VALIDATION",
      desc: "Test voice capture, phone entry, app connection, or workflow recording in one focused business scenario.",
      badge: "Most Popular",
      ctaLabel: "Discuss a Pilot"
    },
    {
      id: "odm-oem",
      title: "ODM/OEM Project",
      subtitle: "BESPOKE HARDWARE R&D",
      desc: "Review custom hardware, firmware, connectivity, private label, or production-ready development needs.",
      badge: "Full Custom",
      ctaLabel: "Talk About ODM/OEM"
    }
  ];

  const handleOpenModal = (path: Pathway) => {
    setSelectedPathway(path);
    setIsModalOpen(true);
    setFormState("idle");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Clear inputs after exit transition
    setTimeout(() => {
      setFullName("");
      setEmail("");
      setCompany("");
      setMessage("");
    }, 300);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setFormState("submitting");
    
    // High-fidelity transit telemetry simulation
    setTimeout(() => {
      setFormState("success");
    }, 1800);
  };

  return (
    <section id={id} className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Structural background aesthetics */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/[0.03] blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[2%] left-[10%] w-[380px] h-[380px] bg-cyan-500/[0.02] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-4">
            <ClipboardList className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>PROJECT PLAN OPTIONS</span>
          </div>
          
          <h2 className="font-sans font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-5 leading-[1.1] animate-fade-in">
            Start with a simple <br />
            <span className="text-gradient-blue font-light">hardware conversation.</span>
          </h2>

          <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed mt-6">
            Tell us your device idea, workflow challenge, or target use case. We can help you choose the right path: device trial, controlled pilot, or ODM/OEM development.
          </p>
        </div>

        {/* 3 Entry Path Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pathways.map((path) => {
            const isSelected = projectType === path.id;
            return (
              <div
                key={path.id}
                onClick={() => setProjectType(path.id)}
                className={`text-left p-6 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between min-h-[300px] cursor-pointer ${
                  isSelected 
                    ? "bg-slate-900 border-blue-500/45 shadow-[0_0_20px_rgba(59,130,246,0.12)]" 
                    : "bg-slate-900/10 border-white/5 hover:border-white/10 hover:bg-slate-900/25"
                }`}
              >
                {/* Floating selection indicator */}
                <div className={`absolute top-4 right-4 px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold tracking-widest transition-all ${
                  isSelected 
                    ? "bg-blue-500 text-white shadow-sm" 
                    : "bg-white/[0.02] text-slate-500 border border-white/5 group-hover:text-slate-400"
                }`}>
                  {path.badge}
                </div>

                <div className="pt-2">
                  <span className="font-mono text-[9px] text-blue-400 font-bold uppercase tracking-widest block mb-2">
                    {path.subtitle}
                  </span>
                  <h3 className="font-sans font-extrabold text-base md:text-lg text-white mb-2 flex items-center gap-2">
                    {path.title}
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-slate-400 leading-relaxed">
                    {path.desc}
                  </p>
                </div>

                {/* Sub-elements inside selected card */}
                <div className="w-full mt-4">
                  {/* Dynamic CTA Button inside selected card */}
                  <div className="h-14 flex items-center">
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="w-full"
                        >
                          <button
                            onClick={(e) => {
                              e.stopPropagation(); // Stop background card select
                              handleOpenModal(path);
                            }}
                            className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-sans font-bold text-xs tracking-wide flex items-center justify-center gap-2 transition-all shadow-[0_4px_12px_rgba(59,130,246,0.25)] hover:shadow-[0_4px_20px_rgba(59,130,246,0.4)] cursor-pointer"
                          >
                            <span>{path.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-4 border-t border-white/5 w-full flex items-center justify-between">
                    <span className="font-mono text-[8px] text-slate-500 tracking-wider">
                      {isSelected ? "ACTIVE SELECTION" : "CLICK TO CHOOSE PATH"}
                    </span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected ? "bg-blue-500 border-blue-400 text-white" : "border-white/10 text-transparent"
                    }`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Workflows / Hard Reality Banner with distinct frosted glass effect */}
        <div className="mt-16 p-8 md:p-12 rounded-3xl bg-white/[0.07] backdrop-blur-xl border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
          {/* Ambient inner glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/[0.06] blur-[100px] pointer-events-none rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-cyan-500/[0.04] blur-[80px] pointer-events-none rounded-full" />
          
          <div className="max-w-2xl text-left relative z-10">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-[9px] text-blue-300 font-mono uppercase tracking-wider font-bold mb-3">
              <span>Operational Philosophy</span>
            </div>
            <h3 className="font-sans font-extrabold text-xl md:text-2xl text-white tracking-tight leading-snug mb-3">
              Built around real workflows, not abstract AI promises.
            </h3>
            <p className="font-sans text-xs md:text-sm text-slate-300 leading-relaxed animate-fade-in">
              GMIC AI helps partners start with practical hardware, validate the workflow, and move toward custom development or production when the path is clear.
            </p>
          </div>
          
          <div className="shrink-0 relative z-10 w-full md:w-auto">
            <a 
              href="#product-series"
              className="inline-flex w-full md:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-sans font-black text-xs tracking-wider uppercase text-center justify-center items-center gap-2 transition-all cursor-pointer group shadow-[0_8px_24px_rgba(59,130,246,0.35)] hover:shadow-[0_12px_30px_rgba(59,130,246,0.5)]"
            >
              <span>Learn How We Work</span>
              <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>

      {/* Inquiry Modal Overlay */}
      <AnimatePresence>
        {isModalOpen && selectedPathway && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-xl bg-slate-900 border border-white/10 rounded-3xl shadow-3xl overflow-hidden p-6 md:p-8 z-10"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="mb-6">
                <span className="font-mono text-[9px] text-blue-400 font-bold uppercase tracking-wider block mb-1">
                  SECURE STRATEGIC INQUIRY
                </span>
                <h3 className="font-sans font-black text-xl md:text-2xl text-white tracking-tight mb-2">
                  Configure Your {selectedPathway.title}
                </h3>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-300 font-mono">
                  <Check className="w-3 h-3 text-cyan-400" />
                  <span>Selected Route: {selectedPathway.subtitle}</span>
                </div>
              </div>

              {/* Form Content / Submitting State */}
              <AnimatePresence mode="wait">
                {formState === "idle" && (
                  <motion.form
                    key="inquiry-form"
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Arthur Dent"
                          className="w-full bg-slate-950/70 text-slate-200 text-sm pl-10 pr-4 py-2.5 rounded-xl border border-white/5 focus:border-blue-500/40 focus:outline-none transition-all placeholder:text-slate-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                          Work Email *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="arthur@guide.galaxy"
                            className="w-full bg-slate-950/70 text-slate-200 text-sm pl-10 pr-4 py-2.5 rounded-xl border border-white/5 focus:border-blue-500/40 focus:outline-none transition-all placeholder:text-slate-600"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                          Company / Organization
                        </label>
                        <div className="relative">
                          <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                          <input
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Megadodo Publications"
                            className="w-full bg-slate-950/70 text-slate-200 text-sm pl-10 pr-4 py-2.5 rounded-xl border border-white/5 focus:border-blue-500/40 focus:outline-none transition-all placeholder:text-slate-600"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Inquiry & Requirements Details
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                        <textarea
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Briefly tell us about your current workflow environment..."
                          className="w-full bg-slate-950/70 text-slate-200 text-sm pl-10 pr-4 py-3 rounded-xl border border-white/5 focus:border-blue-500/40 focus:outline-none transition-all placeholder:text-slate-600 resize-none"
                        />
                      </div>
                    </div>

                    {/* Disclaimer */}
                    <p className="text-[10px] text-slate-500 leading-normal">
                      By submitting this form, your request is marked with the corresponding protocol tag. An enterprise support specialist will get back to your business within 12 standard business hours under secure communication rules.
                    </p>

                    {/* Action button */}
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-sans font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-[0_4px_12px_rgba(59,130,246,0.25)] hover:shadow-[0_4px_20px_rgba(59,130,246,0.45)] mt-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Transmit Project Brief</span>
                    </button>
                  </motion.form>
                )}

                {formState === "submitting" && (
                  <motion.div
                    key="submitting-loader"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-16 flex flex-col items-center justify-center text-center"
                  >
                    <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mb-4" />
                    <span className="font-mono text-xs text-blue-400 uppercase tracking-widest font-bold mb-1.5">
                      Transmitting Payload
                    </span>
                    <p className="font-sans text-xs text-slate-400 leading-relaxed max-w-sm">
                      Establishing cryptographically secure link with AETHER Labs engineering servers. Sending {selectedPathway.title} request package safely...
                    </p>
                  </motion.div>
                )}

                {formState === "success" && (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 flex flex-col items-center justify-center text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/35 flex items-center justify-center mb-5 text-emerald-400 shadow-lg shadow-emerald-500/5">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="font-sans font-black text-lg text-white mb-2">
                      Transmission Confirmed
                    </h4>
                    <p className="font-sans text-xs text-slate-300 leading-relaxed max-w-sm mb-6">
                      Thank you, <span className="font-bold text-white">{fullName}</span>. Your {selectedPathway.title} project brief has been logged successfully into our dispatch queue.
                    </p>
                    <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5 inline-flex items-center gap-2 text-[10px] text-slate-400 font-mono mb-6">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>SECURE RECORD ID: ATH-{Math.floor(Math.random() * 900000 + 100000)}</span>
                    </div>

                    <button
                      onClick={handleCloseModal}
                      className="px-6 py-2 rounded-xl border border-white/10 hover:border-white/20 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer bg-slate-900"
                    >
                      Dismiss Window
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
