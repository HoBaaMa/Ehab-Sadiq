import { useEffect, useRef } from "react";
import { LOGO_E, LOGO_S, LOGO_VIEWBOX } from "./LogoMark";

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/**
 * Opening sequence inspired by the reference portfolio:
 * 1. Traces the vector outlines of the ES monogram.
 * 2. Fills E (--text) and S (--accent) with brand colors.
 * 3. Splits the curtain diagonally along the slant of the logo while
 *    flying the filled mark smoothly into the header logo position.
 *
 * Armed by the inline head script in index.html (`data-intro="play"`),
 * so if JavaScript is unavailable, reduced motion is enabled, or storage
 * fails, the curtain never blocks the page.
 */
export const IntroEntrance = () => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const node = hostRef.current;
    const mark = node?.querySelector<SVGSVGElement>(".intro-es__mark");
    if (!node || !mark || html.dataset.intro !== "play") return;

    let cancelled = false;

    const run = async () => {
      const anims =
        typeof mark.getAnimations === "function"
          ? mark.getAnimations({ subtree: true }).map((a) => a.finished)
          : [];
      const fontsReady = document.fonts?.ready ?? Promise.resolve();

      await Promise.allSettled(anims);
      await Promise.race([fontsReady, wait(1200)]);
      if (cancelled) return;

      const target = document.querySelector(".header-logo-mark")?.getBoundingClientRect();
      const from = mark.getBoundingClientRect();
      html.dataset.intro = "open";

      const flight =
        target && target.width > 0 && from.width > 0
          ? mark.animate(
              [
                { transform: "none" },
                {
                  transform: `translate(${target.left - from.left}px, ${target.top - from.top}px) scale(${target.width / from.width})`,
                },
              ],
              { duration: 900, easing: "cubic-bezier(0.65, 0, 0.2, 1)", fill: "forwards" },
            )
          : mark.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" });

      await Promise.race([flight.finished.catch(() => undefined), wait(1200)]);
      if (!cancelled) {
        delete html.dataset.intro;
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div ref={hostRef} className="intro-es" aria-hidden="true">
      <i className="intro-es__half" />
      <i className="intro-es__half" />
      <svg className="intro-es__mark" viewBox={LOGO_VIEWBOX}>
        <path className="intro-es__fill intro-es__fill--e" d={LOGO_E} fill="var(--text)" />
        <path className="intro-es__fill intro-es__fill--s" d={LOGO_S} fill="var(--accent)" />
        <path className="intro-es__line intro-es__line--e" d={LOGO_E} pathLength={1} />
        <path className="intro-es__line intro-es__line--s" d={LOGO_S} pathLength={1} />
      </svg>
    </div>
  );
};
