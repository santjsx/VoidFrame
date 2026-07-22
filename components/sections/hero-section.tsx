"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animation/gsap-config";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { pageContent } from "@/lib/content/sections";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const isReduced = useReducedMotion();

  const words = pageContent.hero.headline ? pageContent.hero.headline.split(" ") : [];

  useGSAP(
    () => {
      // 1. Entrance timeline
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      if (isReduced) {
        // Reduced motion: simple quiet opacity fade-in
        tl.fromTo(
          [eyebrowRef.current, headlineRef.current, subheadRef.current, buttonRef.current, scrollCueRef.current],
          { opacity: 0 },
          { opacity: 1, duration: 1.5, stagger: 0.2 }
        );
      } else {
        // Confident rich entry
        tl.fromTo(
          eyebrowRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0 }
        )
          .fromTo(
            ".hero-word",
            { y: "110%", opacity: 0 },
            { y: "0%", opacity: 1, duration: 1.0, stagger: 0.04, ease: "power4.out" },
            "-=0.7"
          )
          .fromTo(
            subheadRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.0 },
            "-=0.7"
          )
          .fromTo(
            buttonRef.current,
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.8 },
            "-=0.6"
          )
          .fromTo(
            scrollCueRef.current,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 },
            "-=0.4"
          );

        // 2. Continuous ambient drift of background blobs (outside component scope)
        const blob1 = document.querySelector(".ambient-blob-1");
        const blob2 = document.querySelector(".ambient-blob-2");
        const blob3 = document.querySelector(".ambient-blob-3");

        if (blob1) {
          gsap.to(blob1, {
            x: "15vw",
            y: "10vh",
            duration: 25,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        if (blob2) {
          gsap.to(blob2, {
            x: "-10vw",
            y: "-15vh",
            duration: 20,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        if (blob3) {
          gsap.to(blob3, {
            x: "5vw",
            y: "8vh",
            duration: 30,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      }
    },
    { scope: containerRef, dependencies: [isReduced] }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isReduced || !buttonRef.current) return;
    const btn = buttonRef.current;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.35,
      y: y * 0.35,
      scale: 1.02,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (isReduced || !buttonRef.current) return;
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "elastic.out(1.1, 0.4)",
    });
  };

  const handleScrollClick = () => {
    const contextSection = document.getElementById("context");
    if (contextSection) {
      contextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-between px-6 pt-24 pb-8 text-center select-none"
    >
      {/* Top Spacer for header clearance */}
      <div className="h-4 sm:h-6" />

      {/* Main Hero Content */}
      <div className="z-10 max-w-5xl flex flex-col items-center gap-2 my-auto py-6">
        {/* Eyebrow */}
        <span
          ref={eyebrowRef}
          className="font-sans text-xs font-semibold tracking-[0.2em] text-signal-teal uppercase"
        >
          MOTION ENGINEERING STUDIO
        </span>

        {/* Title */}
        <h1
          ref={headlineRef}
          className="font-display text-4xl font-extrabold leading-tight tracking-tight text-fog-100 sm:text-6xl md:text-7xl lg:text-8xl mt-4 max-w-5xl flex flex-wrap justify-center"
        >
          {words.map((word, idx) => {
            const isGold = idx >= words.length - 3;
            return (
              <span key={idx} className="text-mask-wrapper mr-[0.22em] last:mr-0">
                <span
                  className={`hero-word text-mask-child ${
                    isGold ? "text-ember-gold" : "text-fog-100"
                  }`}
                >
                  {word}
                </span>
              </span>
            );
          })}
        </h1>

        {/* Subtitle */}
        <p
          ref={subheadRef}
          className="mx-auto mt-6 max-w-2xl font-body text-base text-slate-400 sm:text-lg md:text-xl"
        >
          {pageContent.hero.subhead}
        </p>

        {/* Call to action */}
        <button
          ref={buttonRef}
          onClick={handleScrollClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="group mt-8 sm:mt-10 inline-flex items-center gap-3 rounded-full border border-ember-gold bg-ember-gold/10 px-8 py-3.5 font-sans text-sm font-semibold text-ember-gold shadow-[0_0_20px_rgba(232,184,109,0.12)] transition-all duration-300 hover:bg-ember-gold hover:text-ink-950 hover:shadow-[0_0_30px_rgba(232,184,109,0.35)] focus-visible:outline-2 focus-visible:outline-ember-gold cursor-pointer"
        >
          {pageContent.hero.ctaText}
          <div className="w-6 h-6 rounded-full bg-ember-gold/10 group-hover:bg-ink-950/10 flex items-center justify-center transition-all duration-300">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </div>
        </button>
      </div>

      {/* Scroll Cue */}
      <div
        ref={scrollCueRef}
        onClick={handleScrollClick}
        className="z-10 mt-6 flex flex-col items-center gap-2 cursor-pointer text-slate-400/60 hover:text-signal-teal transition-colors duration-300"
      >
        <span className="font-sans text-xs font-medium tracking-[0.18em] uppercase">Scroll to explore</span>
        <div className="relative h-10 w-6 rounded-full border-2 border-slate-400/40 flex items-start justify-center p-1">
          <div className="h-2 w-1.5 rounded-full bg-slate-400/60 animate-bounce mt-1" />
        </div>
      </div>
    </section>
  );
}

