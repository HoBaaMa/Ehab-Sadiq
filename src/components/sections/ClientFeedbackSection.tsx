import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, Star, User, X } from "lucide-react";
import upworkLogoLight from "@/assets/upwork-logo-light.png";
import upworkLogoDark from "@/assets/upwork-logo-dark.png";
import { testimonials } from "@/data/portfolio";
import { startLenis, stopLenis } from "@/lib/lenis";
import { setBackgroundInert, trapTabFocus } from "@/lib/modalFocus";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits a review into an editorial opening excerpt and remaining body copy
 * without modifying or rewriting the original text.
 */
function splitReviewLeadAndBody(quote: string): { lead: string; rest: string | null } {
  const trimmed = quote.trim();
  const paragraphBreak = trimmed.indexOf("\n\n");
  if (paragraphBreak > 0) {
    return {
      lead: trimmed.slice(0, paragraphBreak).trim(),
      rest: trimmed.slice(paragraphBreak + 2).trim() || null,
    };
  }

  const sentenceMatches = trimmed.match(/[^.!?]+[.!?]+/g);
  if (sentenceMatches && sentenceMatches.length >= 3) {
    const splitIndex = sentenceMatches.slice(0, 2).join("").length;
    const lead = trimmed.slice(0, splitIndex).trim();
    const rest = trimmed.slice(splitIndex).trim();
    if (rest.length > 0) {
      return { lead, rest };
    }
  }

  return { lead: trimmed, rest: null };
}

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 32 : -32,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -32 : 32,
  }),
};

export const ClientFeedbackSection = () => {
  const verifiedReviews = testimonials.filter((item) => item.verifiedPermission);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number; id: number } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const arcLayerRef = useRef<SVGSVGElement>(null);

  // Living curves: GSAP scroll draw-in + subtle desktop pointer parallax
  useEffect(() => {
    const section = sectionRef.current;
    const svg = arcLayerRef.current;
    if (!section || !svg) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const basePaths = svg.querySelectorAll<SVGPathElement>("[data-arc-base]");
        basePaths.forEach((p) => {
          const len = typeof p.getTotalLength === "function" ? p.getTotalLength() : 500;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });

        gsap.to(basePaths, {
          strokeDashoffset: 0,
          duration: 1.4,
          stagger: 0.16,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) {
      return () => mm.revert();
    }

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width - 0.5) * 26;
      targetY = ((e.clientY - r.top) / r.height - 0.5) * 18;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      svg.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(1.03)`;
      rafId = window.requestAnimationFrame(tick);
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      mm.revert();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stopLenis();
    const restoreInert = setBackgroundInert(["header", "main", "footer"]);
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        triggerRef.current?.focus();
        return;
      }
      trapTabFocus(e, lightboxRef.current);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      startLenis();
      restoreInert();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  if (verifiedReviews.length === 0) {
    return null;
  }

  const hasMultiple = verifiedReviews.length > 1;
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === verifiedReviews.length - 1;
  const current = verifiedReviews[activeIndex] ?? verifiedReviews[0];
  const { lead, rest } = splitReviewLeadAndBody(current.quote);

  const goToIndex = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= verifiedReviews.length || nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const handlePrev = () => {
    if (!isFirst) goToIndex(activeIndex - 1);
  };

  const handleNext = () => {
    if (!isLast) goToIndex(activeIndex + 1);
  };

  // Horizontal swipe detection that never blocks vertical page scrolling (touch-action: pan-y)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || !e.isPrimary) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start || start.id !== e.pointerId || !hasMultiple) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    // Require clear horizontal intent (> 48px and > 1.25x vertical movement)
    if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;

    if (dx < 0 && !isLast) {
      handleNext();
    } else if (dx > 0 && !isFirst) {
      handlePrev();
    }
  };

  const handlePointerCancel = () => {
    pointerStartRef.current = null;
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const reviewContent = (
    <div className="grid items-center gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
      {/* Screenshot Frame (centered & full-width on mobile, 3-layer stacked card depth) */}
      <div className="relative mx-auto w-full max-w-[540px] py-2 lg:mx-0">
        {/* Soft ambient violet glow behind the review card stack (no expensive blur filter) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(112,72,255,0.16)_0%,transparent_66%)]"
        />

        {/* Backing Card Layer 1 (outermost, counter-rotated, subtle violet edge) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 -translate-x-2 translate-y-1.5 -rotate-3 rounded-card border border-[#7048FF]/30 bg-[#0F0B1C]/75 shadow-[0_14px_34px_rgba(0,0,0,0.35)] sm:-translate-x-3 sm:translate-y-2 sm:-rotate-6"
        />

        {/* Backing Card Layer 2 (middle, clockwise rotation, subtle dark translucent surface) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0.5 translate-x-2 translate-y-2 rotate-2 rounded-card border border-[#A78BFF]/20 bg-[#181228]/80 shadow-[0_14px_34px_rgba(0,0,0,0.3)] sm:translate-x-3 sm:translate-y-2.5 sm:rotate-3"
        />

        <figure className="relative z-10 m-0 rounded-card border border-[#7048FF]/45 bg-surface p-3 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.4),0_0_24px_-8px_rgba(112,72,255,0.22)] transition-transform duration-300 ease-editorial sm:p-4 lg:-rotate-1 lg:hover:rotate-0">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-border-soft pb-2.5 font-mono text-[12px] text-muted">
            <span className="text-label">{current.source.toLowerCase()} · original review</span>
            <span>{current.dateLabel}</span>
          </div>

          {current.screenshotSrc && (
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Enlarge ${current.source} client review screenshot`}
              className="group/img relative block w-full overflow-hidden rounded-[10px] border border-border-soft bg-white p-2 text-left transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-3"
            >
              <img
                src={current.screenshotSrc}
                alt={current.screenshotAlt ?? `${current.source} client review`}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block h-auto w-full object-contain"
              />
              <span className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-chip border border-[#D6CFE8] bg-[#F9F7FD] px-3 py-1 font-mono text-[11px] text-[#17102B] transition-colors group-hover/img:border-[#7048FF]">
                <Maximize2 className="h-3 w-3 text-[#5A2FE0]" aria-hidden="true" />
                <span>tap to enlarge</span>
              </span>
            </button>
          )}

          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-muted">
            <span>
              rating:{" "}
              <strong className="font-normal text-fg">{current.rating.toFixed(1)} / 5.0</strong>
            </span>
            <span>source: {current.source.toUpperCase()}</span>
          </figcaption>
        </figure>
      </div>

      {/* Editorial Review Content & Metadata */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex min-h-[36px] items-center gap-2 rounded-chip border border-border bg-surface px-3.5 font-mono text-[12px] font-normal uppercase tracking-wider text-label">
            <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden="true" />
            <span>CLIENT FEEDBACK</span>
          </span>

          <div
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-chip border border-border bg-surface px-3.5 py-1"
            aria-label={`Rated ${current.rating.toFixed(1)} out of 5.0 stars on ${current.source}`}
          >
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-accent text-accent" />
              ))}
            </div>
            <span className="ml-1 font-mono text-[12px] text-fg">
              {current.rating.toFixed(1)} / 5.0
            </span>
          </div>
        </div>

        {/* Exact Verbatim Quote */}
        <blockquote className="mt-5">
          <span
            aria-hidden="true"
            className="block font-display text-3xl font-bold leading-none text-accent sm:text-4xl"
          >
            &ldquo;
          </span>
          <p className="mt-1 text-[17px] font-medium leading-[1.5] text-fg sm:text-[19px]">
            {lead}
            {!rest && <>&rdquo;</>}
          </p>
          {rest && (
            <p className="mt-3 whitespace-pre-line text-[14px] font-medium leading-[1.6] text-muted sm:text-[15px]">
              {rest}&rdquo;
            </p>
          )}
        </blockquote>

        {/* Neutral Attribution Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-chip border border-border bg-surface text-muted"
            >
              <User className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-base font-bold text-fg">{current.authorName}</p>
              <p className="font-mono text-[12px] text-muted">
                {current.authorRole} · {current.dateLabel}
              </p>
            </div>
          </div>

          {current.source.toLowerCase() === "upwork" ? (
            <div className="flex shrink-0 items-center" aria-label="Upwork">
              <img
                src={upworkLogoLight}
                alt="Upwork"
                className="theme-light-only h-6 w-auto object-contain"
              />
              <img
                src={upworkLogoDark}
                alt="Upwork"
                className="theme-dark-only h-6 w-auto object-contain"
              />
            </div>
          ) : (
            <span className="rounded-chip border border-border bg-surface px-4 py-2 font-mono text-[12px] text-label">
              {current.source.toUpperCase()}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <motion.section
        id="feedback"
        ref={sectionRef}
        aria-labelledby="feedback-heading"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden border-t border-border py-14 md:py-24"
      >
        {/* Layer 0: Interactive Glowing Electric-Violet SVG Arcs (anchored start & end points across all viewports) */}
        <svg
          ref={arcLayerRef}
          aria-hidden="true"
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full drop-shadow-[0_0_8px_rgba(112,72,255,0.45)] will-change-transform"
        >
          <defs>
            <linearGradient id="fb-arc-tl" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7048FF" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#A78BFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7048FF" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="fb-arc-tr" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7048FF" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#A78BFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7048FF" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="fb-arc-bl" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7048FF" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#A78BFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7048FF" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Upper-left curve: top edge (220, 0) -> left edge (0, 260) */}
          <path
            data-arc-base
            d="M 220 0 C 210 120, 125 215, 0 260"
            fill="none"
            stroke="url(#fb-arc-tl)"
            strokeWidth="2"
          />
          <path
            pathLength={100}
            d="M 220 0 C 210 120, 125 215, 0 260"
            fill="none"
            stroke="#FFD84D"
            strokeOpacity="0.7"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="fb-arc-pulse"
          />

          {/* Upper-right curve: top edge (880, 0) -> right edge (1200, 260) */}
          <path
            data-arc-base
            d="M 880 0 C 995 55, 1115 140, 1200 260"
            fill="none"
            stroke="url(#fb-arc-tr)"
            strokeWidth="2.2"
          />
          <path
            pathLength={100}
            d="M 880 0 C 995 55, 1115 140, 1200 260"
            fill="none"
            stroke="#A78BFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="fb-arc-pulse fb-arc-pulse--delay-1"
          />

          {/* Bottom-left curve: left edge (0, 490) -> bottom edge (360, 720) */}
          <path
            data-arc-base
            d="M 0 490 C 110 585, 230 660, 360 720"
            fill="none"
            stroke="url(#fb-arc-bl)"
            strokeWidth="2.2"
          />
          <path
            pathLength={100}
            d="M 0 490 C 110 585, 230 660, 360 720"
            fill="none"
            stroke="#A78BFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="fb-arc-pulse fb-arc-pulse--delay-2"
          />
        </svg>

        <div className="container relative z-10">
          {/* Section Header */}
          <div className="mb-8 flex flex-col gap-2.5 border-b border-border pb-6 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
            <div>
              <p data-text-reveal className="font-mono text-[12px] font-normal uppercase tracking-wider text-label">
                04 · client feedback
              </p>
              <h2
                id="feedback-heading"
                data-heading-focus
                className="mt-2 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
              >
                Kind words from clients.
              </h2>
            </div>
            <p data-text-reveal className="mx-auto max-w-[44ch] text-[14px] font-medium leading-[1.5] text-muted sm:mx-0">
              Verified freelance feedback presented alongside its original Upwork review record.
            </p>
          </div>

          {/* Reusable Container: Single Review vs Multi-Review Touch Slider */}
          {hasMultiple ? (
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Client feedback reviews"
              tabIndex={0}
              onKeyDown={handleSliderKeyDown}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              className="touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
            >
              <div className="overflow-x-clip">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current.id}
                    custom={direction}
                    variants={prefersReducedMotion ? undefined : slideVariants}
                    initial={prefersReducedMotion ? false : "enter"}
                    animate="center"
                    exit={prefersReducedMotion ? undefined : "exit"}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {reviewContent}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Controls (non-looping, 44x44px minimum touch targets) */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-soft pt-5">
                <div className="flex items-center gap-1" role="tablist" aria-label="Review slides">
                  {verifiedReviews.map((review, idx) => (
                    <button
                      key={review.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Show review ${idx + 1} of ${verifiedReviews.length}`}
                      onClick={() => goToIndex(idx)}
                      className="inline-flex min-h-[44px] min-w-[28px] items-center justify-center px-1"
                    >
                      <span
                        className={cn(
                          "block h-2.5 rounded-chip transition-all duration-200",
                          idx === activeIndex ? "w-7 bg-accent" : "w-2.5 bg-border hover:bg-muted",
                        )}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <span
                    aria-live="polite"
                    className="font-mono text-[12px] text-muted"
                  >
                    {activeIndex + 1} / {verifiedReviews.length}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={isFirst}
                    aria-label="Previous review"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-chip border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-label disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:text-fg"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={isLast}
                    aria-label="Next review"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-chip border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-label disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:text-fg"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            reviewContent
          )}
        </div>
      </motion.section>

      {/* Accessible Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxOpen && current.screenshotSrc && (
          <motion.div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${current.source} review screenshot enlarged view`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => {
              setLightboxOpen(false);
              triggerRef.current?.focus();
            }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-card border border-border bg-surface p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-4 border-b border-border-soft pb-3">
                <span className="font-mono text-[12px] text-label">
                  {current.source.toLowerCase()} · {current.dateLabel}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close enlarged screenshot"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-chip border border-border bg-surface-2 text-fg transition-colors hover:border-accent hover:text-label"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-[10px] border border-border-soft bg-white p-2 sm:p-4">
                <img
                  src={current.screenshotSrc}
                  alt={current.screenshotAlt ?? `${current.source} client review`}
                  className="block h-auto max-h-[75vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
