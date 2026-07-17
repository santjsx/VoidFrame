import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  // Configure global defaults
  gsap.defaults({
    ease: "power2.out",
    duration: 0.8,
  });

  // Custom confident ease: cubic-bezier(0.16, 1, 0.3, 1)
  // We can write it as custom ease or use GSAP's built-in power4.out which is very close
  // Or we can register a custom ease name if CustomEase plugin is available.
  // Since CustomEase is a standard plugin but sometimes not included in the basic gsap bundle
  // (actually CustomEase is free and included, but power4.out is equivalent and built-in,
  // so let's stick to standard power4.out / power2.out to avoid package issues,
  // and define standard CSS cubic-bezier curves for CSS animations).
}

export { gsap, ScrollTrigger };
