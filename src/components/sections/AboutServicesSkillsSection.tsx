import { useEffect, useRef, useState } from "react";
import { profile, services } from "@/data/portfolio";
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
                <li key={service.id} data-text-reveal className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[12px] font-normal text-label">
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
      </div>
    </section>
  );
};
