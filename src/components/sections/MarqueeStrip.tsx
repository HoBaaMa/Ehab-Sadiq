import { useEffect, useRef } from "react";
import { marqueeItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface MarqueeStripProps {
  variant?: "primary" | "alt";
}

const altItems = [
  "Open to Work",
  "ASP.NET Core",
  "Clean Architecture",
  "Available 2026",
  "SQL Server",
  "Full-Stack Delivery",
];

/**
 * Velocity-reactive marquee strip.
 * - "primary": tilted signal-orange tape bridging Hero and Projects
 * - "alt": reverse-scrolling surface strip before Contact
 * Decorative (aria-hidden): pauses when off-screen, slows on hover, and
 * falls back to static layout under prefers-reduced-motion.
 */
export const MarqueeStrip = ({ variant = "primary" }: MarqueeStripProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const items = variant === "primary" ? marqueeItems : altItems;
  const direction = variant === "primary" ? -1 : 1;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let offset = direction === 1 ? -(track.scrollWidth / 2) : 0;
    let halfWidth = track.scrollWidth / 2;
    let lastScrollY = window.scrollY;
    let smoothedVelocity = 0;
    let isHovered = false;
    let isVisible = true;
    let rafId = 0;

    const updateWidth = () => {
      halfWidth = track.scrollWidth / 2;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(wrapper);

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const onEnter = () => {
      if (finePointer) isHovered = true;
    };
    const onLeave = () => {
      isHovered = false;
    };

    wrapper.addEventListener("mouseenter", onEnter);
    wrapper.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", updateWidth);

    const tick = () => {
      if (isVisible && halfWidth > 0) {
        const currentY = window.scrollY;
        const deltaY = currentY - lastScrollY;
        lastScrollY = currentY;
        smoothedVelocity += (deltaY - smoothedVelocity) * 0.15;

        const baseStep = variant === "primary" ? 0.62 : 0.48;
        const step = isHovered
          ? baseStep * 0.12
          : baseStep + Math.abs(smoothedVelocity) * 0.12;

        offset += direction * step;
        if (offset <= -halfWidth) offset += halfWidth;
        if (offset > 0) offset -= halfWidth;

        const skew = isHovered
          ? 0
          : Math.max(-3.5, Math.min(3.5, smoothedVelocity * 0.08));

        track.style.transform = `translate3d(${offset}px, 0, 0) skewX(${skew}deg)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      wrapper.removeEventListener("mouseenter", onEnter);
      wrapper.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", updateWidth);
    };
  }, [direction, variant]);

  const isPrimary = variant === "primary";

  const renderGroup = (prefix: string) => (
    <div className="flex shrink-0 items-center">
      {items.map((item, idx) => (
        <span key={`${prefix}-${item}`} className="flex items-center whitespace-nowrap px-4">
          <span
            className={cn(
              "font-display text-[clamp(1.15rem,2.4vw,1.85rem)] font-bold tracking-tight",
              isPrimary
                ? idx % 2 === 0
                  ? "text-[#17102B]"
                  : "text-transparent [-webkit-text-stroke:1.2px_#17102B]"
                : idx % 2 === 0
                  ? "text-fg"
                  : "text-transparent [-webkit-text-stroke:1.2px_var(--text)]",
            )}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "ml-6 font-mono text-base",
              isPrimary ? "text-[#17102B]/60" : "text-accent",
            )}
          >
            {isPrimary ? "→" : "✳"}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={cn(
        "relative z-20 overflow-x-clip py-3.5",
        isPrimary
          ? "my-4 -rotate-[1.2deg] scale-[1.02] border-y border-[#17102B]/20 bg-highlight shadow-[0_12px_34px_-18px_rgba(0,0,0,0.45)]"
          : "border-t border-border bg-surface",
      )}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderGroup("a")}
        {renderGroup("b")}
      </div>
    </div>
  );
};
