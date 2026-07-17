# UI/UX Design Specification — Scrollytelling Landing Page

## 1. Design Direction

The brief itself (the reference card you shared) already pins down a visual point of view: a dark, gradient-blurred backdrop; a bold, rounded, confident display typeface for headlines; a monospace face for supporting/technical copy; a warm gold accent picking out key terms. That's a distinctive combination — not the "cream + terracotta" or "flat near-black + single neon" defaults — so this spec follows it directly rather than substituting a generic template look.

**Signature element**: a vertical **scroll progress rail** fixed to the left edge of the viewport — a thin track that fills with the gold accent as the visitor descends through the page, with a small mono-font index (`02 / 06`) that ticks over at each section. This is the one thing this page will be remembered by: it makes the scrollytelling structure *visible*, turning "trust me, keep scrolling" into a legible progress signal.

---

## 2. Design Tokens

### 2.1 Color

| Token | Hex | Role |
|---|---|---|
| `--ink-950` | `#0A0E14` | Primary background (near-black, cool undertone) |
| `--violet-950` | `#1B1330` | Secondary gradient stop — the purple blur in dark sections |
| `--signal-teal` | `#3ECFB2` | Primary accent — links, active states, progress rail track |
| `--ember-gold` | `#E8B86D` | Secondary accent — emphasis words, the "Stack:" style callouts, CTA |
| `--fog-100` | `#EDEFF3` | Primary text on dark backgrounds |
| `--slate-400` | `#8A93A6` | Secondary/muted text, captions |

Background sections use a slow-drifting radial gradient between `--ink-950` and `--violet-950` (matching the blurred-blob feel of the reference image) rather than a flat fill — this is what keeps "dark theme" from reading as the generic AI-default near-black. Teal and gold are used as a *duotone pair*, never both at full saturation in the same sentence — one leads per section to avoid visual noise.

Contrast check: `--fog-100` on `--ink-950` ≈ 15.8:1 (AAA). `--ember-gold` on `--ink-950` ≈ 8.9:1 (AAA for large text, AA for body). `--signal-teal` on `--ink-950` ≈ 7.6:1 (AA/AAA). All pass for their intended use; verify again once final hex values are locked in code, since gradients can shift effective contrast at their darker/lighter ends.

### 2.2 Typography

| Role | Face | Notes |
|---|---|---|
| Display (headlines, section titles) | **Baloo 2**, weight 700–800 | Bold, rounded, confident — matches the reference card's headline treatment |
| Body (paragraph copy) | **Inter** or **Public Sans**, weight 400–500 | Deliberately *not* monospace for long-form paragraphs — mono at paragraph length hurts readability, so it's reserved for short, technical, or label-style text where it reads as a credibility signal rather than a wall of fixed-width text |
| Mono (labels, eyebrows, stack callouts, section index) | **JetBrains Mono**, weight 400–500 | Used exactly where the reference image uses it: short technical strings, not prose |

**Type scale** (fluid via `clamp()`, base 1rem = 16px):

| Level | Size | Usage |
|---|---|---|
| Display XL | `clamp(2.75rem, 6vw, 5.5rem)` | Hero headline |
| Display L | `clamp(2rem, 4vw, 3.5rem)` | Section headlines |
| Body L | `clamp(1.125rem, 1.5vw, 1.375rem)` | Hero subhead, section intros |
| Body M | `1rem` | Standard paragraph copy |
| Mono S | `0.875rem`, letter-spacing `0.02em` | Eyebrows, labels, stack list |

### 2.3 Layout & Spacing

- Base spacing unit: `0.25rem` (Tailwind v4 default scale — no custom override needed).
- Content max-width: `72rem` for text blocks (readability), full-bleed for media/backgrounds.
- Section vertical rhythm: pinned sections reserve `100vh` of visible frame but consume `150–200vh` of scroll distance (the extra distance is the scrub "runway" — see §5).

### 2.4 Motion Tokens

| Token | Value | Usage |
|---|---|---|
| `ease-confident` | `cubic-bezier(0.16, 1, 0.3, 1)` | Primary ease — entrances, reveals |
| `ease-settle` | `cubic-bezier(0.65, 0, 0.35, 1)` | Exits, pin releases |
| `duration-reveal` | `0.8s` (or scrub-driven, see below) | Standard non-scrubbed reveal |
| Lenis `lerp` | `0.1` | Smoothing factor for the whole-page scroll feel |

Only two eases in the whole page. Repetition of the same curve is what makes scroll motion feel authored rather than default-tweened.

---

## 3. Page Structure — Section-by-Section

| # | Section | Purpose | Layout | Motion pattern |
|---|---|---|---|---|
| 01 | **Hero** | First impression; states what this is in one sentence | Full-bleed, centered headline over the drifting gradient backdrop, scroll-cue at bottom | Ambient (background blobs drift continuously, independent of scroll); headline fades/rises in on load, not on scroll |
| 02 | **Context** | One sharp sentence establishing why this approach matters (the "problem") | Pinned, single centered statement, small supporting stat or line-drawn diagram | Pin + scrub: statement builds word-by-word or line-by-line as the visitor scrolls through the pin |
| 03–05 | **Reveal sequence** (2–4 panels) | The core demonstration — each panel shows one capability/feature | Pinned, split layout: copy on one side, media (mockup/illustration) on the other, swapping per panel | Pin + scrub: media parallaxes/scales in as copy swaps; this is the "expensive" moment — spend the most craft here |
| 06 | **Process** | How it comes together / how it's built | Horizontal stepped timeline (numbered — legitimate here, since it *is* a real sequence of steps) | Scrub-linked horizontal translate within a pinned vertical section |
| 07 | **Proof** | Credibility — testimonial, metric, or before/after | Staggered card reveal | Simple scroll-reveal, no pin — this section should feel calmer after the reveal sequence's intensity |
| 08 | **Stack / Craft** | Mirrors the reference card itself — "built with" callout in mono + gold | Centered, mono-styled list | Simple fade/stagger-in, deliberately quiet |
| 09 | **CTA / Close** | The one decisive action | Pinned, full-bleed, single large action | Pin briefly on entry (weight/emphasis), then release — this is the "end" the visitor remembers (see Peak-End Rule, §8) |

**Nav**: minimal, present but quiet — a small fixed mark (logo/mark) top-left, the progress rail as the real navigational feedback, no traditional multi-item nav bar (there's nowhere else to go on a single-page narrative).

---

## 4. Section Component Reference

Each section maps to one of three animation **variants** referenced in the Frontend Spec (`02-frontend-spec.md` §3):

- `pin-scrub` — sections 02, 03–05, 06, 09
- `parallax` — background elements within any pinned section (independent, slower-moving layers)
- `simple-reveal` — sections 01 (post-load), 07, 08

---

## 5. Animation Choreography

**Entrance (on scroll into view, non-pinned sections):**
`opacity 0 → 1`, `translateY(24px) → 0`, `ease-confident`, staggered `0.08s` between siblings. Runs once (`toggleActions: "play none none none"`), not on scroll-back-up — re-triggering on every re-entry reads as gimmicky, not premium.

**Pin + scrub (reveal sequence, sections 03–05):**
- `start: "top top"`, `end: "+=100%"` (one viewport-height of scroll = one full reveal cycle)
- `scrub: 1` (slight lag for physicality, not `scrub: true` which is instant and can feel mechanical)
- Media: `scale 0.85 → 1`, `opacity 0 → 1`
- Copy: `translateY(40px) → 0`, offset to start ~10% into the media's timeline (a slight stagger reads as directed, not simultaneous/robotic)

**Exit (pin release):**
`ease-settle`, quick (the exit should be less ceremonious than the entrance — the visitor's attention is already moving to the next section).

**Ambient background (hero only):**
Independent of scroll — a slow (`20–30s` loop), low-amplitude drift of the gradient blobs via a continuous GSAP timeline, paused entirely under `prefers-reduced-motion`.

---

## 6. Responsive Behavior

See Frontend Spec §4 for the implementation mechanics. Design-level summary:

- **Desktop (≥1024px)**: full pin/scrub/parallax as specified above.
- **Tablet (640–1023px)**: pin retained, scrub runway shortened to `+=60%`, parallax amplitude halved.
- **Mobile (<640px)**: no pinning — the reveal sequence becomes a vertical stack of simple-reveal cards in reading order. This is a *different but equally intentional* mobile design, not a degraded one: on mobile, the progress rail can move to a slim top progress bar instead of a left rail (avoids competing with thumb-reach zones).

---

## 7. Accessibility & Motion Safety

- Minimum body text contrast **4.5:1**, large text/display **3:1** — verified against actual gradient backdrop, not just the flat token values (check the darkest and lightest points of the gradient a text block can sit on).
- `prefers-reduced-motion: reduce` → all pin/scrub/parallax replaced with simple opacity fades; ambient background drift stops entirely.
- Every media element (mockup, illustration) has meaningful alt text describing what it shows, not just its filename.
- Focus states use a visible `--signal-teal` outline (not just a color change, which fails for low-vision/colorblind users) on every interactive element.
- No content is *exclusively* conveyed by motion — the scrub sequence in sections 03–05 reveals text that also exists in the DOM at full opacity for reduced-motion users, not text that only becomes legible via the animation.

---

## 8. Applicable Laws of UX

This page leans hard on unconventional scroll mechanics, so it's worth checking the design against established usability heuristics rather than assuming novelty alone reads as "premium." These are commonly referenced principles (popularized by Jon Yablonski's *Laws of UX*), applied specifically to this project:

- **Jakob's Law** — visitors spend most of their time on other sites, so despite the unconventional scroll behavior, keep universally-understood affordances intact: a visible scroll-cue on the hero, a CTA that looks and behaves like a button, no custom scrollbar hijacking beyond the smoothing itself.
- **Hick's Law** — more choices slow decisions. A single-path narrative with no traditional nav menu is actually the *correct* application here, not a limitation — there is deliberately one decision to make (the final CTA), not several competing ones.
- **Fitts's Law** — the CTA's target size and position matter more than its cleverness: make it large, place it where the pin naturally deposits the visitor's attention, and keep mobile tap targets ≥44px.
- **Miller's Law** — working memory holds roughly 7±2 items; cap the reveal sequence at 3–4 panels (per §3), not a longer parade of features, so the "peak" moments stay memorable rather than blurring together.
- **Peak-End Rule** — people judge an experience mostly by its most intense moment and its ending. This is the direct justification for concentrating the most craft in the reveal sequence (the peak) and giving the CTA section its own brief pin moment (the end) rather than spreading equal effort evenly across all nine sections.
- **Aesthetic-Usability Effect** — a well-crafted interface is perceived as more usable/trustworthy even before functionality is judged. This is the entire premise of the brief ("make a portfolio feel expensive") — it's a legitimate design goal, not just decoration, as long as it doesn't come at the cost of the accessibility/performance floor above.
- **Doherty Threshold** — perceived responsiveness degrades once feedback takes longer than ~400ms. Scrub-linked animation must track the scrollbar with no perceptible lag (this is exactly what the single-RAF-loop rule in the Frontend Spec protects), or the "premium" feeling inverts into "sluggish."
- **Von Restorff Effect** — the item that looks different is the one remembered. The gold accent is reserved almost entirely for the CTA and the one or two most important callouts, precisely so it keeps standing out rather than becoming ambient decoration.
- **Law of Prägnanz** — people perceive complex scenes in the simplest form possible. Even though the *underlying* GSAP timelines can be intricate, each pinned frame should read as one clear idea at a glance — one headline, one supporting image, not a cluttered composition.

---

## 9. Copy & Voice Guidelines

- Write from the visitor's side of the screen: describe what they'll be able to do or see, not how the animation system works.
- Keep the eyebrow/mono labels literal and short (`02 / 06`, `Built with`) — they're wayfinding, not personality.
- Headlines carry the "peak" weight; body copy stays plain, active-voice, no filler adjectives standing in for a real detail.
- The CTA button's label should be the exact action taken ("Start the project," not "Learn more" or "Submit").

---

## 10. Pre-Launch Design QA Checklist

- [ ] Tab through the entire page with a keyboard only — focus order matches visual/scroll order
- [ ] Toggle `prefers-reduced-motion` at the OS level and confirm every section still communicates its content
- [ ] Test on real iOS Safari and a mid-tier Android device, not just desktop DevTools throttling
- [ ] Verify contrast at the darkest and lightest points of the background gradient behind every text block
- [ ] Confirm the reveal sequence caps at 3–4 panels, not more
- [ ] Confirm only two eases and two accent colors are in active use across the whole page
- [ ] Run Lighthouse against the deployed (not local) URL and check against the performance budget in `01-system-architecture.md` §9

---

*This completes the three-document set: system architecture, frontend implementation spec, and UI/UX design spec (including applicable UX laws). Together they should be enough to start scaffolding the actual Next.js project.*
