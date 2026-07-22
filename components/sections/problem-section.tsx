"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animation/gsap-config";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pageContent } from "@/lib/content/sections";

export function ProblemSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const statCardRef = useRef<HTMLDivElement>(null);
  const statNumberRef = useRef<HTMLSpanElement>(null);
  const isReduced = useReducedMotion();

  const words = pageContent.context.body.split(" ");

  useGSAP(
    () => {
      if (isReduced) {
        // Reduced motion: simple fade-in of the entire container, no pinning
        gsap.fromTo(
          containerRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.2,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              toggleActions: "play none none none",
            },
          }
        );
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop & Tablet: Pinned Scrub Reveal
      mm.add("(min-width: 640px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=120%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        // Step 1: Reveal words sequentially
        tl.to(".context-word", {
          opacity: 1,
          color: "#EDEFF3",
          stagger: 0.1,
          ease: "none",
        });

        // Step 2: Fade in the stat card + animate numerical counter
        tl.fromTo(
          statCardRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            onStart: () => {
              const obj = { val: 0 };
              gsap.to(obj, {
                val: 53,
                duration: 1.5,
                ease: "power3.out",
                snap: { val: 1 },
                onUpdate: () => {
                  if (statNumberRef.current) {
                    statNumberRef.current.textContent = `${obj.val}%`;
                  }
                },
              });
            },
          },
          "+=0.2"
        );
      });

      // Mobile: Simple scroll trigger entrance, no pinning
      mm.add("(max-width: 639px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        });

        tl.to(".context-word", {
          opacity: 1,
          color: "#EDEFF3",
          stagger: 0.05,
          duration: 0.8,
        }).fromTo(
          statCardRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            onStart: () => {
              const obj = { val: 0 };
              gsap.to(obj, {
                val: 53,
                duration: 1.2,
                ease: "power3.out",
                snap: { val: 1 },
                onUpdate: () => {
                  if (statNumberRef.current) {
                    statNumberRef.current.textContent = `${obj.val}%`;
                  }
                },
              });
            },
          },
          "-=0.2"
        );
      });

      return () => mm.revert();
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
      id={pageContent.context.id}
      data-section-index="01"
      className="scroll-section relative flex w-full flex-col justify-center bg-gradient-to-b from-ink-950 to-violet-950/20 px-6 py-24 sm:px-12 md:px-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Section Index Label */}
        <span className="font-sans text-xs font-semibold tracking-[0.18em] text-signal-teal uppercase">
          {pageContent.context.eyebrow}
        </span>

        {/* Headline */}
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-fog-100 sm:text-5xl md:text-6xl">
          {pageContent.context.headline}
        </h2>

        {/* Word Reveal Grid */}
        <p
          ref={textRef}
          className="mt-8 font-body text-xl font-normal leading-relaxed text-slate-400 sm:text-2xl md:text-3xl lg:text-4xl"
        >
          {words.map((word, idx) => (
            <span
              key={idx}
              className="context-word inline-block mr-[0.25em] opacity-15 transition-colors duration-150"
              style={{ willChange: "opacity, color" }}
            >
              {word}
            </span>
          ))}
        </p>

        {/* Supporting Stat Card */}
        <div
          ref={statCardRef}
          onMouseMove={handleMouseMove}
          className="glow-border spotlight-card mt-16 max-w-xl rounded-2xl p-6 sm:p-8 bg-ink-950/40"
          style={{ opacity: isReduced ? 1 : 0 }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span
              ref={statNumberRef}
              className="font-display text-5xl font-extrabold text-ember-gold sm:text-6xl min-w-[120px]"
            >
              0%
            </span>
            <p className="font-sans text-sm leading-relaxed text-slate-400 font-normal">
              {pageContent.context.stat.label}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
