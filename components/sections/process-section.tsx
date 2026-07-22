"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animation/gsap-config";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pageContent } from "@/lib/content/sections";
import { CheckCircle } from "lucide-react";

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isReduced = useReducedMotion();
  const process = pageContent.process;

  useGSAP(
    () => {
      if (isReduced) return;

      const mm = gsap.matchMedia();

      // Desktop/Tablet horizontal translate animation (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        if (!trackRef.current || !containerRef.current) return;

        const trackWidth = trackRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        const amountToScroll = trackWidth - viewportWidth;

        gsap.to(trackRef.current, {
          x: -amountToScroll,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${amountToScroll}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });
      });

      // Mobile setup: Simple scroll triggers per card, no pinning
      mm.add("(max-width: 1023px)", () => {
        process.steps.forEach((_, idx) => {
          gsap.fromTo(
            `.process-card-mobile-${idx}`,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: `.process-card-mobile-${idx}`,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [isReduced] }
  );

  return (
    <div
      ref={containerRef}
      id="process"
      data-section-index="05"
      className="relative w-full bg-ink-950/40"
    >
      {/* DESKTOP VIEW: HORIZONTAL PIN-AND-SCRUB */}
      <div className="hidden lg:block overflow-hidden">
        <div className="relative flex h-screen w-max items-center">
          <div ref={trackRef} className="flex flex-row items-center gap-12 px-24 select-none">
            {/* Lead Card */}
            <div className="w-[450px] shrink-0">
              <span className="font-sans text-xs font-semibold tracking-[0.18em] text-signal-teal uppercase">
                {process.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-5xl font-extrabold tracking-tight text-fog-100 sm:text-6xl">
                {process.headline}
              </h2>
              <p className="mt-6 font-body text-base text-slate-400">
                A structured, performance-first pipeline from design choreography to automated release. Scroll to follow our rhythm.
              </p>
            </div>

            {/* Stepped Cards */}
            {process.steps.map((step, idx) => (
              <div
                key={step.number}
                className="w-[360px] h-[480px] shrink-0 glow-border rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-6xl font-extrabold text-ember-gold/40">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-fog-100">
                    {step.title}
                  </h3>
                  <p className="mt-4 font-body text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>

                <ul className="mt-8 space-y-3 border-t border-slate-400/10 pt-6">
                  {step.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2 font-sans text-xs font-medium text-slate-300">
                      <CheckCircle className="h-3.5 w-3.5 text-signal-teal shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Spacer to push final card well onto screen */}
            <div className="w-[10vw]" />
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET VIEW: VERTICAL FLOW */}
      <div className="block lg:hidden px-6 py-20 max-w-5xl mx-auto">
        <span className="font-sans text-xs font-semibold tracking-[0.18em] text-signal-teal uppercase">
          {process.eyebrow}
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-fog-100 sm:text-5xl">
          {process.headline}
        </h2>
        <p className="mt-4 font-body text-sm text-slate-400 max-w-xl">
          Our structured pipeline optimized for building responsive high-performance motion on the web.
        </p>

        <div className="mt-12 space-y-8">
          {process.steps.map((step, idx) => (
            <div
              key={step.number}
              className={`process-card-mobile-${idx} glow-border rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-start`}
            >
              <span className="font-display text-4xl font-extrabold text-ember-gold shrink-0">
                {step.number}
              </span>
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-fog-100">{step.title}</h3>
                  <p className="font-body text-sm leading-relaxed text-slate-400 mt-1">{step.description}</p>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-slate-400/10 pt-4 w-full">
                  {step.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2 font-sans text-xs font-medium text-slate-300">
                      <CheckCircle className="h-3 w-3 text-signal-teal shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
