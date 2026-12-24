import { useEffect, useRef, useState } from "react";
import { profile, skillGroups } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const manifestoWords =
  "Designing maintainable backends, REST APIs, and full-stack web experiences from SQL schema to interface.".split(
    " ",
  );

export const AboutServicesSkillsSection = () => {
  const leadRef = useRef<HTMLParagraphElement>(null);
  const [litCount, setLitCount] = useState<number>(manifestoWords.length);

  // Scroll-scrubbed manifesto lead (words ignite as you scroll)
  useEffect(() => {
    const el = leadRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLitCount(manifestoWords.length);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.88;
      const end = window.innerHeight * 0.36;
      const progress = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      setLitCount(Math.max(1, Math.round(progress * manifestoWords.length)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border py-20 md:py-28"
    >
      <div className="container">
        <div className="mb-8 border-b border-border pb-6">
          <p data-text-reveal className="font-mono text-[12px] font-normal text-label">
            03 · about
          </p>
          <h2
            id="about-heading"
            data-heading-focus
            className="mt-2 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
          >
            Engineering Focus
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Scroll-Scrubbed Manifesto Lead */}
          <p
            ref={leadRef}
            className="max-w-[34ch] font-display text-[24px] font-bold leading-[1.22] tracking-[-0.015em] md:text-[30px]"
          >
            {manifestoWords.map((word, idx) => {
              const isLit = idx < litCount;
              const isAccentWord = word.startsWith("REST") || word.startsWith("SQL");
              return (
                <span
                  key={`${word}-${idx}`}
                  className={cn(
                    "inline-block transition-colors duration-300 ease-editorial",
                    isLit ? (isAccentWord ? "text-label" : "text-fg") : "text-muted/35",
                  )}
                >
                  {word}
                  {idx < manifestoWords.length - 1 ? "\u00A0" : ""}
                </span>
              );
            })}
          </p>

          {/* About Bio Paragraphs */}
          <div className="space-y-4 text-[16px] font-medium leading-[1.6] text-muted">
            {profile.aboutSummary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Compact Technical Skills Matrix */}
        <div className="mt-12 border-t border-border pt-10">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono text-[12px] font-normal text-label">technical skills</h3>
            <span className="font-mono text-[12px] text-muted">
              core stack across backend, data, architecture &amp; web
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                data-text-reveal
                className="rounded-card border border-border bg-surface p-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-label">
                  {group.category}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${group.category} skills`}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-chip border border-border-soft bg-surface-2 px-2.5 py-1 font-mono text-[12px] text-fg"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
