export interface HeroContent {
  headline: string;
  subhead: string;
  ctaText: string;
}

export interface ContextContent {
  id: string;
  eyebrow: string;
  headline: string;
  body: string;
  stat: {
    value: string;
    label: string;
  };
}

export interface RevealPanel {
  id: string;
  eyebrow: string;
  headline: string;
  body: string;
  highlightText: string;
  media: {
    title: string;
    description: string;
    type: "layout" | "performance" | "accessibility";
  };
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface ProofMetric {
  value: string;
  label: string;
  description: string;
}

export interface TechStackItem {
  category: string;
  name: string;
  version: string;
  description: string;
}

export interface CTAContent {
  eyebrow: string;
  headline: string;
  body: string;
  submitButtonText: string;
}

// Copy & Data Object
export const pageContent = {
  hero: {
    headline: "We frame the void between intent and motion.",
    subhead: "Voidframe is a motion engineering studio obsessed with scroll-driven narratives, sub-frame performance, and interfaces that feel expensive.",
    ctaText: "Explore the Craft",
  } as HeroContent,

  context: {
    id: "context",
    eyebrow: "01 // OUR APPROACH",
    headline: "Most motion on the web is an afterthought.",
    body: "Animation bolted onto finished layouts introduces layout shifts, stutters, and degrades user trust. At Voidframe, responsive fluid motion is engineered into the architectural foundation — not painted on after the fact.",
    stat: {
      value: "53%",
      label: "of visitors abandon sites taking >3 seconds to load, making performance a core design requirement.",
    },
  } as ContextContent,

  revealPanels: [
    {
      id: "reveal-1",
      eyebrow: "02 // MOTION ARCHITECTURE",
      headline: "Responsive layouts, zero visual shift.",
      body: "Fluid layouts adapt seamlessly across device classes. By anchoring animations to relative view widths and container boundaries, components float into place naturally without layout recalculation jank.",
      highlightText: "Adaptive Grid Scaling",
      media: {
        title: "Fluid Layout Engine",
        description: "Adaptive grids scaling proportionally with CSS clamp and hardware-accelerated transforms.",
        type: "layout",
      },
    },
    {
      id: "reveal-2",
      eyebrow: "03 // PERFORMANCE",
      headline: "60 frames. Zero compromise.",
      body: "By driving the Lenis smooth scroll ticker through GSAP's central animation loop, we eliminate frame collisions. The browser maintains a buttery-smooth frame rate even during intense pinned animation sequences.",
      highlightText: "60 FPS Smooth Scroll",
      media: {
        title: "Frame-Rate Sync",
        description: "GSAP Ticker syncing Lenis scroll position seamlessly, keeping frames smooth and responsive.",
        type: "performance",
      },
    },
    {
      id: "reveal-3",
      eyebrow: "04 // ACCESSIBILITY",
      headline: "Accessible motion. No exceptions.",
      body: "Voidframe implements a global motion toggle. If a user sets prefers-reduced-motion, complex pins and parallax transforms are automatically bypassed in favor of clean, accessible fading transitions.",
      highlightText: "Inclusive Experience",
      media: {
        title: "Reduced Motion Support",
        description: "Semantic layouts that remain fully navigable and legible with reduced motion enabled.",
        type: "accessibility",
      },
    },
  ] as RevealPanel[],

  process: {
    eyebrow: "05 // WORKFLOW",
    headline: "The Studio Process",
    steps: [
      {
        number: "01",
        title: "Motion Choreography",
        description: "Designing layout motion curves and scroll-driven triggers.",
        details: ["ScrollTrigger timeline mapping", "Pin distance calculation", "Frame rate budgeting"],
      },
      {
        number: "02",
        title: "Component Architecture",
        description: "Building lightweight Server Components for fast page loads.",
        details: ["Clean HTML semantics", "Client interaction boundaries", "Optimized hydration"],
      },
      {
        number: "03",
        title: "Performance Optimization",
        description: "Eliminating layout thrashing, reducing paints, and GPU offloading.",
        details: ["GPU-accelerated transforms", "Asset optimization", "Smooth RAF ticker loop"],
      },
      {
        number: "04",
        title: "Accessibility & Quality",
        description: "Validating keyboard access, color contrast, and reduced-motion modes.",
        details: ["Keyboard navigation audits", "WCAG AA compliance", "Reduced-motion support"],
      },
    ] as ProcessStep[],
  },

  proof: {
    eyebrow: "06 // RESULTS",
    headline: "Validated in production.",
    metrics: [
      {
        value: "55+ FPS",
        label: "Mobile Smoothness",
        description: "Sustained scroll animation performance on mobile devices.",
      },
      {
        value: "<2.2s",
        label: "Speed Index",
        description: "Largest Contentful Paint measured under real-world network conditions.",
      },
      {
        value: "100%",
        label: "Accessibility Score",
        description: "Full keyboard navigability and WCAG color contrast compliance.",
      },
    ] as ProofMetric[],
  },

  stack: {
    eyebrow: "07 // TECH STACK",
    headline: "The craft behind the canvas.",
    items: [
      {
        category: "Framework",
        name: "Next.js 16",
        version: "v16.2",
        description: "React 19 Server Components for lightning-fast initial renders and clean page architecture.",
      },
      {
        category: "Scroll Engine",
        name: "Lenis",
        version: "v1.3",
        description: "Modern smooth scroll library providing physics-based momentum across browsers.",
      },
      {
        category: "Animation Engine",
        name: "GSAP",
        version: "v3.12",
        description: "Industry-standard timeline engine for building hardware-accelerated scroll animations.",
      },
      {
        category: "Styling",
        name: "Tailwind CSS v4",
        version: "v4.0",
        description: "CSS-first design system for instant responsive styling and clean token variables.",
      },
    ] as TechStackItem[],
  },

  cta: {
    eyebrow: "START A PROJECT",
    headline: "Let's build something exceptional.",
    body: "Have an ambitious product interface or interactive web experience in mind? Voidframe turns bold concepts into production-grade motion — on time, on budget.",
    submitButtonText: "Send Message",
  } as CTAContent,
};
