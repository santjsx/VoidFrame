"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animation/gsap-config";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pageContent } from "@/lib/content/sections";

export function StackSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isReduced = useReducedMotion();
  const stack = pageContent.stack;

  useGSAP(
    () => {
      if (isReduced) return;

      gsap.fromTo(
        ".stack-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: containerRef, dependencies: [isReduced] }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isReduced) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section
      ref={containerRef}
      id="stack"
      data-section-index="07"
      className="scroll-section flex w-full flex-col justify-center bg-ink-950/60 px-6 py-24 sm:px-12 md:px-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Monospace Eyebrow in Gold */}
        <span className="font-mono text-xs font-semibold tracking-widest text-ember-gold uppercase">
          {stack.eyebrow}
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-fog-100 sm:text-5xl md:text-6xl">
          {stack.headline}
        </h2>
        <p className="mt-4 max-w-xl font-body text-base text-slate-400">
          The engineering stack that enables premium, fluid layouts at responsive scale.
        </p>

        {/* Monospace Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {stack.items.map((item, idx) => (
            <div
              key={idx}
              onMouseMove={handleMouseMove}
              className="stack-item glow-border spotlight-card rounded-xl p-6 bg-ink-950/30 flex flex-col justify-between"
              style={{ opacity: isReduced ? 1 : 0 }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-signal-teal">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400/50">
                    {item.version}
                  </span>
                </div>
                <h3 className="mt-3 font-mono text-lg font-bold text-ember-gold">
                  {item.name}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
