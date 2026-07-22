# VoidFrame

[![Next.js](https://img.shields.io/badge/Next.js-16.2.10-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38BDF8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15.0-88CE02?style=flat-square&logo=greensock)](https://greensock.com/gsap/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

> A high-performance, narrative-driven scrollytelling web application crafted with Next.js 16 (App Router), React 19, GSAP ScrollTrigger, Lenis Smooth Scroll, and Tailwind CSS v4.

---

## 📖 Overview

**VoidFrame** is an agency-grade, single-page scrollytelling experience designed around visual impact and liquid-smooth client performance. Built as a narrative marketing layout, it seamlessly combines React Server Components (RSC) for zero-JS initial page loads with isolated client-side animation islands.

### ✨ Key Features

- **⚡ 60 FPS Scrollytelling Engine**: Multi-stage pinned scroll triggers, staggered section reveals, and horizontal sequence scrubbers driven by GSAP 3.15 and `@gsap/react`.
- **📜 Liquid Smooth Scrolling**: Synchronized Lenis smooth scroll provider integrated directly into the GSAP ticker loop for unified frame timing across high-refresh displays.
- **🏝️ Server-First Architecture**: Built on Next.js 16 App Router using Static Site Generation (SSG). Structural copy and page shells ship zero client JavaScript.
- **🎨 Modern Design Tokens**: Tailwind CSS v4 tokenized styling with dynamic glassmorphism, glowing accents (`#3ECFB2`), custom dark mode palettes (`#090D16`), ambient background blobs, and fine-tuned micro-interactions.
- **♿ Accessibility First**: Built-in support for `prefers-reduced-motion`. Complex scroll pins automatically degrade gracefully into static layouts for users with motion sensitivity.
- **📱 Fully Responsive**: Fluid typography and custom layout scaling tailored across mobile, tablet, and ultra-wide viewports.

---

## 🛠️ Tech Stack

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) | `16.2.10` | App Router, Server Components, SSG build pipeline |
| **UI Library** | [React](https://react.dev/) | `19.2.4` | Component architecture & concurrent rendering |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `v4.0` | Utility-first styling & CSS token architecture |
| **Scroll Engine** | [Lenis](https://lenis.darkroom.engineering/) | `1.3.25` | Smooth scroll physics & momentum normalization |
| **Animation** | [GSAP](https://greensock.com/gsap/) | `3.15.0` | ScrollTrigger pinning, scrubbed timelines, transform controls |
| **Icons** | [Lucide React](https://lucide.dev/) | `1.24.0` | Modern, lightweight UI icon set |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | `v5` | End-to-end type safety |

---

## 📁 Repository Structure

```
scrollytelling-landing/
├── app/
│   ├── api/                 # Backend route handlers (optional form endpoints)
│   ├── favicon.ico          # Application favicon
│   ├── globals.css          # Tailwind CSS v4 imports, @theme design tokens, ambient background styling
│   ├── layout.tsx           # Root layout with font optimization & metadata
│   └── page.tsx             # Main scrollytelling entrypoint (RSC + Client Islands)
├── components/
│   ├── providers/
│   │   └── smooth-scroll-provider.tsx # Lenis + GSAP ticker synchronization hook
│   ├── sections/            # Core narrative sections
│   │   ├── hero-section.tsx    # Pinned atmospheric hero with animated typography
│   │   ├── problem-section.tsx # Interactive pain-point grid reveal
│   │   ├── reveal-section.tsx  # Multi-step feature showcase
│   │   ├── process-section.tsx # Horizontal timeline process scrubber
│   │   ├── proof-section.tsx   # Social proof & key telemetry metrics
│   │   ├── stack-section.tsx   # Tech stack showcase grid
│   │   └── cta-section.tsx     # High-conversion interactive CTA & contact form
│   └── ui/
│       └── scroll-progress-rail.tsx # Fixed side indicator & progress bar
├── hooks/
│   └── use-reduced-motion.ts # Custom hook detecting OS accessibility settings
├── lib/
│   ├── animation/
│   │   └── gsap-config.ts   # GSAP & ScrollTrigger initialization & plugin registration
│   └── content/
│       └── sections.ts      # Typed content dictionary isolating copy from component logic
├── public/                  # Static assets & graphics
├── next.config.ts           # Next.js compiler & build configuration
├── postcss.config.mjs       # Tailwind v4 PostCSS configuration
└── tsconfig.json            # TypeScript compiler configuration
```

---

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed on your local development machine:

- **Node.js**: `v18.18.0` or higher (recommended: `v20+`)
- **Package Manager**: `npm` (v9+), `pnpm`, or `yarn`

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/santjsx/VoidFrame.git
   cd VoidFrame
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **View in browser**
   Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 📜 Available Scripts

In the project directory, you can run the following commands:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack fast refresh. |
| `npm run build` | Compiles the production build (SSG static bundle). |
| `npm run start` | Serves the optimized production build locally. |
| `npm run lint` | Runs ESLint to check for code style issues and syntax errors. |

---

## 💡 Architecture & Performance Highlights

### 🔄 GSAP + Lenis Ticker Synchronization
To eliminate micro-stutter and frame mismatch on high-refresh-rate displays (120Hz+), Lenis's scroll update loop is explicitly piped into GSAP's central `gsap.ticker`.

```typescript
// Synchronize Lenis scroll updates with GSAP's animation ticker
const lenis = new Lenis({ duration: 1.2, smoothWheel: true });

function update(time: number) {
  lenis.raf(time * 1000);
}

gsap.ticker.add(update);
gsap.ticker.lagSmoothing(0);
```

### 🧹 Memory & Trigger Scoping
Every animated section utilizes `@gsap/react`'s `useGSAP` hook or explicit `gsap.context()` wrappers. This guarantees all `ScrollTrigger` instances, pins, and timelines are cleanly garbage collected on component unmount or hot module updates, preventing memory leaks.

### ♿ Reduced Motion Support
VoidFrame detects user OS motion preferences (`prefers-reduced-motion: reduce`) via a custom hook ([use-reduced-motion.ts](file:///c:/Users/heysa/Documents/Dev/001/hooks/use-reduced-motion.ts)). When active, heavy scrub timelines and section pins are bypassed, instantly presenting accessible static content.

---

## 🌐 Deployment

VoidFrame is optimized for zero-overhead static deployment on edge networks like **Vercel** or **Cloudflare Pages**.

### Deploying to Vercel

1. Push your repository to GitHub / GitLab.
2. Import the project into [Vercel](https://vercel.com/new).
3. Vercel will automatically detect Next.js and apply the build command (`npm run build`) and output directory (`.next`).
4. Click **Deploy**.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">Crafted with precision by <strong>VoidFrame Studio</strong>.</p>
