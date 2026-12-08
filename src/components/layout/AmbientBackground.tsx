import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Unified, theme-aware Ambient Generative Background.
 * - Uses DESIGN.md Violet (#7048FF) & Butter (#FFD84D) variables
 * - CSS-animated gradient mesh + subtle masked technical grid
 * - Scroll-scrubbed ambient light orbs (GSAP + ScrollTrigger, GPU transform only)
 * - Disabled motion under prefers-reduced-motion
 */
export const AmbientBackground = () => {
  const orbPrimaryRef = useRef<HTMLDivElement>(null);
  const orbSecondaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orb1 = orbPrimaryRef.current;
    const orb2 = orbSecondaryRef.current;
    if (!orb1 || !orb2) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.to(orb1, {
          xPercent: 18,
          yPercent: 22,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
          },
        });

        gsap.to(orb2, {
          xPercent: -16,
          yPercent: -18,
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
          },
        });
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: Slowly drifting violet gradient mesh */}
      <div className="ambient-mesh absolute -inset-[8%]" />

      {/* Layer 2: Subtle masked technical grid */}
      <div className="ambient-grid absolute inset-0" />

      {/* Layer 3: Scroll-responsive soft radial violet orbs (no heavy blur filter) */}
      <div
        ref={orbPrimaryRef}
        className="absolute -left-[12%] top-[8%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(112,72,255,0.09)_0%,transparent_68%)] will-change-transform md:h-[720px] md:w-[720px]"
      />
      <div
        ref={orbSecondaryRef}
        className="absolute -right-[10%] bottom-[6%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(167,139,255,0.08)_0%,transparent_68%)] will-change-transform md:h-[640px] md:w-[640px]"
      />

      {/* Layer 4: Extremely restrained Butter Yellow micro-details */}
      <span className="absolute right-[14%] top-[22%] h-1.5 w-1.5 rounded-full bg-highlight opacity-55" />
      <span className="absolute bottom-[28%] left-[10%] hidden h-1 w-1 rounded-full bg-highlight opacity-45 sm:block" />
    </div>
  );
};
