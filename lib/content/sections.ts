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
    eyebrow: "01 / 07 — THE GAP",
    headline: "Most motion on the web is an afterthought.",
    body: "Animation bolted onto finished layouts introduces layout shifts, stutters, and degrades user trust. At Voidframe, responsive fluid motion is engineered into the architectural foundation — not painted on after the fact.",
    stat: {
      value: "53%",
      label: "of visitors abandon sites taking >3 seconds to load, making performance a core design requirement — not a nice-to-have.",
    },
  } as ContextContent,

  revealPanels: [
    {
      id: "reveal-1",
      eyebrow: "02 / 07 — FLUIDITY",
      headline: "Responsive layouts, zero visual shift.",
      body: "Fluid layouts adapt seamlessly across device classes. By anchoring animations to relative view widths and container boundaries, components float into place naturally without layout recalculation jank.",
      highlightText: "Responsive. Scale.",
      media: {
        title: "Fluid Layout Engine",
        description: "Adaptive grids scaling proportionally using CSS clamp functions and hardware-accelerated transforms.",
        type: "layout",
      },
    },
    {
      id: "reveal-2",
      eyebrow: "03 / 07 — ORCHESTRATION",
      headline: "60 frames. Zero compromise.",
      body: "By driving the Lenis smooth scroll ticker through GSAP's central animation loop, we eliminate frame collisions. The browser maintains a buttery-smooth frame rate even during intense pinned animation sequences.",
      highlightText: "Synchronized RAF Loop.",
      media: {
        title: "Single-RAF Sync",
        description: "GSAP Ticker syncing Lenis position at 1ms precision, preventing rendering jitters.",
        type: "performance",
      },
    },
    {
      id: "reveal-3",
      eyebrow: "04 / 07 — INCLUSIVITY",
      headline: "Accessible motion. No exceptions.",
      body: "Voidframe implements a global motion toggle. If a user sets prefers-reduced-motion, complex pins and parallax transforms are automatically bypassed in favor of clean, accessible fading transitions.",
      highlightText: "Progressive Enhancement.",
      media: {
        title: "A11y Safety Branch",
        description: "Semantic layouts that remain fully navigable and legible with motion completely disabled.",
        type: "accessibility",
      },
    },
  ] as RevealPanel[],

  process: {
    eyebrow: "05 / 07 — SEQUENCE",
    headline: "The Engineering Cycle",
    steps: [
      {
        number: "01",
        title: "Choreography Design",
        description: "Mapping visual keyframes to user viewport scroll positions.",
        details: ["ScrollTrigger bounds definition", "Pin distance calculation", "Tween duration budgeting"],
      },
      {
        number: "02",
        title: "Layout Boundaries",
        description: "Structuring React Server Components for raw HTML and minimal client JS.",
        details: ["RSC SEO shell structure", "Client interactivity encapsulation", "Hydration budget verification"],
      },
      {
        number: "03",
        title: "Performance Tuning",
        description: "Removing layout thrashing, reducing paints, and offloading to GPU.",
        details: ["Will-change management", "Asset WebP/AVIF sizing", "Single RAF loop wiring"],
      },
      {
        number: "04",
        title: "Accessibility Review",
        description: "Ensuring keyboard access, screen reader compliance, and motion filters.",
        details: ["Keyboard focus trap audits", "WCAG AAA color checks", "Reduced-motion validation"],
      },
    ] as ProcessStep[],
  },

  proof: {
    eyebrow: "06 / 07 — PERFORMANCE",
    headline: "Validated in production.",
    metrics: [
      {
        value: "55+ FPS",
        label: "Mobile Frame Rate",
        description: "Sustained scroll animation smoothness on mid-tier Android devices.",
      },
      {
        value: "<2.2s",
        label: "LCP Score",
        description: "Largest Contentful Paint measured under throttled 4G network profiles.",
      },
      {
        value: "100%",
        label: "Lighthouse A11y",
        description: "Full keyboard navigability and WCAG AA color contrast validation.",
      },
    ] as ProofMetric[],
  },

  stack: {
    eyebrow: "07 / 07 — THE STACK",
    headline: "The craft behind the canvas.",
    items: [
      {
        category: "Framework",
        name: "Next.js 16",
        version: "^16.2.0",
        description: "React 19 Server Components rendering zero client-side JavaScript for the page skeleton.",
      },
      {
        category: "Scroll Physics",
        name: "Lenis",
        version: "^1.3.0",
        description: "Robust smooth scroll library providing standard momentum physics across all browsers.",
      },
      {
        category: "Animation Engine",
        name: "GSAP",
        version: "^3.12.0",
        description: "Industry-standard timeline engine for building hardware-accelerated scroll-scrub triggers.",
      },
      {
        category: "Styling",
        name: "Tailwind CSS v4",
        version: "^4.0.0",
        description: "Next-gen CSS-first framework for instant responsive styling and token variables.",
      },
    ] as TechStackItem[],
  },

  cta: {
    eyebrow: "CONTACT",
    headline: "Let's build something exceptional.",
    body: "Have an ambitious product interface or interactive web experience in mind? Voidframe turns bold concepts into production-grade motion — on time, on budget.",
    submitButtonText: "Start a Project",
  } as CTAContent,
};
