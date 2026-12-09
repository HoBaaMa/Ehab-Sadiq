import { useEffect } from "react";

/**
 * Observes [data-heading-focus] and [data-text-reveal] elements across the page
 * and applies `.is-revealed` once when they enter the viewport.
 * Falls back immediately when prefers-reduced-motion is active.
 */
export function useTextReveals(triggerKey?: string) {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-heading-focus], [data-text-reveal]"),
    );
    if (targets.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [triggerKey]);
}
