"use client";

import { useEffect, useState } from "react";
import { gsap } from "@/lib/animation/gsap-config";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function ScrollProgressRail() {
  const [activeSection, setActiveSection] = useState("01");
  const [progress, setProgress] = useState(0);
  const isReduced = useReducedMotion();

  useEffect(() => {
    if (isReduced) return;

    // 1. Sync the overall page scroll progress
    const progressTween = gsap.to({}, {
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.1,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      },
    });

    // 2. Track which section index is currently in the center of the viewport
    const sections = gsap.utils.toArray("[data-section-index]");
    const triggers = sections.map((sec: any) => {
      const index = sec.getAttribute("data-section-index");
      return ScrollTrigger.create({
        trigger: sec,
        start: "top 40%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) {
            setActiveSection(index);
          }
        },
      });
    });

    return () => {
      progressTween.scrollTrigger?.kill();
      triggers.forEach((t) => t.kill());
    };
  }, [isReduced]);

  if (isReduced) return null;

  return (
    <div className="fixed left-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-6 lg:flex">
      {/* Current Index */}
      <span className="font-sans text-xs font-semibold tracking-widest text-ember-gold transition-all duration-300">
        {activeSection}
      </span>

      {/* Vertical Rail Track */}
      <div className="relative h-48 w-[2px] overflow-hidden rounded-full bg-slate-400/20">
        {/* Active Progress Fill */}
        <div
          className="absolute top-0 left-0 w-full bg-signal-teal transition-all duration-75 ease-out rounded-full"
          style={{ height: `${progress * 100}%` }}
        />
      </div>

      {/* Max Index */}
      <span className="font-sans text-xs font-medium tracking-widest text-slate-400/50">
        07
      </span>
    </div>
  );
}
