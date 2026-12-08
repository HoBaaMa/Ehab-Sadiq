import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, GraduationCap } from "lucide-react";
import { certifications, education, experiences } from "@/data/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export const CredentialsSection = () => {
  const timelineRef = useRef<HTMLOListElement>(null);
  const progressLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = timelineRef.current;
    const progressLine = progressLineRef.current;
    if (!list || !progressLine) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Continuous vertical spine fill synced to scroll progress
        gsap.fromTo(
          progressLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 68%",
              end: "bottom 68%",
              scrub: 0.35,
            },
          },
        );

        // Each row's dot glides along its vertical track and illuminates on scroll
        const rows = list.querySelectorAll<HTMLLIElement>("[data-timeline-row]");
        rows.forEach((row) => {
          const track = row.querySelector<HTMLDivElement>("[data-timeline-track]");
          const dot = row.querySelector<HTMLSpanElement>("[data-timeline-dot]");
          if (!track || !dot) return;

          const travelDistance = Math.max(40, track.clientHeight - 36);

          gsap.fromTo(
            dot,
            { y: 0, scale: 0.9, opacity: 0.65 },
            {
              y: travelDistance,
              scale: 1.25,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top 75%",
                end: "bottom 45%",
                scrub: 0.45,
              },
            },
          );
        });
      }, list);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="border-t border-border py-20 md:py-28"
    >
      <div className="container">
        <div className="mb-6 flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p data-text-reveal className="font-mono text-[12px] font-normal text-label">
              03 · track record
            </p>
            <h2
              id="background-heading"
              data-heading-focus
              className="mt-2 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
            >
              Education, Experience &amp; Programs
            </h2>
          </div>
          <p data-text-reveal className="max-w-[44ch] text-[14px] font-medium leading-[1.5] text-muted">
            Clearly separated academic foundation, freelance delivery, graduation team project,
            and structured training programs.
          </p>
        </div>

        {/* Education Highlight + 3 Programs (16px card gap) */}
        <div className="mb-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="card-surface p-6 md:p-8">
            <div className="flex items-center gap-2.5 font-mono text-xs text-label">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>education · {education.status.toLowerCase()}</span>
            </div>
            <h3 className="mt-3 font-display text-[22px] font-bold text-fg">{education.degree}</h3>
            <p className="mt-1 text-sm text-muted">
              {education.faculty} — {education.institution}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="inline-flex min-h-[36px] items-center rounded-chip border border-accent/40 bg-accent-soft px-3.5 font-mono text-xs text-label">
                class of {education.graduationYear}
              </span>
              <span className="inline-flex min-h-[36px] items-center rounded-chip border border-border bg-surface-2 px-3.5 font-mono text-xs text-fg">
                gpa: {education.gpa}
              </span>
            </div>
          </div>

          <div className="card-surface p-6 md:p-8">
            <div className="flex items-center gap-2.5 font-mono text-xs text-label">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>certifications &amp; programs</span>
            </div>
            <ul className="mt-4 divide-y divide-border-soft">
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="font-display text-base font-bold text-fg">{cert.title}</p>
                    <p className="font-mono text-xs text-muted">{cert.issuer}</p>
                  </div>
                  <span className="shrink-0 rounded-chip border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-muted">
                    {cert.category}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Editorial Timeline with Scroll-Driven Vertical Progress & Traveling Dots */}
        <ol
          ref={timelineRef}
          className="sweep-divider relative divide-y divide-border-soft border-t border-border"
        >
          {/* Continuous Vertical Progress Line (Desktop lg+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[255.5px] top-0 hidden w-px bg-border lg:block"
          >
            <span
              ref={progressLineRef}
              className="block h-full w-[2px] -translate-x-[0.5px] origin-top bg-accent will-change-transform"
            />
          </div>

          {experiences.map((exp) => {
            const isAwardHighlight = exp.id === "observex-project";
            return (
              <li
                key={exp.id}
                data-timeline-row
                className="group grid gap-5 py-9 lg:grid-cols-[240px_32px_1fr] lg:gap-0"
              >
                {/* Sticky Kind / Organization Column */}
                <div className="lg:sticky lg:top-24 lg:self-start lg:pr-6">
                  <span className="font-mono text-xs text-label">{exp.kind.toLowerCase()}</span>
                  <p className="mt-1.5 font-display text-lg font-bold text-fg">
                    {exp.organization}
                  </p>
                </div>

                {/* Vertical Spine Track & Scroll-Traveling Dot */}
                <div
                  data-timeline-track
                  className="relative hidden justify-center lg:flex"
                  aria-hidden="true"
                >
                  <span
                    data-timeline-dot
                    className={cn(
                      "relative z-10 mt-2 h-3.5 w-3.5 rounded-full border-2 will-change-transform",
                      isAwardHighlight
                        ? "border-accent bg-highlight shadow-[0_0_12px_rgba(255,216,77,0.65)]"
                        : "border-accent bg-accent shadow-[0_0_12px_rgba(112,72,255,0.55)]",
                    )}
                  />
                </div>

                {/* Content Column */}
                <div data-text-reveal className="lg:pl-8">
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.01em] text-fg">
                    {exp.title}
                  </h3>
                  <p className="mt-2.5 max-w-[62ch] text-base leading-relaxed text-muted">
                    {exp.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-l border-border pl-4 text-sm text-muted">
                    {exp.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span aria-hidden="true" className="font-mono text-label">
                          →
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
