# Frontend Technical Specification — Scrollytelling Landing Page

## 1. Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16** (App Router, Turbopack default) | React 19.2 comes bundled via the App Router's canary channel |
| Language | **TypeScript**, `strict: true` | No `any` in section/animation code — scroll math bugs are painful to debug untyped |
| Styling | **Tailwind CSS v4** | CSS-first config via `@theme` in `globals.css` — no `tailwind.config.js` needed |
| Scroll physics | **`lenis`** (formerly `@studio-freight/lenis`, now maintained by Darkroom Engineering) + `lenis/react` adapter | Package was renamed — make sure you install `lenis`, not the deprecated `@studio-freight/*` packages |
| Scroll animation | **`gsap`** + `ScrollTrigger` plugin + **`@gsap/react`**'s `useGSAP` hook | Core GSAP + ScrollTrigger are free and sufficient for pin/scrub/parallax. `SplitText` and `ScrollSmoother` are Club GreenSock (paid) plugins — not required for this spec, but worth it later for text-reveal polish |
| Icons | `lucide-react` | Matches the monospace/technical aesthetic |
| Class variance | `clsx` + `tailwind-merge` (or `cva`) | Keeps section components' conditional classNames readable |
| Fonts | `next/font/google` or `next/font/local` | Self-hosted at build time, zero extra network request |
| Deployment | Vercel | Zero-config for this stack |
| Node | 20+ (LTS) | Required by Next.js 16 and Tailwind v4 |

**package.json (core dependencies, illustrative):**

```json
{
  "dependencies": {
    "next": "^16.2.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "gsap": "^3.12.0",
    "@gsap/react": "^2.1.0",
    "lenis": "^1.3.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.5.0",
    "lucide-react": "^0.400.0"
  },
  "devDependencies": {
    "typescript": "^5.6.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/postcss": "^4.0.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^16.2.0",
    "prettier": "^3.3.0"
  }
}
```

Pin exact versions when you actually install — check `npm view <pkg> version` at build time rather than trusting the numbers above verbatim.

---

## 2. Core Animation Infrastructure

This is the part of the stack most likely to break subtly, so it gets the most detail.

### 2.1 The single-RAF-loop rule

Lenis and GSAP each want to run their own `requestAnimationFrame` loop. If you let them run independently, ScrollTrigger reads a stale scroll position and animations lag or stutter by a frame or two. **The fix: let GSAP's ticker drive Lenis, and turn Lenis's own autoRaf off.**

```tsx
// components/providers/smooth-scroll-provider.tsx
"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenis = useLenis(); // exposes the underlying instance

  useEffect(() => {
    function syncTicker(time: number) {
      lenis?.raf(time * 1000); // GSAP ticker time is in seconds; Lenis wants ms
    }
    gsap.ticker.add(syncTicker);
    gsap.ticker.lagSmoothing(0); // don't let GSAP "catch up" after a stall — causes jumps

    return () => gsap.ticker.remove(syncTicker);
  }, [lenis]);

  return (
    <ReactLenis
      root
      autoRaf={false} // critical: GSAP ticker owns the RAF loop, not Lenis
      options={{
        lerp: 0.1,          // smoothing factor — lower = smoother/slower catch-up
        syncTouch: false,   // leave native touch scroll alone on mobile for feel + perf
      }}
    >
      {children}
    </ReactLenis>
  );
}
```

Also wire `lenis.on('scroll', ScrollTrigger.update)` if you're not using the React adapter's automatic wiring — check the current `lenis/react` README, since the adapter has absorbed some of this manual wiring in recent versions.

### 2.2 Scoping GSAP with `useGSAP`

Never create `ScrollTrigger` instances in module scope or bare `useEffect` — use `@gsap/react`'s `useGSAP` hook, which wraps `gsap.context()` and auto-reverts/kills all tweens and triggers on unmount. This matters a lot in Next.js dev mode (fast refresh) and on route change, where leaked triggers are the #1 source of "animation fires twice" or "pin position is wrong after navigating back" bugs.

```tsx
// components/sections/reveal-section.tsx
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function RevealSection({ data }: { data: RevealSectionData }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        gsap.timeline({
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: "+=100%",
            scrub: 1,
            pin: true,
          },
        })
          .from(".reveal-media", { scale: 0.85, opacity: 0, ease: "power2.out" })
          .from(".reveal-copy", { y: 40, opacity: 0, ease: "power2.out" }, "<0.1");
      });

      return () => mm.revert(); // cleans up the matchMedia-scoped timelines too
    },
    { scope: container }
  );

  return <div ref={container} className="reveal-section">{/* ... */}</div>;
}
```

### 2.3 Conventions

- **Every pinned/scrubbed animation lives inside a `gsap.matchMedia()` breakpoint check.** Desktop gets the full pin+scrub treatment; mobile gets a lighter variant (§6).
- **Name your eases once, reuse everywhere**: register 2–3 custom eases in `lib/animation/gsap-config.ts` (e.g., a signature "confident" ease) rather than picking a different curve per component.
- **`ScrollTrigger.refresh()`** on font load completion (`document.fonts.ready`) and after any layout-shifting async content, since pin start/end positions are calculated from layout and will be wrong if measured before fonts/images settle.

---

## 3. Section Component Pattern

Treat each scrollytelling section as the same shape, so the pattern is predictable:

```
<Section>
  <SectionEyebrow />      — mono label, e.g. "02 / 06"
  <SectionHeadline />     — display font, the "peak" moment of the section
  <SectionBody />         — supporting copy, body font
  <SectionMedia />        — image/illustration/mockup, the thing that parallaxes
</Section>
```

Build one generic `<ScrollytellingSection>` component that accepts a `variant` (`pin-scrub`, `parallax`, `simple-reveal`) rather than writing bespoke GSAP code seven times. This keeps the animation logic testable in one place and makes the Design Spec's per-section choreography table (see `03-ui-design-spec.md` §5) map directly onto a `variant` prop.

---

## 4. Responsive / Mobile Strategy

Pin-and-scrub scrollytelling is a desktop-native pattern — pinning fights awkwardly with mobile browser chrome (address bar show/hide) and momentum scrolling. Rather than force the desktop pattern down to mobile:

| Breakpoint | Behavior |
|---|---|
| `≥ 1024px` (desktop) | Full pin + scrub + parallax, as designed |
| `640px – 1023px` (tablet) | Pin retained where layout allows; scrub distances shortened; parallax amplitude reduced ~50% |
| `< 640px` (mobile) | **No pinning.** Sections become simple scroll-reveal (fade/slide-in on enter, once, via `IntersectionObserver` or a lightweight non-pinned `ScrollTrigger`). This is not a "lesser" experience — it's the correct interaction pattern for the device. |
| `prefers-reduced-motion: reduce` (any device) | All motion reduces to opacity fades only, no transform-based movement, no pinning |

Implement the breakpoint split via `gsap.matchMedia()` (§2.3) rather than separate component trees — one component, three animation configs.

On mobile specifically, set Lenis's `syncTouch: false` (already shown above) — trying to override native touch scroll physics on mobile tends to feel worse, not better, and costs performance.

---

## 5. Accessibility Implementation

- **`useReducedMotion` hook** wrapping `window.matchMedia('(prefers-reduced-motion: reduce)')`, consumed by the animation provider and every section — gate all `gsap.matchMedia()` "motion" branches behind it.
- **Focus visibility**: Tailwind's `focus-visible:` utilities on every interactive element (nav links, CTA button) — pinned sections must not trap or skip keyboard focus order. Test tabbing through the whole page with animations running.
- **Semantic structure independent of animation**: headings (`h1`–`h3`), landmark regions (`<nav>`, `<main>`, `<footer>`), and alt text on every meaningful image exist regardless of whether GSAP has initialized.
- **No auto-playing audio**, and any background video is muted, has a pause control, and respects reduced-motion (swap to a static poster frame).

---

## 6. Performance Practices

- **Dynamic import the animation stack**: 
  ```tsx
  const SmoothScrollProvider = dynamic(
    () => import("@/components/providers/smooth-scroll-provider").then(m => m.SmoothScrollProvider),
    { ssr: false }
  );
  ```
  keeps GSAP/Lenis out of the server bundle and off the critical rendering path.
- **`next/image`** everywhere, with explicit `sizes` matching actual rendered width at each breakpoint — prevents over-fetching full-res images on mobile.
- **`next/font`** with `display: "swap"` and subsetting — avoid layout shift and unnecessary font weight downloads (only load the weights the design spec actually uses).
- **Avoid `will-change` blanket application** — apply it only on the specific transform-animated element just before animation starts (GSAP can do this automatically via `force3D: true` on the tween), and remove it after, since overuse hurts memory/compositing on lower-end devices.
- **Bundle analysis**: run `@next/bundle-analyzer` before shipping to confirm GSAP/ScrollTrigger/Lenis are the only heavy additions and nothing accidentally pulled in the full GSAP bonus-plugins bundle.

---

## 7. State Management

You don't need Redux/Zustand/Jotai for this project. State needed:
- Lenis instance + scroll progress → provided via the `SmoothScrollProvider`'s context, consumed by `useLenis()` where a component needs current scroll position (e.g., the progress rail).
- Active section index (for the "02 / 06" label) → derived from a `ScrollTrigger` callback (`onToggle`/`onUpdate`) updating a small piece of local state or a lightweight context — no need for a global store.

If the project grows (e.g., a persistent audio toggle, a theme switch), a small `useState`/Context pattern is still enough. Reach for Zustand only if prop-drilling becomes genuinely painful.

---

## 8. Testing Strategy

| Layer | Approach |
|---|---|
| Unit | Vitest for content/utility logic (e.g., content model validation) — not for animation timelines, which are better verified visually |
| Visual/E2E | Playwright: scroll the page programmatically to key breakpoints and screenshot-diff each pinned section's "resting" frame; catches regressions in layout/pin positioning after dependency updates |
| Manual device pass | Required before every release — real iOS Safari and a mid-tier Android device, not just Chrome DevTools throttling, since Lenis/ScrollTrigger behavior around browser chrome differs meaningfully from desktop emulation |
| Accessibility | axe-core automated pass + manual keyboard-only pass + `prefers-reduced-motion` toggle pass |

---

## 9. Deployment

- **Build command**: `next build` (Turbopack production build)
- **Environment variables**: only needed if a contact form exists (`RESEND_API_KEY` or equivalent) — set in Vercel project settings, never committed
- **Preview-first workflow**: every PR's preview URL is where you actually judge scroll feel — local dev server performance is not representative
- **Post-deploy check**: run Lighthouse against the production URL (not localhost) for the real Core Web Vitals numbers referenced in the System Architecture doc's performance budget

---

## 10. Coding Conventions

- ESLint (`eslint-config-next`) + Prettier, enforced via a pre-commit hook (husky + lint-staged) or CI check.
- Component files: one section per file, colocated with its own types if section-specific.
- Naming: `kebab-case` filenames, `PascalCase` components, `camelCase` functions/hooks, `SCREAMING_SNAKE_CASE` only for true constants.
- Every `"use client"` boundary should be as small and as low in the tree as possible — don't mark a whole page client-side just because one section needs GSAP.

---

*Next document: **03-ui-design-spec.md** covers the visual design system, section-by-section content/motion choreography, and the UX-law rationale behind the key interaction decisions.*
