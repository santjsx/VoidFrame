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

      {/* Minimal Navigation Header */}
      <header className="fixed top-0 left-0 z-40 flex w-full items-center justify-between px-6 py-6 sm:px-12">
        <a
          href="#"
          className="font-mono text-sm font-bold tracking-widest text-fog-100 transition-colors hover:text-signal-teal"
        >
          VOIDFRAME
        </a>

        <a
          href="#contact"
          className="hidden sm:inline-block font-mono text-[10px] font-semibold tracking-wider text-signal-teal border border-signal-teal/20 rounded-full px-4 py-1.5 bg-signal-teal/5 hover:bg-signal-teal/20 hover:border-signal-teal/40 transition-all duration-300"
        >
          Start a Project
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

      {/* Minimal Footer */}
      <footer className="relative z-10 w-full bg-ink-950 px-6 py-12 border-t border-slate-400/5 text-center font-mono text-[10px] tracking-widest text-slate-400/40">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>&copy; {new Date().getFullYear()} VOIDFRAME STUDIO. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-signal-teal transition-colors">BACK TO TOP</a>
            <span className="text-slate-400/10">|</span>
            <a href="#contact" className="hover:text-signal-teal transition-colors">START</a>
          </div>
        </div>
      </footer>
    </SmoothScrollProvider>
  );
}
