import { motion } from "motion/react";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-slate-950 border-t border-white/5 pt-20 pb-12 px-4 md:px-8 relative overflow-hidden">
      {/* Background glow styling */}
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-500/[0.03] blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-0 right-10 w-96 h-96 bg-cyan-500/[0.02] blur-[120px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Responsive Grid System */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 mb-16">
          
          {/* Brand Info & Contact - Span 2 Columns */}
          <div className="lg:col-span-2 flex flex-col space-y-6">
            <div className="flex items-center gap-2.5 group cursor-pointer" onClick={scrollToTop}>
              <img 
                src="https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-logo.png" 
                alt="GMIC AI Logo" 
                className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col text-left">
                <span className="font-sans font-extrabold text-sm tracking-widest text-white uppercase flex items-center gap-1 group-hover:text-blue-300 transition-colors">
                  GMIC AI
                </span>
                <span className="font-mono text-[8px] text-blue-400 uppercase tracking-widest logo-sub">AI voice systems, engineered for real-world use.</span>
              </div>
            </div>

            <p className="font-sans text-xs md:text-sm text-slate-400 leading-relaxed max-w-sm">
              AI-ready communication hardware and ODM/OEM development partner for real-world operations.
            </p>

            {/* Contact details */}
            <div className="space-y-3 pt-2">
              <a 
                href="mailto:trigg@gmic.ai" 
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-blue-400 transition-colors w-fit"
              >
                <Mail className="w-3.5 h-3.5 text-blue-500" />
                <span>Email: trigg@gmic.ai</span>
              </a>
              <a 
                href="tel:6699000008" 
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-blue-400 transition-colors w-fit"
              >
                <Phone className="w-3.5 h-3.5 text-blue-500" />
                <span>Phone: (669) 900-0008</span>
              </a>
              <div className="flex items-start gap-2 text-xs text-slate-400 max-w-xs">
                <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                <span>Address: 300 S Harbor Blvd ste 1020, Anaheim, CA 92805</span>
              </div>
            </div>
          </div>

          {/* Products Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-mono text-[10px] text-blue-400 font-bold uppercase tracking-widest">Products</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-sans">
              <li><span className="hover:text-white transition-colors cursor-pointer">MIC Series</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Telalive</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Wearable Communication Devices</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">ODM/OEM Custom Devices</span></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-mono text-[10px] text-blue-400 font-bold uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-sans">
              <li><span className="hover:text-white transition-colors cursor-pointer">About GMIC AI</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Hardware Capability</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Proof Path</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Industries</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Buyer FAQ</span></li>
            </ul>
          </div>

          {/* Start Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-mono text-[10px] text-blue-400 font-bold uppercase tracking-widest">Start</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-sans">
              <li><span className="hover:text-white transition-colors cursor-pointer">Explore a Device Trial</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Discuss a Pilot</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Talk About ODM/OEM</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Contact Us</span></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-mono text-[10px] text-blue-400 font-bold uppercase tracking-widest">Legal</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-sans">
              <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">SMS Communication Policy</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Customer Notifications</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Cookie Policy</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Rule & Copyright Column */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-mono text-[10px] text-slate-600">
            © 2026 GMIC AI. All rights reserved.
          </span>
          <button
            onClick={scrollToTop}
            id="footer-scroll-top-btn"
            className="p-2.5 rounded-full border border-white/10 hover:border-blue-500 text-slate-400 hover:text-white transition-all duration-300 bg-slate-900/50 hover:bg-blue-600 cursor-pointer flex items-center justify-center"
            title="Scroll to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
