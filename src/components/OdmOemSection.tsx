import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Wrench, 
  Building, 
  Heart, 
  Package, 
  Sparkles, 
  Cpu, 
  ArrowRight,
  CheckCircle2
} from "lucide-react";

interface OdmOemSectionProps {
  id?: string;
}

const INDUSTRIES = [
  {
    id: "field-service",
    title: "Installation & Maintenance / Field Service",
    desc: "Capture on-site voice, service notes, customer requests, and follow-up items while technicians keep working.",
    icon: Wrench,
    badge: "FIELD SERVICE",
    img: "https://hearit.ai/wp-content/uploads/2026/05/se2.jpg",
    cta: "Discuss a Field Service Use Case",
    features: [
      "Capture technician voice notes hands-free",
      "Record customer requests during service visits",
      "Turn job-site updates into structured records",
      "Support repair checklists, follow-ups, and service reporting"
    ]
  },
  {
    id: "facility-services",
    title: "Property & Facility Services",
    desc: "Capture maintenance details, tenant requests, inspection notes, and field updates across buildings and facilities.",
    icon: Building,
    badge: "FACILITY SERVICES",
    img: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-7.2.jpg",
    cta: "Discuss a Facility Workflow",
    features: [
      "Record maintenance notes during inspections",
      "Capture tenant or customer requests on-site",
      "Support facility issue reporting and follow-up",
      "Keep field updates connected to service records"
    ]
  },
  {
    id: "healthcare-support",
    title: "Clinics & Healthcare Support",
    desc: "Support care conversations, internal notes, reminders, and workflow documentation in busy service environments.",
    icon: Heart,
    badge: "CLINICAL & CARE",
    img: "https://hearit.ai/wp-content/uploads/2026/05/ChatGPT-Image-2026年5月20日-15_37_39.jpg",
    cta: "Discuss a Healthcare Support Workflow",
    features: [
      "Capture spoken notes during service workflows",
      "Record reminders, follow-ups, and patient-facing requests",
      "Support hands-free documentation for busy staff",
      "Connect voice inputs with care or service records"
    ]
  },
  {
    id: "retail-warehousing",
    title: "Retail & Warehousing",
    desc: "Help frontline teams capture task updates, issue reports, voice notes, and operational handoffs.",
    icon: Package,
    badge: "LOGISTICS WORKFLOWS",
    img: "https://hearit.ai/wp-content/uploads/2026/05/ChatGPT-Image-2026年5月20日-15_37_40.jpg",
    cta: "Discuss a Retail or Warehouse Use Case",
    features: [
      "Capture task updates without stopping work",
      "Record inventory issues, exceptions, and handoffs",
      "Support voice notes for warehouse and store teams",
      "Connect frontline updates with operational records"
    ]
  },
  {
    id: "salons-services",
    title: "Salons & Service Businesses",
    desc: "Connect customer calls, appointments, service questions, and follow-up needs with AI-assisted workflows.",
    icon: Sparkles,
    badge: "SERVICE COMMERCE",
    img: "https://hearit.ai/wp-content/uploads/2026/05/ChatGPT-Image-2026年5月20日-15_37_41.jpg",
    cta: "Discuss a Service Business Workflow",
    features: [
      "Capture customer calls and appointment requests",
      "Support service questions, booking changes, and follow-ups",
      "Help teams reduce missed calls and manual note-taking",
      "Connect phone conversations with service workflows"
    ]
  },
  {
    id: "enterprise-workflows",
    title: "Custom Enterprise Workflows",
    desc: "Build dedicated hardware for teams with specific voice, communication, or workflow capture requirements.",
    icon: Cpu,
    badge: "ENTERPRISE TAILORED",
    img: "https://hearit.ai/wp-content/uploads/2026/05/ChatGPT-Image-2026年5月20日-15_37_38.jpg",
    cta: "Discuss a Custom Hardware Project",
    features: [
      "Define custom hardware requirements around your workflow",
      "Support wearable, phone-entry, PCBA, or enclosure-based projects",
      "Connect device inputs with your app, cloud, or AI system",
      "Move from feasibility review to prototype and pilot"
    ]
  }
];

export default function OdmOemSection({ id = "products" }: OdmOemSectionProps) {
  const [activeTab, setActiveTab] = useState("field-service");
  const currentIndustry = INDUSTRIES.find(ind => ind.id === activeTab) || INDUSTRIES[0];

  return (
    <section id={id} className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Background glow effects */}
      <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] bg-blue-600/[0.02] blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] bg-cyan-500/[0.02] blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Module Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/15 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-4">
            <Building className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>SUPPORTED WORK INDUSTRIES</span>
          </div>
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl md:text-5xl text-white tracking-tight mb-5 leading-[1.1] max-w-none">
            Built for real work environments <br className="hidden md:block" />
            <span className="text-gradient-blue font-light">where signals are easy to miss.</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed max-w-2xl">
            GMIC AI helps teams capture voice, calls, and workflow updates without adding more manual work.
          </p>
        </div>

        {/* Industry Pill Selector Tabs */}
        <div className="mb-10">
          <span className="font-mono text-[10px] text-slate-500 tracking-wider uppercase block mb-4">
            SELECT INDUSTRY SCENARIO:
          </span>
          {/* Flex wrapper supporting horizontal scroll on mobile, flex wrap on desktops */}
          <div className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto pb-3 md:pb-0 scrollbar-none">
            {INDUSTRIES.map((ind) => {
              const IconComponent = ind.icon;
              const isActive = ind.id === activeTab;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveTab(ind.id)}
                  id={`tab-btn-${ind.id}`}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-bold whitespace-nowrap transition-all duration-300 cursor-pointer shrink-0 ${
                    isActive 
                      ? "bg-blue-600/20 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.15)]" 
                      : "bg-slate-900/40 border-white/5 text-slate-400 hover:text-white hover:border-white/10"
                  }`}
                >
                  <IconComponent className={`w-3.5 h-3.5 ${isActive ? "text-blue-400" : "text-slate-500"}`} />
                  {ind.title.split(" / ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Area: Left Text, Right Image */}
        <div className="glass-panel rounded-3xl border border-white/10 bg-slate-900/10 backdrop-blur-md p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndustry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left Column: Text content */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    <span className="font-mono text-[10px] text-blue-400 uppercase tracking-widest font-extrabold">
                      {currentIndustry.badge}
                    </span>
                  </div>

                  <h3 className="font-sans font-extrabold text-2xl md:text-3xl text-white tracking-tight mb-4">
                    {currentIndustry.title}
                  </h3>
                  
                  <p className="font-sans text-sm md:text-base text-slate-300 leading-relaxed mb-6">
                    {currentIndustry.desc}
                  </p>

                  {/* Core checklist items (How GMIC AI helps) */}
                  <div className="border-t border-white/5 pt-6">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block mb-4">
                      How GMIC AI helps:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {currentIndustry.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                          <span className="font-sans text-xs md:text-sm text-slate-300 leading-normal">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">
                    NDA & CUSTOM SPECS GUARANTEED
                  </span>
                  <a 
                    href="#contact" 
                    className="flex items-center gap-2 text-xs text-blue-400 font-bold hover:text-blue-300 transition-colors bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 px-4 py-2 rounded-xl"
                  >
                    {currentIndustry.cta} <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Visual Frame */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[16/11] border border-white/10 shadow-2xl bg-slate-900">
                  <img 
                    src={currentIndustry.img} 
                    alt={currentIndustry.title} 
                    className="w-full h-full object-cover transition-transform duration-750 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
