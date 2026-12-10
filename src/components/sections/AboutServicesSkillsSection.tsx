import { useEffect, useRef, useState } from "react";
import { profile, services, skillGroups } from "@/data/portfolio";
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
      className="border-t border-border bg-surface/40 py-20 md:py-28"
    >
      <div className="container">
        <div className="mb-6 border-b border-border pb-6">
          <p data-text-reveal className="font-mono text-[12px] font-normal text-label">
            02 · capabilities
          </p>
          <h2
            id="about-heading"
            data-heading-focus
            className="mt-2 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
          >
            Engineering Focus &amp; Services
          </h2>
        </div>

        {/* Scroll-Scrubbed Manifesto Lead */}
        <p
          ref={leadRef}
          className="mb-8 max-w-[36ch] font-display text-[22px] font-bold leading-[1.25] tracking-[-0.01em] md:text-[26px]"
        >
          {manifestoWords.map((word, idx) => {
            const isLit = idx < litCount;
            const isAccentWord = word.startsWith("Clean") || word.startsWith("REST");
            return (
              <span
                key={`${word}-${idx}`}
                className={cn(
                  "inline-block transition-colors duration-300 ease-editorial",
                  isLit ? (isAccentWord ? "text-label" : "text-fg") : "text-muted/40",
                )}
              >
                {word}
                {idx < manifestoWords.length - 1 ? "\u00A0" : ""}
              </span>
            );
          })}
        </p>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Left Column: About Bio */}
          <div className="space-y-4 text-[16px] font-medium leading-[1.55] text-muted">
            {profile.aboutSummary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Right Column: 5 Services */}
          <div>
            <h3 className="font-mono text-[12px] font-normal text-label">services</h3>
            <ol className="mt-4 divide-y divide-border-soft border-y border-border">
              {services.map((service) => (
                <li
                  key={service.id}
                  data-text-reveal
                  className="group rounded-control px-2 py-4 transition-colors duration-200 hover:bg-surface-2/60"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[12px] font-normal text-label transition-transform duration-200 group-hover:translate-x-0.5">
                      {service.index}
                    </span>
                    <h4 className="font-display text-[20px] font-bold text-fg">{service.title}</h4>
                  </div>
                  <p className="mt-1.5 pl-7 text-[14px] font-medium leading-[1.5] text-muted">
                    {service.description}
                  </p>
                </li>
              ))}
            </ol>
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
