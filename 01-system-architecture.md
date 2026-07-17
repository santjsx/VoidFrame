# System Architecture — Scrollytelling Landing Page

## 1. Project Summary

A single-page, narrative-driven marketing/portfolio site. Sections pin, parallax, and animate as the visitor scrolls. There is no user account system, no database of business records, and (in the default scope) no dynamic content that changes per-visitor. This is an important architectural fact: **the hard problem here is client-side animation performance, not backend complexity.** The architecture below is deliberately lightweight on the server side and heavy on discipline for the animation/render pipeline.

**Non-goals (explicitly out of scope unless you tell me otherwise):**
- No authentication or user accounts
- No relational database
- No admin dashboard
- No multi-tenant / multi-page CMS-driven site (v1 is one page — extensibility path is covered in §12)

---

## 2. High-Level Architecture

```
                         ┌───────────────────────────────┐
                         │           Visitor              │
                         └───────────────┬────────────────┘
                                         │ HTTPS
                                         ▼
                         ┌───────────────────────────────┐
                         │      Vercel Edge Network        │
                         │  (CDN cache of static HTML/JS)  │
                         └───────────────┬────────────────┘
                                         │
                                         ▼
                         ┌───────────────────────────────┐
                         │        Next.js App (SSG)        │
                         │  ┌───────────────────────────┐  │
                         │  │ Server Components (RSC)   │  │  ← static content,
                         │  │ - page shell, copy, SEO    │  │    zero client JS
                         │  └───────────────────────────┘  │
                         │  ┌───────────────────────────┐  │
                         │  │ Client Components          │  │  ← "use client"
                         │  │ - Lenis smooth scroll      │  │    islands only
                         │  │ - GSAP / ScrollTrigger     │  │
                         │  │ - Interactive UI            │  │
                         │  └───────────────────────────┘  │
                         └───────────────┬────────────────┘
                                         │ (optional) form submit
                                         ▼
                         ┌───────────────────────────────┐
                         │  Server Action / API Route      │
                         │  → email service (Resend, etc.) │
                         └───────────────────────────────┘
```

The site ships as static HTML/CSS with hydrated "islands" of interactivity — the animation layer — rather than a fully client-rendered SPA. This keeps first paint fast and lets the animation code be the only thing that's genuinely expensive.

---

## 3. Rendering Strategy

| Concern | Decision | Why |
|---|---|---|
| Page rendering | **Static Site Generation (SSG)** at build time | Content doesn't change per-request; fastest possible TTFB, fully cacheable on the CDN edge |
| Revalidation | None by default (pure static). Add **ISR** (`export const revalidate = N`) only if content later moves to a CMS | Avoids unnecessary server compute for a page that rarely changes |
| Interactivity boundary | React Server Components for structure/copy; `"use client"` boundary drawn around the smallest possible subtree (the animation provider + each animated section) | Server Components ship zero JS; only the client islands that actually need Lenis/GSAP pay the JS cost |
| Bundler | Turbopack (default in current Next.js) | Faster local builds; no custom webpack config needed for this project |

---

## 4. Layered Architecture

**Layer 1 — Presentation (Server Components)**
Page shell, semantic HTML, copy, metadata, structured data (JSON-LD), `next/image` definitions. This layer must render a complete, readable page **even with JavaScript disabled** — animation is progressive enhancement on top of it, never a requirement for reading the content.

**Layer 2 — Animation Orchestration (Client Components)**
- A single `SmoothScrollProvider` client component mounts once near the root and owns the Lenis instance.
- A `useScrollAnimation` (or `@gsap/react`'s `useGSAP`) hook wraps `gsap.context()` per section so animations are scoped and cleaned up on unmount.
- `ScrollTrigger` instances are created inside that scoped context — never in module scope — so hot reload, route changes, and unmounts don't leak triggers.

**Layer 3 — Content Model**
Copy and section data live in typed content files (`content/sections.ts`), not hardcoded in components. This is not a CMS, but it means non-technical edits (headline copy, stat numbers) don't require touching animation code, and it's a clean seam if you outgrow static content later.

**Layer 4 — Asset Delivery**
Images via `next/image` (automatic AVIF/WebP, responsive `sizes`), fonts via `next/font` (self-hosted, zero layout shift), any video backgrounds served compressed and lazy-loaded, decorative gradient blobs done in CSS/SVG rather than large raster images where possible.

**Layer 5 — Optional Backend Surface**
If there's a contact/waitlist form: one Next.js Server Action or Route Handler that validates input server-side and forwards to a transactional email provider (Resend/Postmark) or a form backend (Formspree). No database required unless you want to persist submissions — if so, a lightweight option (Supabase/Postgres via Vercel Postgres) is the natural add.

---

## 5. Repository Structure

```
scrollytelling-landing/
├── app/
│   ├── layout.tsx              # root layout, fonts, metadata
│   ├── page.tsx                # the single scrollytelling page (RSC)
│   ├── globals.css             # Tailwind v4 @import + @theme tokens
│   └── api/
│       └── contact/route.ts    # optional form handler
├── components/
│   ├── providers/
│   │   └── smooth-scroll-provider.tsx   # Lenis + GSAP ticker sync ("use client")
│   ├── sections/
│   │   ├── hero-section.tsx
│   │   ├── problem-section.tsx
│   │   ├── reveal-section.tsx           # reusable pinned "feature reveal" panel
│   │   ├── process-section.tsx
│   │   ├── proof-section.tsx
│   │   ├── stack-section.tsx
│   │   └── cta-section.tsx
│   ├── ui/
│   │   ├── scroll-progress-rail.tsx     # signature element
│   │   └── section-index-label.tsx
│   └── layout/
│       ├── nav.tsx
│       └── footer.tsx
├── lib/
│   ├── animation/
│   │   ├── gsap-config.ts       # plugin registration, custom eases
│   │   └── use-scroll-trigger.ts
│   └── content/
│       └── sections.ts          # typed copy/data for every section
├── hooks/
│   └── use-reduced-motion.ts
├── public/
│   └── (optimized static assets)
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 6. Content Model

Even without a CMS, treat content as data:

```ts
// lib/content/sections.ts
export interface RevealSection {
  id: string;
  eyebrow: string;
  headline: string;
  body: string;
  media: { src: string; alt: string };
}

export const revealSections: RevealSection[] = [ /* ... */ ];
```

Components import from here rather than hardcoding strings. This is the seam to swap in a headless CMS (Sanity, Contentful, Payload) later without touching animation logic — you'd only change where `revealSections` is fetched from (build-time `generateStaticParams`/`fetch` instead of a static import).

---

## 7. Third-Party Services

| Service | Purpose | Notes |
|---|---|---|
| **Vercel** | Hosting, CDN, preview deployments | Zero-config for Next.js; free tier is enough for a portfolio site |
| **Vercel Analytics** or **Plausible** | Privacy-friendly pageview/engagement tracking | Skip Google Analytics unless you specifically need it — lighter script, faster page |
| **Resend / Formspree** | Contact/waitlist form delivery | Only if a form exists; keeps you from standing up a database |
| **Sentry** (optional) | Client error monitoring | Useful once the animation code gets complex — catches ScrollTrigger/RAF errors in the wild |
| **Google Fonts / self-hosted via `next/font`** | Typography | Prefer `next/font/local` or `next/font/google` — both self-host at build time, no runtime request to Google |

---

## 8. Environments & CI/CD

```
Local (dev) ──push──▶ GitHub ──▶ Vercel Preview Deployment ──▶ manual review ──▶ merge to main ──▶ Vercel Production
```

- **Local**: `.env.local` for any API keys (e.g., `RESEND_API_KEY`), never committed.
- **Preview**: every PR gets an auto-generated preview URL — this is where you review scroll behavior and animation timing before merging, since local dev and production performance can differ (Turbopack dev server is not representative of production bundle behavior).
- **Production**: `main` branch auto-deploys. No staging environment is necessary for a project this size; previews cover that role.

---

## 9. Performance Architecture

Performance is an architectural decision here, not a UI afterthought, because the entire pitch of a scrollytelling page is that it *feels* expensive — janky scroll undermines the whole premise.

- **Code-splitting the animation stack**: GSAP + ScrollTrigger + Lenis should be dynamically imported (`next/dynamic` with `ssr: false`) inside the client provider so they never enter the server bundle and don't block first paint.
- **Single RAF loop**: Lenis and GSAP must share one `requestAnimationFrame` loop (see Frontend Spec §4) — running two independent loops is the single most common cause of scroll jank in this stack.
- **Budget targets** (Core Web Vitals, measured on a throttled mid-tier mobile profile):
  - LCP < 2.5s
  - INP < 200ms
  - CLS < 0.1
  - Custom: scroll-locked sections must sustain ≥ 55fps on a mid-tier Android device
- **Image weight budget**: hero + decorative imagery compressed and served at the correct breakpoint size; total page weight target under ~2.5MB on first load, excluding fonts (which are subset and self-hosted).

---

## 10. Security Considerations

Minimal attack surface by design (no auth, no DB), but still:
- CSP headers set in `next.config.ts` / middleware, allowing only the script sources you actually use.
- Any form input (Layer 5) is validated and sanitized server-side before forwarding — never trust client validation alone.
- Dependency hygiene: `npm audit` / Dependabot on the GSAP/Lenis/Next.js trio, since this stack updates frequently.
- No secrets in client components — API keys for the email provider stay server-side (Server Action or Route Handler only).

---

## 11. Accessibility & Device Constraints as Architecture

These are load-bearing architectural rules, not polish:
- **`prefers-reduced-motion` kill-switch**: the animation provider checks this media query and, if set, either skips ScrollTrigger pinning entirely or reduces it to simple opacity fades. This branch must exist at the architecture level (a hook consumed by every section), not be bolted on per-component.
- **Content must render without JS.** Because Layer 1 is Server Components, a visitor with JS disabled (or a crawler) still gets full readable content — animation is additive.
- **Low-power/low-end fallback**: consider a lightweight runtime check (e.g., `navigator.hardwareConcurrency`, connection type via `navigator.connection.saveData`) to downgrade motion complexity, in addition to the reduced-motion preference.

---

## 12. Scalability & Future Extensibility

This is a single static page, so "scaling" is mostly about CDN cache hits, which Vercel handles automatically. The extensibility paths worth planning for:

1. **Headless CMS integration** — swap the static `content/sections.ts` import for a build-time fetch from Sanity/Contentful/Payload. No component changes needed if the shape stays the same.
2. **Multiple case-study pages** — if this becomes a template reused across projects, extract the section components into a shared package/dir and parameterize by a route param (`/work/[slug]`).
3. **i18n** — Next.js App Router's built-in i18n routing if the audience becomes multilingual.
4. **Backend growth** — if the contact form needs persistence, add Vercel Postgres or Supabase behind the existing Route Handler; the frontend doesn't need to change.

---

## 13. Browser & Device Support Matrix

| Browser | Support level |
|---|---|
| Chrome/Edge (last 2 versions) | Full support, primary target |
| Safari 16.4+ (desktop & iOS) | Full support — required floor for Tailwind v4's modern CSS features |
| Firefox 128+ | Full support |
| Older browsers (IE, legacy Safari) | Not supported — graceful degradation only (static content still renders; animation simply won't run) |
| Mobile (iOS Safari, Chrome Android) | Simplified motion set (see Frontend Spec §6) — pin-heavy scrollytelling is desktop-first by nature; mobile gets a lighter-weight adaptation, not a stripped experience |

---

*Next document: **02-frontend-spec.md** covers the concrete implementation details (exact packages, the Lenis/GSAP sync pattern, component patterns, and responsive/accessibility code strategy) that this architecture assumes.*
