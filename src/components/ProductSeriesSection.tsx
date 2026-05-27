import { Layers, ChevronRight } from "lucide-react";

interface ProductSeriesSectionProps {
  id?: string;
}

const PRODUCT_MATRIX = [
  {
    id: "mic-series",
    title: "MIC Series",
    subtitle: "Wearable voice capture for field and service teams.",
    desc: "Capture on-site voice, service notes, and customer requests while technicians keep working.",
    bestFor: ["Installation", "Maintenance", "Field Service", "Property Service"],
    startWith: "Device trial or workflow pilot",
    image: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-4.1.jpg",
    buttonText: "Ask About MIC Series"
  },
  {
    id: "telalive",
    title: "Telalive",
    subtitle: "AI-ready phone entry for service businesses.",
    desc: "Connect calls, appointments, and service conversations to AI-assisted workflows.",
    bestFor: ["Salons", "Clinics", "Restaurants", "Service Chains"],
    startWith: "Phone workflow demo or branch-level pilot",
    image: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-4.2.jpg",
    buttonText: "Ask About Telalive"
  },
  {
    id: "wearable-devices",
    title: "Wearable Communication Devices",
    subtitle: "Custom wearable hardware for real work environments.",
    desc: "Build hands-free voice, alert, and communication devices for teams working on-site.",
    bestFor: ["Warehousing", "Healthcare", "Retail", "Logistics"],
    startWith: "Hardware feasibility brief",
    image: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-4.3.jpg",
    buttonText: "Discuss a Wearable Device"
  },
  {
    id: "odm-oem-custom",
    title: "ODM/OEM Custom Devices",
    subtitle: "From device idea to production-ready communication hardware.",
    desc: "Support custom enclosure, PCBA, firmware, connectivity, testing, and production coordination.",
    bestFor: ["AI Startups", "OEM Brands", "Software Teams", "Enterprise Projects"],
    startWith: "ODM/OEM project discussion",
    image: "https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-4.4.jpg",
    buttonText: "Discuss ODM/OEM Needs"
  }
];

export default function ProductSeriesSection({ id = "product-series" }: ProductSeriesSectionProps) {
  return (
    <section id={id} className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-950 border-t border-white/5">
      {/* Premium ambient decorative lights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-blue-500/10 to-transparent blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-tr from-cyan-500/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Simplified Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-900/10 text-blue-300 font-mono text-[10px] tracking-widest uppercase mb-4">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>PRODUCT MATRIX</span>
          </div>
          <h3 className="font-sans font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-5 leading-[1.1] animate-fade-in">
            Practical Hardware Entry Points for <br />
            <span className="text-gradient-blue font-light">Voice, Calls, and Workflow Signals</span>
          </h3>
          <p className="font-sans text-xs md:text-sm text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Start with the closest product path, then validate the workflow before deeper customization.
          </p>
        </div>

        {/* Dynamic 2x2 Grid Layout for 4 beautifully structured product cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PRODUCT_MATRIX.map((prod) => {
            return (
              <div
                key={prod.id}
                className="group relative flex flex-col justify-between overflow-hidden bg-slate-900/10 backdrop-blur-md border border-white/5 hover:border-blue-500/35 rounded-2xl transition-all duration-300 shadow-2xl p-6 md:p-8 hover:shadow-blue-950/30 hover:-translate-y-1 min-h-[450px]"
              >
                {/* Subtle Hover Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="flex flex-col h-full justify-between relative z-10 gap-4">
                  <div>
                    {/* Visual Asset Block */}
                    <div className="relative overflow-hidden rounded-xl border border-white/5 bg-slate-950 h-56 w-full mb-5">
                      <img 
                        src={prod.image} 
                        alt={prod.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95 group-hover:brightness-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Title & Subtitle segment */}
                    <div className="mb-2">
                      <div>
                        {/* Title */}
                        <h4 className="font-sans font-extrabold text-xl md:text-2xl text-white tracking-tight group-hover:text-blue-300 transition-colors duration-300">
                          {prod.title}
                        </h4>
                        {/* Subtitle - Bold Emphasis Line */}
                        <p className="font-sans text-xs font-semibold text-blue-400 mt-1 leading-normal">
                          {prod.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Detailed Product Capability Description */}
                    <p className="font-sans text-sm text-slate-400 leading-relaxed mb-5 mt-3">
                      {prod.desc}
                    </p>

                    {/* Best-For Industry Tag chips (Horizontal Lists) */}
                    <div className="mb-2">
                      <div className="flex items-center gap-1.5 text-slate-500 mb-2.5">
                        <span className="font-mono text-[9px] uppercase tracking-wider font-bold">Use Cases</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {prod.bestFor.map((industry, index) => (
                          <span 
                            key={index} 
                            className="bg-slate-900/80 hover:bg-blue-950/20 text-slate-200 hover:text-blue-300 border border-white/10 hover:border-blue-500/20 rounded-lg py-1.5 px-3.5 text-xs sm:text-sm font-sans font-medium transition-colors duration-200 shadow-sm"
                          >
                            {industry}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions / Trial Recommendation Footer */}
                  <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-1">
                    <div className="flex flex-col">
                      <span className="font-mono text-[8.5px] md:text-[10px] text-slate-500 font-bold tracking-widest uppercase">
                        Start With
                      </span>
                      <span className="font-sans text-[12px] md:text-[13px] text-slate-200 font-medium mt-0.5">
                        {prod.startWith}
                      </span>
                    </div>
                    <a 
                      href="#contact" 
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-500/5 hover:bg-blue-500/10 border border-blue-500/15 hover:border-blue-500/30 text-blue-400 font-sans text-xs font-bold transition-all duration-300 group/link shrink-0 shadow-lg shadow-blue-500/2"
                    >
                      <span>{prod.buttonText}</span>
                      <ChevronRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform duration-300" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
