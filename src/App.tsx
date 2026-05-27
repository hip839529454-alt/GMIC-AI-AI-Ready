import { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutUs from "./components/AboutUs";
import ProductSeriesSection from "./components/ProductSeriesSection";
import ProblemSection from "./components/ProblemSection";
import MemorySection from "./components/MemorySection";
import TrialSection from "./components/TrialSection";
import OdmOemSection from "./components/OdmOemSection";
import IndustriesSection from "./components/IndustriesSection";
import ProjectInquirySection from "./components/ProjectInquirySection";
import Footer from "./components/Footer";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("hero");
  
  // Smooth scroll handler
  const handleScrollToSection = (sectionId: string) => {
    setActiveTab(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="aether-app-root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col no-scrollbar selection:bg-blue-600/30 selection:text-white">
      
      {/* Premium Floating Navigation Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenCustomizer={() => handleScrollToSection("contact")}
      />

      {/* Main Corporate Space Landscape */}
      <main className="flex-grow">
        
        {/* HERO: Futuristic display layout */}
        <HeroSection 
          onExploreProducts={() => handleScrollToSection("products")}
          onOpenCustomizer={() => handleScrollToSection("contact")}
        />

        {/* THE BUSINESS PROBLEM SECTION: Recognizing commercial dialogue leaks */}
        <ProblemSection id="problem-copy" />

        {/* OPERATIONAL MEMORY SECTION: From sound to system logic */}
        <MemorySection id="memory-copy" />

        {/* 4 PRODUCT SERIES WORKFLOW SEGMENTATION */}
        <ProductSeriesSection id="product-series" />

        {/* LOW-BARRIER TRIAL SECTION: Pilot phase validation */}
        <TrialSection id="trial-copy" />

        {/* INDUSTRIES APPLICATIONS: Specialized scenarios for real physical voice capture */}
        <IndustriesSection id="industries" />

        {/* BRAND IDENTITY COPY: Rendered right below the Hero section as requested */}
        <AboutUs id="about-copy" />

        {/* ODM/OEM CAPABILITY: From prototype to production-ready communication hardware */}
        <OdmOemSection id="products" />

        {/* PROJECT INQUIRY FORM: Low cognitive load 3-entry pathway strategy */}
        <ProjectInquirySection id="contact" />

      </main>

      {/* FOOTER: Minimal copyright block */}
      <Footer />

    </div>
  );
}
