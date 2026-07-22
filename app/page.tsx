import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { RevealSection } from "@/components/sections/reveal-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ProofSection } from "@/components/sections/proof-section";
import { StackSection } from "@/components/sections/stack-section";
import { CTASection } from "@/components/sections/cta-section";
import { ScrollProgressRail } from "@/components/ui/scroll-progress-rail";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";

export default function Home() {
  return (
    <SmoothScrollProvider>
      {/* Signature Ambient Background */}
      <div className="ambient-bg">
        <div className="ambient-blob-1" />
        <div className="ambient-blob-2" />
        <div className="ambient-blob-3" />
      </div>

      {/* Header Navigation */}
      <header className="fixed top-0 left-0 z-40 flex w-full items-center justify-between px-6 py-5 sm:px-12 backdrop-blur-md bg-ink-950/40 border-b border-white/[0.04]">
        <a
          href="#"
          className="font-display text-sm font-extrabold tracking-[0.2em] text-fog-100 transition-colors hover:text-signal-teal uppercase"
        >
          VOIDFRAME<span className="text-signal-teal">.</span>
        </a>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2.5 rounded-full border border-signal-teal/30 bg-signal-teal/10 px-5 py-2 font-sans text-xs font-semibold tracking-wide text-signal-teal shadow-[0_0_20px_rgba(62,207,178,0.12)] transition-all duration-300 hover:scale-[1.03] hover:border-signal-teal/60 hover:bg-signal-teal hover:text-ink-950 hover:shadow-[0_0_25px_rgba(62,207,178,0.35)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-teal opacity-75 group-hover:bg-ink-950"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-teal group-hover:bg-ink-950"></span>
          </span>
          <span>Start a Project</span>
        </a>
      </header>

      {/* Signature Scroll Progress Rail */}
      <ScrollProgressRail />

      {/* Main Narrative Sections */}
      <main className="relative z-10 w-full overflow-x-hidden">
        <HeroSection />
        <ProblemSection />
        <RevealSection />
        <ProcessSection />
        <ProofSection />
        <StackSection />
        <CTASection />
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full bg-ink-950 px-6 py-12 border-t border-slate-400/10 text-center font-sans text-xs tracking-wider text-slate-400/50">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>&copy; {new Date().getFullYear()} VOIDFRAME STUDIO. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-6 font-medium">
            <a href="#" className="hover:text-signal-teal transition-colors">Back to top</a>
            <span className="text-slate-400/20">|</span>
            <a href="#contact" className="hover:text-signal-teal transition-colors">Start a project</a>
          </div>
        </div>
      </footer>
    </SmoothScrollProvider>
  );
}
