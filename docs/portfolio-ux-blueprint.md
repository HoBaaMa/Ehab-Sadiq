# Portfolio UX Blueprint & Experience Strategy

**Project:** Ehab Sadiq — Personal Portfolio Website Rebuild  
**Owner:** Ehab Sadiq (`.NET Backend & Full-Stack Developer`)  
**Phase:** 02 — UX Blueprint & Experience Strategy (Pre-Visual Design)  
**Approved Stack:** React + TypeScript (Strict) + Vite + MDX + GSAP/ScrollTrigger + Motion + CSS Transitions (Vercel)  
**Design Direction:** Interactive Digital Experience (Theme: Creative)  
**Status:** Ready for Owner Review  

> **Scope & Constraints:** This blueprint defines information architecture, user journeys, interaction mechanics, responsive behavior, accessibility/performance rules, and low-fidelity wireframes. Final brand colors, typography, and visual styling are intentionally **not** selected here and will be defined in the Visual Design & Design System phase after reviewing all owner-approved references. All content reflects strictly owner-approved facts from `Portfolio Owner Answers` and verified repository findings.

---

## 1. Executive Summary

The existing portfolio (`HoBaaMa/Ehab-Sadiq`) is a 7-section single-page application built with generic template components, a 10 MB eager GIF, unverified/mismatched project data, and no dedicated project case study views. It fails to communicate Ehab's actual engineering depth as a 2026 Computer Science graduate and **.NET Backend & Full-Stack Developer**.

This UX Blueprint establishes a **purpose-driven, Interactive Digital Experience** tailored to three audiences—**Technical Recruiters**, **Engineering Managers / Software Engineers**, and **Potential Freelance Clients**—without overwhelming the interface:

1. **Multi-View Architecture (Homepage + Case Study Routes):** Keep the homepage focused and scannable while giving deep technical projects (**Observex**, **Blog API**, **To-Do List Web API**, **EuroFabrics**) dedicated `/projects/:slug` MDX case study pages so recruiters can skim in 30 seconds and engineers can inspect architecture, ERDs, and Clean Architecture layers on demand.
2. **Domain-Authentic Interactivity (Inspired by Reference Patterns):** Adapt the structural clarity and tactile craft of the supplied *Saud Satopay* reference—such as an editorial kicker + 1px structural framing, a sequential architecture/pipeline strip (`Request → Auth → Service → Data` / `Client → API → Core → SQL`), a velocity-reactive marquee divider, technical SVG/diagram project panels, and a subtle desktop scroll-telemetry cue—to Ehab's **backend & full-stack engineering** identity (avoiding AI/robot motifs or copying another portfolio's brand colors/fonts).
3. **Strict Honesty & Guardrails:** Only the 4 approved projects, 5 services, 3 programs/certifications (**DEPI**, **ITI**, **Aspire Leaders**), **Nahda University (NUB)** 2026 B.Sc. (GPA `3.68 / 4.00`), and verified contact links are included. Testimonials remain empty in v1, and all fabricated metrics are permanently removed.

---

## 2. Recommended Information Architecture

Rather than preserving the old 7-section monolith, the site is organized into a **focused Homepage** plus **dedicated Project Case Study routes** (`/projects/:slug`) and an optional **Projects Index** (`/projects`—or filterable showcase if kept to 4 items, see evaluation below).

### Section-by-Section Evaluation

| Section | Purpose | Visitor's Expected Question | Required Information | Priority | Relationship with Other Sections | Placement |
|---|---|---|---|---|---|---|
| **1. Hero / Introduction** | Establish identity, specialization, and immediate credibility above the fold. | *"Who is Ehab, what does he build, and is he available?"* | Name, `.NET Backend & Full-Stack Developer` positioning, 2026 CS grad / location (Egypt), concise value statement, architectural pipeline strip, primary & secondary CTAs. | **P0** | Anchors navigation; routes visitors into Featured Projects or Contact. | **Homepage** |
| **2. Marquee / Capability Strip** | Create visual rhythm and reinforce core engineering domains between Hero and Work. | *"What kind of systems and stacks does he work in?"* | Concise, non-hyped domain phrases (e.g., `ASP.NET Core`, `REST APIs`, `Clean Architecture`, `SQL Server`, `SignalR`, `WordPress & WooCommerce`). | **P2** | Bridges Hero into Featured Projects without adding a heavy "skills wall." | **Homepage** (band below Hero) |
| **3. Featured Projects** | Prove engineering ability through real deliverables before any text-heavy bio. | *"What has he actually built, and can I inspect the code or live work?"* | Exactly **4 projects**: Observex, Blog API, To-Do List Web API, EuroFabrics. Each shows title, type/role badge, concise summary, verified stack tags, visual/diagram panel, GitHub/Live links, and *"Read Case Study"* trigger. | **P0** | Primary proof point; links directly to `/projects/:slug` Case Studies. | **Homepage** |
| **4. Project Case Studies** | Provide deep architectural and engineering evidence for technical evaluators. | *"How did he structure the code, database, and integrations? What was his exact role?"* | Overview, Problem, Solution, Ehab's exact contributions & team boundaries, Architecture layers/diagrams, Tech stack, Engineering decisions, Challenges, Screenshots, Links. | **P0** | Deep-dive continuation of Featured Projects; links to Contact at bottom. | **Separate Page** (`/projects/:slug` via MDX) |
| **5. About & Services** | Explain how Ehab thinks as an engineer and what freelance/junior problems he solves. | *"How does he approach engineering, and what services does he offer?"* | Concise engineering narrative (no fluff) + the **5 approved services** (ASP.NET Core Backend, REST APIs, WordPress, WooCommerce, Website Customization & Responsive Design). | **P1** | Supports both recruiters (engineering mindset) and freelance clients (5 services). | **Homepage** |
| **6. Technical Skills** | Give recruiters/ATS a scannable, honest capability matrix without fake % bars. | *"Does he know our stack?"* | Grouped owner-approved skills: **Backend** (C#, ASP.NET Core, REST APIs, EF Core), **Database** (SQL Server), **Architecture** (Clean, Onion), **Frontend** (HTML, CSS, JS, Bootstrap, React), **Tools** (Git, GitHub, Visual Studio), **Additional** (SignalR, JWT, AutoMapper). | **P1** | Cross-references technologies seen in Featured Projects. | **Homepage** (integrated with About or compact dedicated band) |
| **7. Experience, Education & Programs** | Establish timeline credibility while clearly separating training, project work, freelance, and degree. | *"What is his background, training, and academic standing?"* | **Education:** B.Sc. Computer Science, Nahda University (2026, GPA `3.68 / 4.00`).<br>**Experience/Training:** Freelance (WordPress/Wix/CMS/EuroFabrics), DEPI (`.NET` training), ITI (`.NET` training), Observex (graduation project, Best Graduation Projects award).<br>**Programs:** DEPI, ITI, Aspire Leaders. | **P1** | Validates formal foundations behind the projects. | **Homepage** (unified, clearly labeled Timeline/Credentials section) |
| **8. Testimonials** | Social proof slot for future verified client quotes. | *"What do clients say about working with him?"* | **Empty in v1** (per Owner Answers: do not reuse old quotes; add only when verified). *Recommendation:* Hide from rendered v1 DOM until at least 2 verified quotes exist, while keeping the section slot/data schema ready. | **P3** | Adjacent to Services/Contact once populated. | **Deferred in v1 UI** (schema preserved) |
| **9. Contact & Footer** | Convert interest into an email, profile click, or freelance inquiry. | *"How do I reach him or download his CV?"* | Direct `mailto:ehab.sadiq89@gmail.com`, LinkedIn, GitHub, Upwork, (flagged Freelancer placeholder), CV download, availability note. No phone/WhatsApp. | **P0** | Final conversion destination at bottom of Homepage and Case Study pages. | **Homepage** + Global Footer |

> **Should there be a separate `/projects` listing page?**  
> With **exactly 4 approved projects** in v1, a dedicated `/projects` index page is **optional** (all 4 fit cleanly on the Homepage without clutter). However, supporting `/projects` as a clean route (or anchor `#projects` + `/projects/:slug`) is low-cost if Ehab plans to add more projects post-v1.

---

## 3. User Personas & Journeys

### 3.1 Technical Recruiter (Hiring for Junior .NET / Backend / Full-Stack)
- **Primary Goal:** Verify degree, graduation year, core stack (`C#`, `ASP.NET Core`, `SQL Server`, `EF Core`), and genuine project evidence in **under 60 seconds**.
- **Information Needed First:** Clear title (`.NET Backend & Full-Stack Developer`), graduation status (`2026 CS Graduate, GPA 3.68/4.00`), location (`Egypt`), and fast access to CV + GitHub.
- **Ideal Journey:**
  1. Lands on **Hero** → immediately confirms role, availability, and stack via kicker & pipeline strip.
  2. Clicks **Download CV** or scrolls to **Featured Projects** → sees `Observex` (award-winning team system) and `Blog API` (production-style `.NET 8` REST API).
  3. Scans **Skills** & **Education/Training** (`DEPI`, `ITI`, `NUB 3.68 GPA`) → confirms structured training vs. employment honestly.
  4. Clicks **Email** or **LinkedIn** to schedule a screening call.
- **Primary Conversion Action:** Download CV / Send interview inquiry via Email or LinkedIn.

### 3.2 Engineering Manager / Senior Software Engineer
- **Primary Goal:** Evaluate code quality, architectural thinking, database design, and honesty about team vs. solo contributions.
- **Information Needed First:** Real architecture decisions (Clean Architecture layers, Repository pattern, SignalR, JWT/Identity, ERD/system diagrams) and direct GitHub links.
- **Ideal Journey:**
  1. Skims **Hero** → jumps straight to **Featured Projects**.
  2. Opens **Observex Case Study** (`/projects/observex`) → verifies Ehab's exact backend/DB/SignalR/integration scope (and respects the clear boundary that a teammate built the AI model).
  3. Inspects **Blog API** (`/projects/blog-api`) and GitHub repos → checks layered structure, ProblemDetails, rate limiting, and Swagger docs.
  4. Reaches **Contact** / **GitHub** to shortlist for technical interview.
- **Primary Conversion Action:** Inspect GitHub repository / Open Case Study → Reach out via Email or LinkedIn.

### 3.3 Potential Freelance Client (WordPress / WooCommerce / Custom Web)
- **Primary Goal:** Confirm Ehab can build a reliable, responsive business or e-commerce website matching a design reference.
- **Information Needed First:** Live client work (`EuroFabrics`), clear service offerings, and an easy way to start a project conversation.
- **Ideal Journey:**
  1. Lands on **Hero** → sees *"Full-Stack Developer"* and web capabilities.
  2. Scrolls to **Featured Projects** → inspects **EuroFabrics** (`eurofabrics.co.uk`) built from scratch with a custom WordPress theme, WooCommerce, and Elementor.
  3. Reviews **Services** (`WordPress Website Development`, `WooCommerce E-commerce`, `Website Customization & Responsive Design`).
  4. Clicks **Hire / Contact** via Email or Upwork profile.
- **Primary Conversion Action:** Click **Email** or **Upwork** to request a quote/consultation.

### Balancing All Three Without Overwhelming the UI
- **Progressive Disclosure:** Keep homepage project cards scannable (for Recruiters & Clients) while placing deep architecture diagrams, schema explanations, and engineering trade-offs inside `/projects/:slug` Case Studies (for Engineering Managers).
- **Clear Role Tagging:** Tag each project visibly by type (`Team Graduation Project · .NET 9`, `Personal Backend API · .NET 8`, `Freelance Client · WordPress & WooCommerce`) so each persona immediately spots what is relevant to them.

---

## 4. Homepage Experience Blueprint (Hero & Flow)

Drawing inspiration from the *Saud Satopay* reference's editorial structure and clarity—adapted strictly to Ehab's **.NET Backend & Full-Stack** domain without selecting colors or fonts yet:

### 4.1 Hero Experience Specification
1. **Top Metadata / Kicker Row (with 1px Structural Divider):**
   - **Purpose:** Immediately orient the visitor before they read the main headline.
   - **Content Direction:** Left: `.NET Backend & Full-Stack Developer` · Right: `Egypt · B.Sc. CS ’26` (or `Portfolio ’26`).
2. **Main Headline (`<h1>`):**
   - **Purpose:** Anchor Ehab's name as the primary visual landmark with creative editorial presence (inspired by the reference's two-line / asymmetric scale treatment, without choosing fonts or colors yet).
   - **Copy Direction:** `Ehab Sadiq` (large, unmistakable focal point) paired with a concise engineering statement rather than generic "Welcome to my portfolio" text.
3. **Supporting Value Statement (Constrained Measure):**
   - **Purpose:** Explain *what* Ehab builds and *who* he helps in 2–3 lines.
   - **Authentic Copy Direction (for owner refinement):**  
     *"Computer Science graduate (NUB ’26) building reliable ASP.NET Core backends, REST APIs, and full-stack web applications—from Clean Architecture systems to custom WordPress & WooCommerce builds."*
4. **Interactive Architecture / Pipeline Strip (4 Chips):**
   - **Purpose:** Make the first screen memorable and communicate Ehab's backend-to-interface workflow at a glance (replacing the old floating icon clutter around a circular photo).
   - **Copy Direction:** `Schema & SQL` → `ASP.NET Core API` → `Real-Time & Auth` → `Web Interface` (sequential subtle highlight loop on desktop, static/compact on reduced motion).
5. **Primary & Secondary CTAs:**
   - **Primary CTA:** `View Projects` (smooth scroll to `#projects`) or `Get in Touch` (`mailto:ehab.sadiq89@gmail.com`) — *Decision: Primary = `Explore Work` (drives proof first), Secondary = `Download CV` (serves recruiters immediately), plus persistent `Contact` link in header.*
6. **Hero Footer / Anchor Cue:**
   - **Content:** Subtle scroll indicator + quick verified proof point (`NUB Best Graduation Project Award · DEPI & ITI .NET Trainee`).
7. **Desktop vs. Mobile Behavior:**
   - **Desktop:** Asymmetric 2-column lower row (value statement + CTAs on left; architectural pipeline / subtle interactive visual field on right) over a subtle drafting grid backdrop with corner registration marks.
   - **Mobile:** Single-column vertical stack: Kicker → Name `<h1>` → Value Statement → Primary/Secondary CTAs (full-width or comfortable wrap) → Compact Pipeline Chips. Decorative corner marks hidden on small screens (`≤ 640px`) to preserve breathing room.

---

## 5. Interactive Behavior Specification

All animations use the approved stack: **GSAP + ScrollTrigger** (timelines & scroll storytelling), **Motion** (React component & route/UI transitions), and **CSS transitions** (hover/focus micro-interactions), with **zero duplicate animation drivers**.

| Interaction | What It Does & Why It Exists | Desktop Behavior | Touch / Mobile Behavior | Performance Implications | Accessibility Fallback (`prefers-reduced-motion`) |
|---|---|---|---|---|---|
| **1. Sticky Header & Mobile Drawer** | Provides persistent navigation (`Work`, `About & Services`, `Background`, `Contact`), availability badge, and CV link. | Translucent backdrop-blur bar on scroll; single-row links; active section indicator. | Hamburger button opens full-screen drawer with focus trap, `Escape` to close, and body-scroll lock. | `backdrop-filter` limited to header bar only; GPU-composited transform for drawer. | Instant open/close without slide transition; full keyboard focus management (`aria-expanded`, focus return). |
| **2. Hero Staggered Entrance & Subtle Drafting Grid** | Establishes hierarchy smoothly on first load without a blocking splash screen (avoiding artificial 3s delays that hurt LCP). | Short, crisp GSAP entrance stagger (≤ 0.6s total) for kicker, headline, statement, and CTAs; subtle CSS radial-masked 1px drafting grid. | Faster, tighter stagger (≤ 0.4s); corner registration marks hidden at `≤ 640px`. | **No Three.js/WebGL robot** (avoids unnecessary ~150KB+ bundle); pure CSS grid + lightweight SVG marks keep LCP fast. | Immediate `opacity: 1; transform: none` on initial paint. |
| **3. Pipeline Chip Sequence** | Sequentially illuminates the 4 engineering stages (`Schema → API → Auth/SignalR → UI`) to reinforce Ehab's end-to-end flow. | Subtle CSS/GSAP loop cycling active highlight across the 4 chips; pauses on hover/focus. | Static or gentle opacity pulse; readable in 2×2 grid. | Transform/opacity only; negligible CPU cost. | Static chips with clear visual hierarchy; no cycling animation. |
| **4. Velocity-Reactive Marquee Band** *(Reference-inspired)* | Separates Hero from Work with a tilted, high-craft technical strip listing core stacks. | GSAP/rAF loop moves track horizontally; **ScrollTrigger** velocity subtly accelerates/skews (clamped); fine-pointer hover slows track to ~12% speed. | Smooth base horizontal drift; no hover slowdown; ends extend past viewport edges cleanly (`overflow-x: clip`). | Uses `transform: translate3d` only; pauses via `IntersectionObserver` when off-screen. | Marked `aria-hidden="true"` (so screen readers don't repeat text); static centered row or paused state under reduced motion. |
| **5. Project Card & SVG/Diagram Panel** *(Reference-inspired)* | Replaces generic screenshots for backend APIs with custom technical SVG diagrams (e.g., Clean Architecture layers for Observex, Auth/CRUD flow for Blog API) and clean previews for EuroFabrics. | Hover lifts card subtly (`translateY`), reveals pointer-following highlight on panel, and animates SVG stroke/node trace when entering viewport via ScrollTrigger. | Tap navigates directly to `/projects/:slug` case study; SVG trace completes cleanly on scroll-in without hover dependency. | Lightweight inline SVGs (<5 KB each) instead of 10 MB GIFs; `IntersectionObserver` / ScrollTrigger cleaned up on unmount. | All SVG diagrams render in completed final state immediately with descriptive `aria-label`s. |
| **6. Scroll-Linked Section Reveals & Desktop Telemetry** *(Reference-inspired)* | Guides reading pace through About, Services, Skills, and Credentials; optional slim scroll-progress/seismograph trace on desktop margin (`≥ 1081px`). | GSAP `ScrollTrigger` reveals section headers/cards once (`once: true`) as they enter view; optional right-edge progress trace reacts to scroll delta. | Simple fade-up or instant reveal; **margin telemetry canvas hidden** on `≤ 1080px` to preserve content width. | `ScrollTrigger` properly scoped with `gsap.context()` and reverted on React unmount. | Margin trace disabled; all sections visible at `opacity: 1` immediately. |
| **7. Case Study Route & Filter/Tab Transitions** | Smoothly transitions between Homepage and `/projects/:slug` Case Studies, or switches between Architecture / API / Schema tabs inside a case study. | **Motion** (`AnimatePresence` / layout transitions) for tab underlines and panel swaps; scroll-to-top on route change. | Instant or 150ms crossfade; swipe-friendly horizontal tab bar. | Route-level `React.lazy()` code splitting so case study MDX chunks load only when visited. | Instant state/route switch with `0ms` duration. |

---

## 6. Project Case Study Structure

Every project uses a standardized **MDX Case Study Template** (`/projects/:slug`) so Engineering Managers can evaluate real engineering depth while keeping the homepage concise.

### Standard Case Study Template
1. **Project Overview** (Title, category, date/status, team vs. solo badge, 2-sentence summary)
2. **Problem Statement** (Real-world or technical problem addressed)
3. **Solution** (High-level system built)
4. **My Role & Contributions** (Explicit ownership & team boundaries)
5. **Architecture Overview** (Layers, data flow, system diagrams)
6. **Technologies Used** (Verified stack only)
7. **Key Engineering Decisions** (Why specific patterns/tools were chosen)
8. **Challenges & Solutions** (Concrete technical obstacles solved)
9. **Screenshots & Diagrams** (Curated, lazy-loaded, with captions)
10. **Links** (GitHub repository, live demo if verified)

### Mapping to the 4 Approved Projects (Verified Facts Only)

| Project | Role & Ownership Boundary | Key Architecture & Engineering Highlights (Verified) | Missing / Needs Owner Confirmation |
|---|---|---|---|
| **1. Observex** (`Team Graduation Project · NUB Award`) | **Primary Backend & Integration Contributor** in a 4-person team. Built backend, DB schema, APIs, SignalR notifications, diagrams (ERD, schema, use case, class), and integrations with AI model, Flutter mobile app, and React dashboard. **AI/CV model was built by a teammate.** | `.NET 9` Clean Architecture (`API`, `Application`, `Core`, `Infrastructure`), `Asp.Versioning.Mvc` (`v1`), EF Core 9, SQL Server, JWT, SignalR `NotificationHub`, Serilog, React/Vite/Tailwind/MUI dashboard, Flutter mobile app. | Curated screenshots from web dashboard & mobile app; exported system diagrams (ERD/class) for web display; exact wording for NUB Best Graduation Projects award. *(Do NOT publish FPS, accuracy %, or latency.)* |
| **2. Blog API** (`Personal Backend REST API`) | **Solo Author.** Backend API only (do not imply a frontend client). | `.NET 8`, ASP.NET Core, EF Core 8, SQL Server, **Layered Structure** (`Controllers`, `Services`, `Repositories`, `Data`), ASP.NET Core Identity + JWT (Admin/User roles), nested comments + JSON Patch, likes, rate limiting, CORS, Brotli/Gzip compression, caching, RFC 7807 `ProblemDetails`, `X-Correlation-ID`, `/health` checks, Serilog, Swagger/OpenAPI. | Smoke-test `http://blog-restapi.runasp.net` (availability + HTTPS); confirm if `Onion Architecture` applies or keep as `Layered Architecture`. |
| **3. To-Do List Web API** (`Foundational Personal API`) | **Solo Author.** Presented honestly as a foundational API project. | `.NET 8`, ASP.NET Core, EF Core, SQL Server, Repository pattern, CRUD + date filtering, JSON Patch partial updates, custom validation attributes (`CompletedCreationDatesValidationAttribute`, `CompletedStateValidationAttribute`), Serilog, Swagger/OpenAPI. | Any specific challenge/lesson Ehab wants highlighted (otherwise keep concise). |
| **4. EuroFabrics** (`Freelance Client Project`) | **Solo Freelance Developer.** Built from scratch from a reference design. | WordPress, custom WordPress theme built from scratch, WooCommerce, Elementor, responsive implementation. *(Owner notes ~98% visual match to reference—label as owner assessment if mentioned; no SEO/performance/sales claims.)* | Verified final URL check (`https://eurofabrics.co.uk/`), approved high-res screenshots (replacing the unoptimized 2.6 MB image), completion date. |

---

## 7. Responsive Behavior Specification

Layouts are designed per breakpoint rather than simply scaling desktop down:

| Aspect | Large Desktop (`≥ 1280px`) | Standard Laptop (`1024px – 1279px`) | Tablet (`641px – 1023px`) | Mobile (`≤ 640px`) |
|---|---|---|---|---|
| **Navigation** | Full horizontal top bar (`Ehab S.`, 4–5 links, availability pill, CV CTA). | Same horizontal bar with tighter link spacing. | Compact horizontal bar or hamburger drawer (at `≤ 900px`). | Fixed top bar with brand + hamburger trigger opening full-screen accessible drawer. |
| **Hero Layout** | Full-bleed max-width container; asymmetric 2-column lower row (Statement + CTAs \| Pipeline/Visual); corner registration marks visible; optional margin scroll trace (`≥ 1081px`). | Slightly tighter horizontal gutters; 2-column lower row maintained; margin trace visible (`≥ 1081px`). | 2-column or stacked lower row depending on width; margin scroll trace hidden (`≤ 1080px`). | Single-column vertical stack: Kicker → `<h1>` → Statement → Full-width/wrapped CTAs → 2×2 Pipeline chips. Corner marks hidden (`≤ 640px`). |
| **Project Cards** | 2-column editorial grid (or alternating featured row for Observex + 2-col grid below); split text + 7:5 visual/diagram panel. | 2-column grid with proportional panel sizing. | 1-column or 2-column compact cards; visual panel stacked above summary. | 1-column vertical stack; visual/diagram panel on top (16:9 or 4:3), concise metadata & buttons below. |
| **Content Ordering** | Hero → Marquee → Featured Projects → About & Services → Skills → Experience/Education/Programs → Contact. | Same logical order. | Same logical order; Services/Skills grids collapse to 2 columns. | Same logical order; Skills & Services collapse to 1–2 columns; Experience/Education timeline switches to single-side left-aligned rail. |
| **Typography Scaling** | Wide fluid range (`clamp()`) for display `<h1>` and section headings to create strong editorial contrast; body text capped at comfortable reading measure (`~60–65ch`). | Moderate fluid scaling; headline remains dominant without wrapping awkwardly. | Intermediate scaling; prevent long words (`ASP.NET Core`, `Observex`) from overflowing. | Tighter display-to-body ratio so `<h1>` fits cleanly in 1–2 lines without horizontal overflow; minimum readable body scale maintained. *(Exact fonts/px sizes deferred to Visual Design phase.)* |
| **Touch Alternatives** | Pointer-following card highlights, hover pauses marquee, hover states on buttons. | Same as desktop. | Touch-friendly tap targets (`≥ 44×44px`); no hover-gated information; case study triggers are explicit buttons. | All hover effects gracefully degrade to active/tap feedback; no swipe-only traps; vertical scroll never hijacked. |
| **Mobile Performance** | Full GSAP timelines + optional scroll telemetry canvas. | Full GSAP timelines. | Margin telemetry disabled; lighter animation stagger. | Zero heavy canvases, no large GIFs, lazy-loaded below-fold images, reduced GSAP trigger count. |

---

## 8. Accessibility & Performance Requirements

### Accessibility (WCAG 2.1 AA Baseline)
- **Semantic Landmarks:** `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<section aria-labelledby="...">`, `<footer>`, and a single `<h1>` per page with strict heading hierarchy (`h1 → h2 → h3`).
- **Skip Link:** Visually hidden *"Skip to main content"* link as the first focusable element on every page.
- **Keyboard Navigation & Focus:** Every interactive element (links, buttons, case study cards, mobile drawer, tabs) operable via `Tab`, `Enter`, `Space`, and `Escape`. Visible `:focus-visible` ring across all themes/surfaces; focus trapped inside open mobile drawer and restored on close.
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` CSS rules + GSAP `gsap.matchMedia()` check. All content remains 100% readable and reachable with zero motion.
- **Contrast & Media:** Minimum `4.5:1` contrast for normal text and `3:1` for large text/UI borders (verified in Visual Design phase). Meaningful `alt` text on all project screenshots; decorative grids, marks, and marquee duplicates marked `aria-hidden="true"`.

### Performance (Engineering Targets, Not Current Measurements)
- **Image Loading & Format:** Replace the existing 10 MB GIF and 2.6 MB unoptimized WebP. Serve compressed WebP/AVIF with responsive `srcset`, explicit `width`/`height` (or `aspect-ratio` containers) to prevent CLS, `fetchpriority="high"` only on hero LCP media if applicable, and `loading="lazy"` + `decoding="async"` on all below-the-fold images.
- **Animation Performance:** Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`). Clean up all GSAP/ScrollTrigger instances via `gsap.context()` on React unmount.
- **Code Splitting & Bundle Hygiene:** Use `React.lazy()` + `Suspense` for `/projects/:slug` MDX case study routes; exclude unused libraries (`@tanstack/react-query`, duplicate toast systems, boilerplate CSS); enforce TypeScript `strict: true`.
- **SEO & Prerendering:** Semantic metadata, canonical URLs, `robots.txt`, updated `sitemap.xml`, JSON-LD (`Person`, `WebSite`), and a Vite-compatible prerendering strategy at build time so crawlers receive populated HTML.
- **Target Benchmarks (to be measured post-build):** Lighthouse Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95; LCP ≤ 2.0s (Mobile), INP ≤ 100ms, CLS ≤ 0.05.

---

## 9. Low-Fidelity Textual Wireframes

### 9.1 Homepage — Desktop

```text
+-----------------------------------------------------------------------+
| [HEADER - Sticky]  Ehab S.       Work   About   Background   [Hire Me]|
+-----------------------------------------------------------------------+
| [HERO - Full Viewport Framing, Subtle Drafting Grid + Corner Marks]   |
|  .NET BACKEND & FULL-STACK DEVELOPER          EGYPT · B.SC. CS '26    |
|  -------------------------------------------------------------------  |
|  EHAB                                                                 |
|     SADIQ                                                             |
|                                                                       |
|  [Statement: ~55% width]            [Pipeline Strip: ~45% width]      |
|  2026 CS graduate building          [Schema & SQL] -> [ASP.NET API]   |
|  ASP.NET Core APIs & full-stack     -> [SignalR & Auth] -> [Web UI]   |
|  web systems.                                                         |
|  [Explore Work]  [Download CV]                                        |
|                                                                       |
|  v Scroll to explore           NUB Best Graduation Project · DEPI/ITI |
+-----------------------------------------------------------------------+
| [TILTED MARQUEE STRIP - Decorative, aria-hidden]                      |
|  ASP.NET Core -> Clean Architecture -> SQL Server -> SignalR -> React |
+-----------------------------------------------------------------------+
| [FEATURED PROJECTS - #projects]                                       |
|  SECTION TITLE: Selected Engineering Work (04)                        |
|  +----------------------------------+ +-----------------------------+ |
|  | [OBSERVEX - Team Grad Project]   | | [BLOG API - .NET 8 REST]    | |
|  | [SVG System / Layer Diagram]     | | [SVG Auth & Endpoint Flow]  | |
|  | Summary + Role Boundary          | | Summary + Layered Arch      | |
|  | [.NET 9] [SignalR] [EF Core]     | | [.NET 8] [JWT] [SQL Server] | |
|  | [Read Case Study] [GitHub]       | | [Read Case Study] [GitHub]  | |
|  +----------------------------------+ +-----------------------------+ |
|  +----------------------------------+ +-----------------------------+ |
|  | [TO-DO LIST WEB API - .NET 8]    | | [EUROFABRICS - Freelance]   | |
|  | [SVG CRUD & Patch Diagram]       | | [Clean Site Preview Image]  | |
|  | Foundational API summary         | | Custom WP/WooCommerce build | |
|  | [.NET 8] [EF Core] [Serilog]     | | [WordPress] [WooCommerce]   | |
|  | [Read Case Study] [GitHub]       | | [Read Case Study] [Live]    | |
|  +----------------------------------+ +-----------------------------+ |
+-----------------------------------------------------------------------+
| [ABOUT, SERVICES & SKILLS - #about]                                   |
|  [Left: Concise Bio + 5 Services List] [Right: Grouped Skills Matrix] |
|  - ASP.NET Core Backend Dev            - Backend: C#, ASP.NET Core... |
|  - REST API Dev & Integration          - Database: SQL Server         |
|  - WordPress / WooCommerce / Custom    - Architecture: Clean, Onion   |
|                                        - Frontend & Tools             |
+-----------------------------------------------------------------------+
| [CREDENTIALS: EDUCATION, EXPERIENCE & PROGRAMS - #background]         |
|  [Education Card: B.Sc. CS, Nahda Univ. (2026) · GPA 3.68/4.00]       |
|  [Timeline / Grid: Freelance Work | DEPI (.NET) | ITI (.NET) |        |
|   Observex Project | Aspire Leaders Program]                          |
+-----------------------------------------------------------------------+
| [CONTACT & FOOTER - #contact]                                         |
|  Let's build something reliable.                                      |
|  [Email Me: ehab.sadiq89@gmail.com]  [Download CV]                    |
|  Links: GitHub | LinkedIn | Upwork | Freelancer (flagged placeholder) |
|  © 2026 Ehab Sadiq · Built with React, TypeScript & GSAP              |
+-----------------------------------------------------------------------+
```

### 9.2 Homepage — Mobile (`≤ 640px`)

```text
+-----------------------------------+
| [HEADER] Ehab S.            [===] |
+-----------------------------------+
| [HERO]                            |
| .NET BACKEND & FULL-STACK DEV     |
| EGYPT · B.SC. CS '26              |
| --------------------------------- |
| EHAB                              |
| SADIQ                             |
|                                   |
| Concise 2-3 line value statement. |
| [     Explore Work (Primary)    ] |
| [     Download CV (Secondary)   ] |
|                                   |
| [Schema] -> [API]                 |
| [Auth/RT] -> [Web UI]             |
+-----------------------------------+
| [MARQUEE STRIP - Clipped Edges]   |
+-----------------------------------+
| [PROJECTS - 1 Column Stack]       |
| +-------------------------------+ |
| | [SVG / Preview Panel]         | |
| | Observex (Team Grad Project)  | |
| | Summary + Tags                | |
| | [Case Study]  [GitHub]        | |
| +-------------------------------+ |
| (Repeats for Blog API, To-Do,     |
|  EuroFabrics)                     |
+-----------------------------------+
| [ABOUT & 5 SERVICES - Stacked]    |
| [GROUPED SKILLS - 1-2 Cols]       |
| [EDUCATION & PROGRAMS - Left Rail]|
| [CONTACT & FOOTER - Stacked]      |
+-----------------------------------+
```

### 9.3 Individual Project Case Study Page (`/projects/:slug`)

```text
+-----------------------------------------------------------------------+
| [HEADER]  <- Back to Projects                         [GitHub] [Live] |
+-----------------------------------------------------------------------+
| [CASE STUDY HERO]                                                     |
|  Category Badge · Role Badge (e.g., Team Project / Solo)              |
|  PROJECT TITLE                                                        |
|  1-sentence overview                                                  |
|  [Tech Stack Pills]   [Repository Link]   [Live Demo (if verified)]   |
+-----------------------------------------------------------------------+
| [TWO-COLUMN BODY (Desktop) / SINGLE-COLUMN (Mobile)]                  |
|  [Left Sticky Metadata / TOC]  |  [Right MDX Content]                 |
|  - Overview                    |  1. Problem Statement                |
|  - My Role                     |  2. Solution Overview                |
|  - Architecture                |  3. My Role & Ownership Boundaries   |
|  - Engineering Decisions       |  4. Architecture & System Diagrams   |
|  - Challenges                  |  5. Key Engineering Decisions        |
|                                |  6. Challenges & Solutions           |
|                                |  7. Screenshots Gallery (Lazy-loaded)|
+-----------------------------------------------------------------------+
| [NEXT PROJECT / CONTACT CTA]                                          |
|  Next Case Study: [Blog API ->]     or     [Email Ehab About This]    |
+-----------------------------------------------------------------------+
```

---

## 10. Missing Information Checklist (Before Visual Design & Implementation)

### Mandatory Decisions & Assets (Blockers for Final Content/Launch)
- [ ] **Final Hero Copy:** Approve or refine the exact 2–3 line hero value statement.
- [ ] **Observex Visual Assets:** Supply curated screenshots (React admin dashboard, Flutter mobile screens) and exportable system diagrams (ERD, class, use-case) from `Observex/Diagrams` & `Documentation`.
- [ ] **EuroFabrics Screenshots:** Supply clean, compressed screenshots of `https://eurofabrics.co.uk/` (replacing the 2.6 MB unoptimized asset) and verify the live URL is stable.
- [ ] **Blog API Demo Check:** Smoke-test `http://blog-restapi.runasp.net` to confirm uptime and whether HTTPS is supported; decide whether to include or omit the live link.
- [ ] **Freelancer Profile URL:** Replace the temporary `https://www.freelancer.com/login` placeholder with Ehab's real public Freelancer profile URL, or confirm removing it.
- [ ] **General-Purpose Resume PDF:** Provide an updated CV PDF (replacing the current `EHAB-SADIQ-CV.pdf` that targets *"Ezz Medical"* and lists *"Fourth Year Student"*).
- [ ] **Remaining Design References:** Supply any additional visual/color/typography references so the Visual Design & Design System phase can establish the final palette and font pairing.

### Optional Improvements (Non-Blocking for v1)
- [ ] **Verified Testimonials:** Collect 2–3 current, genuine client/colleague quotes with explicit permission before enabling the Testimonials section.
- [ ] **Blog / Articles & Arabic Support:** Deferred to post-v1 phases.
- [ ] **Additional Projects:** Decide post-v1 whether `MostafaAcademyLMS`, `Verone`, or `PostCraft-AI` should be added.

---

## 11. Risks and Recommendations

| Risk | Impact | Mitigation |
|---|---|---|
| **Visual Overload from Creative Direction** | Excessive GSAP pinning, scroll hijacking, or heavy canvases can hurt readability and mobile performance. | Keep GSAP/ScrollTrigger strictly purposeful (no scroll hijacking, no WebGL robot). Prioritize scannable typography and fast LCP. |
| **SPA SEO Limitations on Vite** | Client-rendered React SPAs ship minimal initial HTML to non-JS crawlers. | Implement a Vite-compatible build-time prerendering step for `/` and `/projects/:slug`, plus JSON-LD (`Person`, `WebSite`), `sitemap.xml`, and `robots.txt`. |
| **Overstating Team/Training Scope** | Ambiguous wording around Observex's AI model or DEPI/ITI training can hurt credibility in technical interviews. | Enforce explicit `Role & Ownership` callouts in the Case Study template and separate `Training Programs` from `Freelance Work` in the UI. |
| **Unverified External Links** | Linking to a dead HTTP-only demo (`blog-restapi.runasp.net`) or a login page (`freelancer.com/login`) creates a poor first impression. | Gate both links behind pre-launch verification; omit or replace before publishing. |

---

## 12. Definition of Done for the UX Phase

The UX Blueprint phase is complete and ready to hand off to **Visual Design & Design System** when:
1. Ehab reviews and approves the recommended **Information Architecture** (Homepage + `/projects/:slug` Case Studies, 4 projects, 5 services, 3 programs, hidden empty Testimonials in v1).
2. Ehab confirms the **Hero copy direction** and **interactive behavior boundaries** (GSAP + ScrollTrigger, Motion, CSS transitions, no WebGL/chatbot).
3. The **Mandatory Missing Information Checklist** items (assets, CV PDF, demo/profile links, and remaining visual references) are queued or resolved.
4. Zero application code, dependencies, brand colors, or fonts have been prematurely selected or implemented.
