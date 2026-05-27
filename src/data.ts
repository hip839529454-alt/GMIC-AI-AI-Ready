import { Product, CompanyStat, TechnologyHighlight } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "aura-glass",
    name: "AURA Holographic AR Glasses",
    englishName: "AURA Smart AR Glasses",
    category: "Wearables / AR Glasses",
    tagline: "The World, Unbounded",
    description: "Equipped with Aether-AR's proprietary dual-eye full-color optical waveguide modules, AURA seamlessly blends digital elements with your physical surroundings. Boasting an ultra-featherlight weight of 42g, native 8K-equivalent visual density, and 1000nits peak brightness designed for direct daylight readability.",
    price: "$ 799",
    colors: [
      { name: "Obsidian Black", hex: "#0b0f19", backgroundClass: "bg-slate-950" },
      { name: "Aurora Blue", hex: "#1d4ed8", backgroundClass: "bg-blue-700" },
      { name: "Glacier White", hex: "#e2e8f0", backgroundClass: "bg-slate-200" }
    ],
    specs: [
      { label: "Display Technology", value: "Dual-Eye Micro-LED Optical Waveguide", iconName: "Eye" },
      { label: "Chassis Weight", value: "42g Featherlight Frame", iconName: "Feather" },
      { label: "Peak Luminance", value: "1000 nits High-Bright Daylight-Readable", iconName: "Sun" },
      { label: "Neural Compute", value: "Integrated 4nm NPU Co-Processor", iconName: "Cpu" },
      { label: "Battery Life", value: "Up to 12 Hours Extended Use", iconName: "Battery" }
    ],
    highlightMetric: {
      value: "42g",
      label: "Space-Grade Ultra-Light Alloy"
    }
  },
  {
    id: "nexus-core",
    name: "NEXUS Core Mobile Workstation",
    englishName: "NEXUS Core Mobile Station",
    category: "Compute / Portable Engine",
    tagline: "Desktop Power, Palm Sized",
    description: "A commercial-grade pocketable compute station loaded with raw localized firepower. Running the modular Aether-Zen 6 computing network alongside silent cryogenic fluidic chamber loops. Capable of rendering real-time 3D pipelines or hosting offline AI models under 30 billion parameters directly on the device.",
    price: "$ 1,399",
    colors: [
      { name: "Space Gray", hex: "#3f3f46", backgroundClass: "bg-zinc-700" },
      { name: "Phantom Blue", hex: "#0284c7", backgroundClass: "bg-sky-600" },
      { name: "Starlight Silver", hex: "#f8fafc", backgroundClass: "bg-slate-50" }
    ],
    specs: [
      { label: "AI Hardware Power", value: "120 TOPS Mixed Neural Engine Capacity", iconName: "Cpu" },
      { label: "Thermal Loop", value: "Superconducting Microfluidic Liquid Cooling", iconName: "Wind" },
      { label: "Memory Specs", value: "64GB LPDDR5X Ultra-Wide Unified Memory", iconName: "Layers" },
      { label: "Storage Architecture", value: "Up to 4TB Ultra PCIe 5.0 High-Speed NVMe SSD", iconName: "HardDrive" },
      { label: "IO Bandwidth", value: "Dual Thunderbolt 5 ports + DP 2.1 Out", iconName: "Zap" }
    ],
    highlightMetric: {
      value: "120 TOPS",
      label: "On-Device Local Model Native Deployment"
    }
  },
  {
    id: "echo-pods",
    name: "ECHO Pods Pro Crystal Acoustic",
    englishName: "ECHO Pods Pro Acoustic",
    category: "Acoustics / Hi-Fi Audio",
    tagline: "Pristine Sound. Immersive Shield.",
    description: "Presenting a futuristic design wrapped with premium frosted glassware materials. Utilizing custom Aether-A1 acoustic drivers paired with dual bone-conduction sensory feedback systems and 52dB adaptive intelligence active noise blocking to create a studio-grade sound bubble anywhere.",
    price: "$ 249",
    colors: [
      { name: "Cobalt Translucent", hex: "#1e3a8a", backgroundClass: "bg-blue-900" },
      { name: "Obsidian Translucent", hex: "#18181b", backgroundClass: "bg-stone-900" },
      { name: "Glacial Crystal", hex: "#f1f5f9", backgroundClass: "bg-slate-100" }
    ],
    specs: [
      { label: "ANC Performance", value: "52dB Adaptive Active Noise Cancellation", iconName: "Radio" },
      { label: "Driver Dynamic", value: "12mm Dual-Chamber Carbon Fiber LCP Diaphragm", iconName: "Disc" },
      { label: "SuperCharge", value: "10-Minute Charge for up to 8-Hour Playback", iconName: "Zap" },
      { label: "High-Res Protocols", value: "LE Audio / LHDC 5.0 Twin Lossless Formats", iconName: "Waveform" },
      { label: "Ingress Rating", value: "IP68 Professional Dust & Liquid Sealing", iconName: "Shield" }
    ],
    highlightMetric: {
      value: "52dB",
      label: "Adaptive Pure-Silence Barrier"
    }
  }
];

export const COMPANY_STATS: CompanyStat[] = [
  { value: "16+ Years", label: "Production & R&D Experience", detail: "Deep experience in smart audio, wireless communication, and AI voice hardware development." },
  { value: "20+ Engineers", label: "Senior R&D Team", detail: "A dedicated R&D team covering acoustics, embedded systems, software, structure, and industrial design." },
  { value: "300+ Staff", label: "Production Workforce", detail: "Experienced production and support teams ensure stable manufacturing and reliable delivery." },
  { value: "4000m²+", label: "Manufacturing Lines", detail: "Modern manufacturing space supporting testing, assembly, quality control, and scalable production." }
];

export const TECHNOLOGY_HIGHLIGHTS: TechnologyHighlight[] = [
  {
    title: "Proprietary Nano-Scale Micro-LED Waveguide",
    description: "Breaking direct sunlight visibility bottlenecks by compressing hyper-vivid full-color micro-pixels inside layered resin lens matrices measured at only 0.35mm thick.",
    iconName: "Eye"
  },
  {
    title: "Aether-OS Spatial Compute Kernel",
    description: "Tailored specifically for low-friction wearables. Cuts computational power consumption by 40% while preserving sub-millisecond track rates and silky-smooth 120Hz display refreshes.",
    iconName: "Smartphone"
  },
  {
    title: "Cryogenic Microfluidic Chamber Thermal Solution",
    description: "Dissipating microchip thermodynamic loading through silent metallic capillary streams without reliance on mechanical rotation. Maximum loads remain whisper-quiet and cool.",
    iconName: "Thermometer"
  }
];
