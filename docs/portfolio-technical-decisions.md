# Portfolio Technical Decisions & Performance Baseline

**Phase:** 02 — Content Verification & Product Decisions  
**Status:** Pre-Redesign Architecture & Infrastructure Evaluation (historical baseline prior to the Violet & Butter rebuild; TypeScript `strict` mode, `@typescript-eslint/no-unused-vars`, `motion`, and Vite route/vendor chunking are now enabled in the rebuilt codebase)  
**Reference:** Pre-redesign repository audit baseline (external phase-01 document, not tracked in this repository)

---

## 1. Frontend Architecture Decisions

### 1.1 React 18 vs. React 19

| Criteria | React 18 (`^18.3.1` — Current) | React 19 |
|---|---|---|
| **Ecosystem Compatibility** | Universal compatibility with Radix UI, shadcn/ui, Framer Motion, and Lucide. | Mostly compatible, though some third-party peer dependencies occasionally lag or warn. |
| **Portfolio Value** | Provides all needed client/static capabilities without migration churn. | Server Actions and `use()` hooks primarily benefit full-stack/SSR apps, not a static portfolio. |
| **Maintenance** | Stable, already installed in the project. | Newer baseline if scaffolding fresh with Next.js 15+. |

- **Recommendation:** **Stay on React 18** if keeping Vite, or **use React 19 only if adopting a fresh Next.js/Astro template** where it is the default. Do not upgrade React solely for version novelty.

### 1.2 Vite SPA vs. Next.js vs. Astro

| Criteria | Vite + React SPA (Current) | Next.js (Static Export / App Router) | Astro (with React Islands) |
|---|---|---|---|
| **SEO** | Weakest out-of-the-box: crawlers receive an empty `<div id="root"></div>` and rely on JS execution. | Strong: pre-renders full HTML per route at build time (`output: 'export'` or SSR). | Strongest: ships 100% static HTML by default with zero JS unless hydrated. |
| **Static Generation** | Client-side only (unless adding custom prerender plugins). | Built-in SSG (`output: 'export'`) or hybrid SSR. | Built-in SSG by default. |
| **Performance** | Ships entire React + router + UI bundle upfront. | Good with route-level code splitting and `next/image`. | Best-in-class Lighthouse scores; ships minimal JS only for interactive islands. |
| **Deployment Simplicity** | Very simple (`dist/` static folder). | Simple on Vercel; static export works on GitHub Pages/Netlify. | Very simple (`dist/` static folder on any host). |
| **Future Extensibility** | Client-only; needs external services for forms/APIs. | Full-stack ready (API routes, Server Actions, MDX). | Great for MDX blogs/case studies + React islands for interactive UI. |
| **Portfolio Fit** | Good for fast iteration if SEO beyond basic meta tags is secondary. | Ideal if planning dynamic project pages, MDX case studies, and strong SEO. | Ideal for content-heavy static portfolios/blogs with maximum speed. |

- **Recommendation:**
  - **Primary Recommendation: Astro (with React + Tailwind + shadcn/ui islands)** *or* **Next.js (Static Export)** if Ehab wants strong SEO, fast First Contentful Paint, and dedicated `/projects/[slug]` case study pages.
  - **Pragmatic Alternative: Keep Vite + React SPA** *only* if the redesign remains a single-page portfolio and minimizing learning curve/rebuild time is the top priority (provided `vite-plugin-prerender` or similar is evaluated for SEO, and code splitting is added).
  - **Trade-off:** Astro/Next.js improves SEO and initial HTML paint significantly, at the cost of a small framework migration. Keeping Vite avoids framework migration but leaves SPA SEO limitations intact.

### 1.3 TypeScript Strict Mode

- **Pre-Redesign Baseline:** `tsconfig.json` and `tsconfig.app.json` disabled `strict`, `noImplicitAny`, and `strictNullChecks`, and `eslint.config.js` disabled `@typescript-eslint/no-unused-vars`. *(Updated in rebuild: strict mode and unused-vars linting are now enabled.)*
- **Recommendation:** **Enable full TypeScript strict mode (`"strict": true`)** and re-enable unused-variable linting from day one of the rebuild.
- **Rationale:** A portfolio with a structured data layer (`src/data/`) relies on strict null checks and interface enforcement to catch missing URLs, broken optional fields, and dead imports at compile time.

### 1.4 Tailwind CSS & shadcn/ui

- **Current State:** Tailwind CSS v3.4.17 + shadcn/ui (`components.json`), though `tailwind.config.ts` retains unused sidebar tokens and `darkMode: ["class"]`.
- **Recommendation:** **Keep Tailwind CSS and selective shadcn/ui primitives.**
- **Trade-off:** shadcn/ui gives accessible Radix primitives (`Tooltip`, `Dialog`, `Button`, `Badge`) without lock-in, but unused components and default template tokens should be stripped out during the rebuild.

### 1.5 Animation Library vs. CSS-Based Animation

| Criteria | CSS-Based Animations (Current) | Framer Motion / `motion` |
|---|---|---|
| **Bundle Cost** | 0 KB JS overhead. | ~30–40 KB gzipped (tree-shakeable with `LazyMotion`). |
| **Capabilities** | Good for hover states, simple keyframes, and transitions. | Superior for scroll-linked reveals, layout transitions, shared element animations, and accessible `useReducedMotion` orchestration. |
| **Current Codebase** | Custom keyframes (`leftRight`, `float`, `float-slow`) in `index.css` + inline `style` delays. | Not installed (though Ehab used `motion` in `Observex/webapp`). |

- **Recommendation:** **Use CSS/Tailwind transitions by default for micro-interactions, and add `motion` (`LazyMotion`) only if the chosen visual design requires orchestrated scroll reveals or layout transitions.** Always respect `prefers-reduced-motion`.

---

## 2. Hosting Decisions

| Criteria | GitHub Pages (Current) | Vercel | Netlify |
|---|---|---|---|
| **SEO & Routing** | Static only; SPA deep links return 404 without a `404.html` hack; no custom HTTP security headers. | Native SPA/SSG/SSR routing, clean URLs, custom `vercel.json` headers (CSP, caching). | Native SPA/SSG routing (`_redirects`), custom `_headers` file. |
| **Static Generation & CI/CD** | Requires manual GitHub Actions workflow (`deploy.yml`). | Zero-config GitHub integration + automatic PR preview deployments. | Zero-config GitHub integration + automatic PR preview deployments. |
| **Performance** | Standard GitHub CDN. | Global Edge Network, built-in image optimization (for Next.js). | Global CDN, asset optimization. |
| **Cost** | Free for public repos. | Free Hobby tier (sufficient for personal non-commercial portfolio). | Free Starter tier (sufficient for personal portfolio). |
| **Future Extensibility** | Static files only; cannot run contact form serverless functions. | Built-in Serverless/Edge Functions (contact forms, APIs). | Built-in Netlify Functions & native Netlify Forms. |

- **Recommendation:** **Migrate hosting to Vercel or Netlify** (Vercel is preferred if adopting Next.js or Astro; either works great for Vite).
- **Trade-off:** GitHub Pages is already configured with `ehab-sadiq.me` and costs nothing, so staying on GitHub Pages is acceptable *if* the site remains 100% static and a third-party form endpoint (e.g., Formspree/Web3Forms) is used. However, Vercel/Netlify provide PR previews, proper HTTP security headers, and clean routing for free.

---

## 3. Existing Performance Baseline & Risks

*(All observations verified from repository inspection; no live Lighthouse run was executed against production.)*

| Risk Area | Verified Finding in Current Repo | Impact |
|---|---|---|
| **1. Large GIF Asset** | `src/assets/web-design-layout.gif` is **10,052.7 KB (~10 MB)**, imported eagerly in `AboutSection.tsx`. `eurofabrics.webp` is also **2,646.7 KB (~2.6 MB)** for a single card thumbnail. | Severe LCP/bandwidth penalty, especially on mobile networks. |
| **2. Missing Lazy Loading** | Neither `HeroSection.tsx`, `AboutSection.tsx`, nor `ProjectCard.tsx` uses `loading="lazy"` or `decoding="async"` on below-the-fold images. | Forces all ~13 MB of visual assets to compete with initial render. |
| **3. Missing Code Splitting** | `App.tsx` eagerly imports `Index` and `NotFound`, and `Index.tsx` eagerly imports all 7 sections. | Single monolithic JS bundle even for routes/sections not yet viewed. |
| **4. Unnecessary Dependencies** | `@tanstack/react-query` is installed and wrapped in `QueryClientProvider` with **zero queries**. Both Radix Toast (`Toaster`) and `sonner` (`Sonner`) are mounted and unused. `NavLink.tsx` and `App.css` are unused. | Dead JS/CSS shipped to every user. |
| **5. Font Loading** | `index.css` sets `font-family: "Inter", sans-serif;`, but `index.html` has **no Google Fonts link or `@font-face` rule**. | Relies on local OS font or falls back silently to system `sans-serif`, causing inconsistent typography across devices. |
| **6. Layout Stability (CLS)** | `<img>` tags in `HeroSection.tsx`, `AboutSection.tsx`, and `ProjectCard.tsx` lack explicit `width` and `height` HTML attributes (only `ProjectCard` uses `aspect-video` CSS). | Risk of Cumulative Layout Shift while images decode. |

---

## 4. Measurable Performance Targets for Redesign

Treat the following as **engineering acceptance targets** for the rebuilt production site (measured via Lighthouse CI / PageSpeed Insights on both Mobile and Desktop):

### Core Web Vitals Targets
- **LCP (Largest Contentful Paint):** ≤ 2.0 s (Mobile 4G) / ≤ 1.2 s (Desktop)
- **INP (Interaction to Next Paint):** ≤ 100 ms
- **CLS (Cumulative Layout Shift):** ≤ 0.05 (ideally `0.00`)

### Lighthouse Category Targets
- **Performance:** ≥ 95
- **Accessibility:** ≥ 95 (100 target)
- **Best Practices:** ≥ 95 (100 target)
- **SEO:** ≥ 95 (100 target)

### Asset & Bundle Budgets
- **Initial JS Bundle (gzipped):** ≤ 120 KB (for React SPA) or ≤ 40 KB (for Astro static/islands)
- **Total Page Weight (Initial Load):** ≤ 1.5 MB total (eliminating the 10 MB GIF and compressing `eurofabrics.webp` to ≤ 150 KB)
- **Images:** Modern formats (WebP/AVIF) with `width`/`height` attributes, responsive `srcset`, and `loading="lazy"` on all below-the-fold media. Replace animated GIFs with muted, compressed MP4/WebM (`<video autoplay loop muted playsinline>`) or lightweight SVG/Lottie.
- **Fonts:** Self-hosted `Inter` (WOFF2 subset) or `<link rel="preload">` with `font-display: swap`.
