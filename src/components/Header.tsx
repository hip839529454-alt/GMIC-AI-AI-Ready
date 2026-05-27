import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Globe, MessageSquare } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCustomizer: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenCustomizer }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "product-series", label: "Products" },
    { id: "products", label: "ODM/OEM" },
    { id: "industries", label: "Industries" },
    { id: "trial-copy", label: "Proof" },
    { id: "about-copy", label: "About" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 pt-4 md:px-8 md:pt-6 pointer-events-none">
      <div 
        id="nav-container"
        className={`max-w-7xl mx-auto w-full glass-panel pointer-events-auto rounded-full px-6 py-3 transition-all duration-500 ease-out flex items-center justify-between ${
          scrolled 
            ? "bg-slate-950/70 border-blue-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5),_0_0_20px_rgba(59,130,246,0.1)] py-2" 
            : "bg-slate-950/30 border-white/5"
        }`}
      >
        {/* Logo and Brand Name */}
        <div id="nav-logo" className="flex items-center gap-2.5 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img 
            src="https://hearit.ai/wp-content/uploads/2026/05/GMIC-AI-logo.png" 
            alt="GMIC AI Logo" 
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-sm tracking-wider text-white flex items-center gap-1 group-hover:text-blue-300 transition-colors">
              GMIC AI <span className="font-light text-slate-400">INC</span>
            </span>
            <span className="font-mono text-[8px] text-blue-400 tracking-wider leading-none">Al voice systems, engineered for real-world use.</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-1 text-sm">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  let targetId = item.id;
                  if (item.id === "industries") {
                    targetId = "products";
                  } else if (item.id === "products") {
                    targetId = "industries";
                  }
                  const el = document.getElementById(targetId);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                className={`relative px-4 py-1.5 rounded-full font-sans text-xs uppercase tracking-wider transition-colors duration-300 cursor-pointer ${
                  isActive ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-blue-500/10 border border-blue-500/35 rounded-full -z-10 shadow-[0_0_12px_rgba(59,130,246,0.2)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Global/Pre-order Actions */}
        <div id="nav-actions" className="flex items-center gap-3">
          <button
            id="nav-preorder-btn"
            onClick={onOpenCustomizer}
            className="px-5 py-1.5 rounded-full font-sans text-xs font-semibold tracking-wide bg-white text-slate-950 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-[0_4px_12px_rgba(255,255,255,0.12)] hover:shadow-[0_4px_20px_rgba(59,130,246,0.35)] cursor-pointer flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-blue-500 group-hover:text-white transition-colors" />
            <span>Start a Conversation</span>
          </button>
        </div>
      </div>
    </header>
  );
}
