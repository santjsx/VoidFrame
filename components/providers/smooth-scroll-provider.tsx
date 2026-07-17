"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import { gsap } from "@/lib/animation/gsap-config";

function ScrollTickerSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    function syncTicker(time: number) {
      lenis?.raf(time * 1000); // GSAP ticker time is in seconds; Lenis wants ms
    }

    gsap.ticker.add(syncTicker);
    gsap.ticker.lagSmoothing(0); // don't let GSAP "catch up" after a stall — causes jumps

    return () => {
      gsap.ticker.remove(syncTicker);
    };
  }, [lenis]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      autoRaf={false} // critical: GSAP ticker owns the RAF loop, not Lenis
      options={{
        lerp: 0.1,          // smoothing factor — lower = smoother/slower catch-up
        syncTouch: false,   // leave native touch scroll alone on mobile for feel + perf
      }}
    >
      <ScrollTickerSync />
      {children}
    </ReactLenis>
  );
}
