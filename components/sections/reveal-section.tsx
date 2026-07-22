"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animation/gsap-config";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pageContent } from "@/lib/content/sections";
import { Maximize2, Activity, ShieldCheck } from "lucide-react";

export function RevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isReduced = useReducedMotion();
  const panels = pageContent.revealPanels;

  useGSAP(
    () => {
      if (isReduced) return;

      const mm = gsap.matchMedia();

      // Desktop layout (>= 1024px): Pinned split-screen choreography
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=250%", // scrub distance
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        // 1. Initial State Animation zone (Scrubbing panel 0)
        tl.to(".layout-box-resizable", { width: "100%", duration: 0.4, ease: "sine.inOut" }, 0.1)
          .to(".layout-badge-clamp", { scale: 1.1, duration: 0.2, yoyo: true, repeat: 1 }, 0.2);

        // Panel 1 -> Panel 2 transition
        tl.to(".panel-text-0", { opacity: 0, y: -40, duration: 0.8, ease: "power2.inOut" }, 0.4)
          .to(".panel-media-0", { opacity: 0, scale: 0.85, duration: 0.8, ease: "power2.inOut" }, 0.4)
          
          .fromTo(".panel-text-1", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.inOut" }, 0.8)
          .fromTo(".panel-media-1", { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.inOut" }, 0.8)
          
          // Animate Performance SVG line and count FPS up during zone 1
          .fromTo(".perf-line-path", { strokeDashoffset: 350 }, { strokeDashoffset: 0, duration: 0.8, ease: "none" }, 1.0)
          .fromTo(".perf-fps-counter", { textContent: "0 FPS" }, { textContent: "60 FPS", snap: { textContent: 1 }, duration: 0.8, ease: "power1.out" }, 1.0);

        // Panel 2 -> Panel 3 transition
        tl.to(".panel-text-1", { opacity: 0, y: -40, duration: 0.8, ease: "power2.inOut" }, 1.6)
          .to(".panel-media-1", { opacity: 0, scale: 0.85, duration: 0.8, ease: "power2.inOut" }, 1.6)
          
          .fromTo(".panel-text-2", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.inOut" }, 2.0)
          .fromTo(".panel-media-2", { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.inOut" }, 2.0)
          
          // Animate accessibility items
          .fromTo(".a11y-focus-ring", { outlineColor: "rgba(62, 207, 178, 0)" }, { outlineColor: "rgba(62, 207, 178, 1)", outlineWidth: "2px", duration: 0.6 }, 2.2)
          .fromTo(".a11y-audio-bar", { scaleY: 0.1, transformOrigin: "bottom" }, { scaleY: 1, duration: 0.6, stagger: 0.05, ease: "power2.out" }, 2.3);
      });

      // Tablet layout (640px to 1023px): Pinned, but shorter runway
      mm.add("(min-width: 640px) and (max-width: 1023px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=180%",
            scrub: 1,
            pin: true,
          },
        });

        tl.to(".panel-text-0", { opacity: 0, y: -20, duration: 0.8 }, 0)
          .to(".panel-media-0", { opacity: 0, scale: 0.9, duration: 0.8 }, 0)
          .fromTo(".panel-text-1", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.4)
          .fromTo(".panel-media-1", { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.8 }, 0.4)
          
          .to(".panel-text-1", { opacity: 0, y: -20, duration: 0.8 }, 1.2)
          .to(".panel-media-1", { opacity: 0, scale: 0.9, duration: 0.8 }, 1.2)
          .fromTo(".panel-text-2", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 1.6)
          .fromTo(".panel-media-2", { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.8 }, 1.6);
      });

      // Mobile layout (< 640px): Standard scroll reveal for stacked list
      mm.add("(max-width: 639px)", () => {
        panels.forEach((_, idx) => {
          gsap.fromTo(
            `.mobile-panel-${idx}`,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: `.mobile-panel-${idx}`,
                start: "top 75%",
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
    <div ref={containerRef} className="relative w-full">
      {/* DESKTOP/TABLET LAYOUT: PINNED SINGLE SCREEN */}
      <div className="hidden sm:block">
        <div className="relative flex h-screen w-full items-center justify-center px-8 md:px-16 lg:px-24">
          <div className="grid h-[75vh] w-full max-w-7xl grid-cols-12 gap-12 items-center">
            {/* Copy Side */}
            <div className="relative col-span-5 h-full flex flex-col justify-center">
              {panels.map((panel, idx) => (
                <div
                  key={panel.id}
                  data-section-index={`0${idx + 2}`}
                  className={`panel-text-${idx} absolute top-1/2 left-0 w-full -translate-y-1/2 flex flex-col justify-center`}
                  style={{
                    opacity: idx === 0 || isReduced ? 1 : 0,
                    pointerEvents: idx === 0 || isReduced ? "auto" : "none",
                  }}
                >
                  <span className="font-sans text-xs font-semibold tracking-[0.18em] text-signal-teal uppercase">
                    {panel.eyebrow}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-fog-100 md:text-5xl">
                    {panel.headline}
                  </h3>
                  <p className="mt-6 font-body text-base leading-relaxed text-slate-400">
                    {panel.body}
                  </p>
                  <div className="mt-8 font-sans text-sm font-semibold text-ember-gold">
                    Key Metric: {panel.highlightText}
                  </div>
                </div>
              ))}
            </div>

            {/* Media Side */}
            <div className="col-span-7 h-full relative flex items-center justify-center">
              {panels.map((panel, idx) => (
                <div
                  key={`media-${panel.id}`}
                  className={`panel-media-${idx} absolute w-full h-[65vh] rounded-2xl glow-border overflow-hidden flex flex-col`}
                  style={{
                    opacity: idx === 0 || isReduced ? 1 : 0,
                    scale: idx === 0 || isReduced ? 1 : 0.85,
                    pointerEvents: idx === 0 || isReduced ? "auto" : "none",
                  }}
                >
                  {/* Window Bar */}
                  <div className="flex h-10 w-full items-center justify-between border-b border-slate-400/10 px-4 bg-ink-950/40">
                    <div className="flex gap-2">
                      <span className="h-3 w-3 rounded-full bg-slate-400/20" />
                      <span className="h-3 w-3 rounded-full bg-slate-400/20" />
                      <span className="h-3 w-3 rounded-full bg-slate-400/20" />
                    </div>
                    <span className="font-sans text-xs text-slate-400/60 font-medium">{panel.media.title}</span>
                    <span className="w-12" />
                  </div>

                  {/* Inside Mockup Interface */}
                  <div className="flex flex-1 flex-col items-center justify-center p-8 bg-ink-950/20">
                    {panel.media.type === "layout" && (
                      <div className="w-full max-w-md space-y-4">
                        <div className="grid grid-cols-3 gap-3">
                          <div className="layout-badge-clamp h-16 rounded-lg border border-signal-teal/30 bg-signal-teal/5 flex flex-col justify-center items-center font-sans text-[10px] text-signal-teal font-semibold">
                            <span>clamp()</span>
                            <Maximize2 className="h-4 w-4 mt-1 opacity-70" />
                          </div>
                          <div className="col-span-2 h-16 rounded-lg border border-slate-400/10 bg-slate-400/5 flex items-center px-4 font-sans text-[10px] text-slate-400/60 font-medium">
                            grid-cols-12 gap-6
                          </div>
                        </div>
                        <div className="h-28 rounded-lg border border-slate-400/10 bg-slate-400/5 flex flex-col justify-center px-6">
                          <div className="h-2 w-1/3 rounded bg-slate-400/20" />
                          <div className="layout-box-resizable h-2 w-2/3 rounded bg-slate-400/10 mt-3" />
                          <div className="h-2 w-1/2 rounded bg-slate-400/10 mt-2" />
                        </div>
                        <p className="font-sans text-xs text-slate-400/60 text-center font-medium">{panel.media.description}</p>
                      </div>
                    )}

                    {panel.media.type === "performance" && (
                      <div className="w-full max-w-sm flex flex-col items-center gap-6">
                        {/* Circular Pulse */}
                        <div className="relative h-24 w-24 rounded-full border border-ember-gold/20 flex items-center justify-center bg-ember-gold/5">
                          <Activity className="h-10 w-10 text-ember-gold animate-pulse" />
                          <span className="perf-fps-counter absolute -top-1 right-0 rounded bg-ember-gold/10 px-1.5 py-0.5 font-mono text-[10px] text-ember-gold border border-ember-gold/20">0 FPS</span>
                        </div>
                        {/* Sync Loop visualization with animated SVG path */}
                        <div className="w-full space-y-2">
                          <div className="flex justify-between font-mono text-[10px] text-slate-400/50">
                            <span>GSAP.ticker</span>
                            <span>Lenis.scroll</span>
                          </div>
                          <div className="h-20 w-full relative overflow-hidden flex items-center justify-center">
                            <svg className="w-full h-full" viewBox="0 0 300 80">
                              <path
                                className="perf-line-path"
                                d="M 0 40 Q 40 10 80 50 T 160 30 T 240 60 T 300 40"
                                fill="none"
                                stroke="var(--color-ember-gold)"
                                strokeWidth="2"
                                strokeDasharray="350"
                                strokeDashoffset="350"
                              />
                            </svg>
                          </div>
                        </div>
                        <p className="font-mono text-xs text-slate-400/60 text-center">{panel.media.description}</p>
                      </div>
                    )}

                    {panel.media.type === "accessibility" && (
                      <div className="w-full max-w-sm flex flex-col items-center gap-6">
                        <div className="a11y-focus-ring h-20 w-full rounded-xl border border-slate-400/10 bg-slate-400/5 flex items-center justify-between px-6 transition-all duration-300">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg border border-signal-teal/30 bg-signal-teal/5 flex items-center justify-center">
                              <ShieldCheck className="h-5 w-5 text-signal-teal" />
                            </div>
                            <span className="font-mono text-xs text-slate-400">Semantic Node</span>
                          </div>
                          <span className="inline-block font-mono text-[10px] text-signal-teal border border-signal-teal/30 px-2 py-0.5 rounded-full bg-signal-teal/5">aria-live</span>
                        </div>
                        
                        {/* Vocalizer Waves */}
                        <div className="flex items-end justify-center gap-1.5 h-10 w-40 mt-2">
                          <div className="a11y-audio-bar audio-bar w-1 h-8 bg-signal-teal/40 rounded-full" />
                          <div className="a11y-audio-bar audio-bar w-1 h-8 bg-signal-teal/60 rounded-full" />
                          <div className="a11y-audio-bar audio-bar w-1 h-8 bg-signal-teal/80 rounded-full" />
                          <div className="a11y-audio-bar audio-bar w-1 h-8 bg-signal-teal rounded-full" />
                          <div className="a11y-audio-bar audio-bar w-1 h-8 bg-signal-teal/80 rounded-full" />
                          <div className="a11y-audio-bar audio-bar w-1 h-8 bg-signal-teal/60 rounded-full" />
                          <div className="a11y-audio-bar audio-bar w-1 h-8 bg-signal-teal/40 rounded-full" />
                        </div>
                        <p className="font-mono text-xs text-slate-400/60 text-center">{panel.media.description}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE LAYOUT: STACKED PANEL CARDS */}
      <div className="block sm:hidden px-6 py-16 space-y-16">
        {panels.map((panel, idx) => (
          <div
            key={`mobile-${panel.id}`}
            data-section-index={`0${idx + 2}`}
            className={`mobile-panel-${idx} flex flex-col gap-6`}
          >
            <div>
              <span className="font-sans text-xs font-semibold tracking-[0.18em] text-signal-teal uppercase">
                {panel.eyebrow}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-fog-100">
                {panel.headline}
              </h3>
              <p className="mt-4 font-body text-sm leading-relaxed text-slate-400">
                {panel.body}
              </p>
              <div className="mt-4 font-sans text-xs font-semibold text-ember-gold">
                Key Metric: {panel.highlightText}
              </div>
            </div>

            {/* Simulated Device Frame for mobile */}
            <div className="w-full rounded-xl glow-border overflow-hidden flex flex-col h-64">
              <div className="flex h-8 w-full items-center justify-between border-b border-slate-400/10 px-3 bg-ink-950/40">
                <span className="font-sans text-[10px] text-slate-400/60 font-medium">{panel.media.title}</span>
              </div>
              <div className="flex flex-1 items-center justify-center p-4 bg-ink-950/20">
                <p className="font-sans text-xs text-slate-400/60 text-center font-medium">{panel.media.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
