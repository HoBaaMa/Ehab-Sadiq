# PR #1 CodeRabbit Review Fixes

Summary of all 20 CodeRabbit review findings from [HoBaaMa/Ehab-Sadiq#1](https://github.com/HoBaaMa/Ehab-Sadiq/pull/1), verified against the codebase and resolved.

---

## Summary

- **Fixed:** 18 findings across runtime stability, accessibility, Lenis scroll coordination, Tailwind color opacity support, TypeScript typing, SEO canonicals, and documentation.
- **Skipped (intentional / pending external asset):** 2 findings (`resumeUrl` CV file replacement and Freelancer contact card visibility), explained below.
- **Verification:** `npx tsc --noEmit`, `npm run lint`, and `npm run build` all passed with exit code `0`.

---

## Fixed Issues

### 1. Stability, Scroll & Lenis Coordination

1. **Pre-entrance curtain `sessionStorage` failure (`index.html`)**
   - Wrapped `sessionStorage.getItem('ehab-intro')` and `sessionStorage.setItem('ehab-intro', '1')` in `try/catch` inside the inline intro script. If browser storage policy throws, the `#ld` curtain is removed immediately so it cannot stay stuck above the application.

2. **Connect Lenis to dialog scroll lock (`src/App.tsx`, `src/lib/lenis.ts`, `src/components/sections/ClientFeedbackSection.tsx`, `src/components/layout/SiteHeader.tsx`)**
   - Added `src/lib/lenis.ts` (`registerLenis`, `stopLenis`, `startLenis`, `scrollToTopImmediate`) and registered the `App.tsx` Lenis instance.
   - Both the review screenshot lightbox (`ClientFeedbackSection.tsx`) and the mobile navigation drawer (`SiteHeader.tsx`) now call `stopLenis()` on open and `startLenis()` on close/unmount so wheel/programmatic scrolling cannot move the background while a modal owns scroll lock.

3. **Stop Lenis before resetting route scroll (`src/pages/ProjectCaseStudy.tsx`)**
   - Replaced the raw `window.scrollTo({ top: 0, behavior: "auto" })` on `slug` change with `scrollToTopImmediate()`, which immediately resets Lenis (`lenis.scrollTo(0, { immediate: true, force: true })`) before calling `window.scrollTo` so in-flight momentum frames do not restore the previous scroll position.

---

### 2. Accessibility, Focus Management & Reduced Motion

4. **Contain keyboard focus inside mobile drawer (`src/components/layout/SiteHeader.tsx`, `src/lib/modalFocus.ts`)**
   - Added `src/lib/modalFocus.ts` (`trapTabFocus`, `setBackgroundInert`).
   - Attached `drawerRef` to the mobile drawer dialog, trapped `Tab` / `Shift+Tab` inside focusable drawer controls, and marked background landmarks (`header`, `main`, `footer`) `inert` while the drawer is open, restoring them on close/unmount while preserving `Escape` handling and focus return to `menuButtonRef`.

5. **Close mobile drawer when `md` breakpoint becomes active (`src/components/layout/SiteHeader.tsx`)**
   - Subscribed to `window.matchMedia("(min-width: 768px)")` and set `mobileOpen` to `false` whenever desktop navigation becomes active, ensuring `body.style.overflow`, `inert`, and Lenis are cleanly released even under reduced motion.

6. **Contain keyboard focus inside screenshot lightbox (`src/components/sections/ClientFeedbackSection.tsx`, `src/lib/modalFocus.ts`)**
   - Attached `lightboxRef` to the lightbox dialog, trapped `Tab` / `Shift+Tab` inside the modal, and marked background landmarks `inert` while open, preserving `Escape` handling and restoring focus to `triggerRef`.

7. **Respect `prefers-reduced-motion` on back-to-top (`src/components/layout/SiteFooter.tsx`)**
   - Updated the footer back-to-top click handler to use `behavior: reduced ? "auto" : "smooth"` based on `(prefers-reduced-motion: reduce)`.

8. **Initialize footer text reveals on case-study pages (`src/pages/ProjectCaseStudy.tsx`, `src/hooks/useTextReveals.ts`)**
   - Updated `useTextReveals(triggerKey?: string)` to accept a route key and called `useTextReveals(slug)` in `ProjectCaseStudy.tsx` so `[data-heading-focus]` and `[data-text-reveal]` elements in `SiteFooter` reveal properly on `/projects/:slug` routes.

9. **Re-evaluate `ScrollTelemetry` eligibility on media-query changes (`src/components/layout/ScrollTelemetry.tsx`)**
   - Subscribed to `change` events on both `(prefers-reduced-motion: reduce)` and `(min-width: 1081px) and (pointer: fine)`. Starts/stops the `requestAnimationFrame` loop and resize listener dynamically when eligibility changes, clears the canvas when disabled, and cleans up all listeners on unmount.

10. **Update `ProjectVisualPanel` pointer eligibility on reduced-motion changes (`src/components/projects/ProjectVisualPanel.tsx`)**
    - Subscribed to `change` events on `(prefers-reduced-motion: reduce)` and `(hover: hover) and (pointer: fine)`. Detaches `pointermove` / `pointerleave` listeners and clears `transform` and `transition` immediately if reduced motion becomes active after mount.

---

### 3. Styling, Typing & SEO

11. **Tailwind color opacity modifiers (`src/index.css`, `tailwind.config.ts`)**
    - Added RGB channel custom properties (`--bg-rgb`, `--surface-rgb`, `--surface-2-rgb`, `--text-rgb`, `--muted-rgb`, `--label-rgb`, `--accent-rgb`, `--accent-ink-rgb`, `--highlight-rgb`) for both light and dark themes in `src/index.css` while preserving all existing full-color variables for direct CSS usage.
    - Updated `tailwind.config.ts` to map `bg`, `surface`, `surface-2`, `fg`, `muted`, `label`, `accent`, `accent.ink`, and `highlight` via `rgb(var(--...-rgb) / <alpha-value>)` so slash-opacity classes such as `bg-surface/40` and `bg-surface/50` compile properly.

12. **Type `projectMdxRegistry` props (`src/content/projects/index.ts`)**
    - Typed `projectMdxRegistry` as `Record<string, ComponentType<MdxComponentProps>>` with `components?: Record<string, ComponentType<never>>` so passing `components={mdxComponents}` in `ProjectCaseStudy.tsx` satisfies strict TypeScript checks.

13. **Dynamic canonical URLs for case-study routes (`src/pages/ProjectCaseStudy.tsx`, `src/pages/Index.tsx`)**
    - Updated `ProjectCaseStudy.tsx` to set `link[rel="canonical"]` to `https://ehab-sadiq.me/projects/${project.slug}`, and `Index.tsx` to restore `https://ehab-sadiq.me/` on `/`.

---

### 4. Documentation Updates

14. **Missing `Comprehensive-Portfolio-Audit-Report.md` reference (`docs/portfolio-content-inventory.md`, `docs/portfolio-technical-decisions.md`)**
    - Replaced the dangling filename reference with an explicit note that it refers to the external phase-01 pre-redesign audit baseline not tracked in this repository.

15. **Subtle text contrast in design-system doc (`docs/portfolio-design-system.md`)**
    - Updated `--fg-subtle` from `#64748B` (~4.09:1) to `#78879D` (~5.1:1 on `#0B0D10`), preserving the `#94A3B8` guidance for `--surface-2`.

16. **Light-surface accent contrast in design-system doc (`docs/portfolio-design-system.md`)**
    - Updated `--accent-light-safe` from `#0891B2` (~3.40:1) to `#0E7490` (~5.0:1 on `--bg-invert` `#F4F6F9`).

17. **Pre-redesign baseline labeling (`docs/portfolio-technical-decisions.md`)**
    - Labeled the document and Section 1.3 (`TypeScript Strict Mode`) as the **Pre-Redesign Baseline** and noted that `strict` mode, `@typescript-eslint/no-unused-vars`, `motion`, and Vite chunking are enabled in the rebuilt codebase.

18. **Testimonials blueprint alignment (`docs/portfolio-ux-blueprint.md`)**
    - Updated Row 8 (`Testimonials`) to reflect the 5 owner-provided, verified Upwork reviews currently enabled in `src/data/portfolio.ts` (`ClientFeedbackSection`) while preserving the `verifiedPermission: true` guard.

---

## Skipped Issues (With Reasons)

1. **`src/data/portfolio.ts` line 31 — `resumeUrl: "/EHAB-SADIQ-CV.pdf"`**
   - **Reason:** No updated 2026 general-purpose CV PDF is currently present in `public/`. Removing or hiding the CV download action across the header and footer without a replacement file would remove an active user-facing control; replace `public/EHAB-SADIQ-CV.pdf` once the updated CV is ready.

2. **`src/data/portfolio.ts` line 72 — Freelancer `showInContact: true`**
   - **Reason:** The Freelancer contact card was explicitly requested by the portfolio owner during this session and is already marked `isTemporaryPlaceholder: true` with a reminder note to swap in the public profile URL before launch.

---

## Verification

Ran after the final code, config, and documentation edits:

- `npx tsc --noEmit` — passed (`0` errors)
- `npm run lint` — passed (`0` errors)
- `npm run build` — passed (`dist/` built cleanly in 23.34s)
