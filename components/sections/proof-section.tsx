"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animation/gsap-config";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pageContent } from "@/lib/content/sections";

export function ProofSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isReduced = useReducedMotion();
  const proof = pageContent.proof;

  useGSAP(
    () => {
      if (isReduced) return;

      gsap.fromTo(
        ".proof-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
          onComplete: () => {
            const counters = document.querySelectorAll(".proof-counter");
            counters.forEach((el) => {
              const target = parseFloat(el.getAttribute("data-target") || "0");
              const decimal = el.getAttribute("data-decimal") === "true";
              const prefix = el.getAttribute("data-prefix") === "true";
              const suffix = el.getAttribute("data-suffix") === "true";

              const obj = { val: decimal ? 10.0 : 0 };
              gsap.to(obj, {
                val: target,
                duration: 1.6,
                ease: "power3.out",
                onUpdate: () => {
                  let str = decimal ? `${obj.val.toFixed(1)}s` : `${Math.round(obj.val)}`;
                  if (prefix) str = `<${str}`;
                  if (suffix) {
                    if (target === 55) str = `${str}+ FPS`;
                    if (target === 100) str = `${str}%`;
                  }
                  el.textContent = str;
                },
              });
            });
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

  const getCounterProps = (value: string) => {
    if (value.includes("55")) return { target: 55, suffix: true, prefix: false, decimal: false };
    if (value.includes("2.2")) return { target: 2.2, suffix: false, prefix: true, decimal: true };
    if (value.includes("100")) return { target: 100, suffix: true, prefix: false, decimal: false };
    return { target: 0, suffix: false, prefix: false, decimal: false };
  };

  return (
    <section
      ref={containerRef}
      id="proof"
      data-section-index="06"
      className="scroll-section flex w-full flex-col justify-center bg-ink-950 px-6 py-24 sm:px-12 md:px-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        <span className="font-sans text-xs font-semibold tracking-[0.18em] text-signal-teal uppercase">
          {proof.eyebrow}
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-fog-100 sm:text-5xl md:text-6xl">
          {proof.headline}
        </h2>
        <p className="mt-4 max-w-xl font-body text-base text-slate-400">
          Our standards are verified using industry audit pipelines. We budget and prove performance metrics to guarantee a premium experience.
        </p>

        {/* Metrics Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {proof.metrics.map((metric, idx) => {
            const props = getCounterProps(metric.value);
            return (
              <div
                key={idx}
                onMouseMove={handleMouseMove}
                className="proof-card glow-border spotlight-card rounded-2xl p-8 flex flex-col justify-between"
                style={{ opacity: isReduced ? 1 : 0 }}
              >
                <div>
                  <span
                    className="proof-counter font-display text-5xl font-extrabold text-ember-gold sm:text-6xl"
                    data-target={props.target}
                    data-suffix={props.suffix}
                    data-prefix={props.prefix}
                    data-decimal={props.decimal}
                  >
                    {isReduced ? metric.value : (props.decimal ? "10.0s" : "0")}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-fog-100">
                    {metric.label}
                  </h3>
                </div>
                <p className="mt-4 font-sans text-xs leading-relaxed text-slate-400 border-t border-slate-400/10 pt-4 font-medium">
                  {metric.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
