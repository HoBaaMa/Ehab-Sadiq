import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Download } from "lucide-react";
import { pipelineSteps, profile } from "@/data/portfolio";

const firstLetters = Array.from("Ehab");
const lastLetters = Array.from("Sadiq");

export const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // GSAP entrance stagger (skipped under prefers-reduced-motion)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-stagger]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }, el);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Living Name: per-letter pointer proximity wave (from portfolio-source)
  useEffect(() => {
    const hero = sectionRef.current;
    if (!hero) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) return;

    const total = firstLetters.length + lastLetters.length;
    const state = Array.from({ length: total }, () => ({ y: 0, ty: 0, s: 1, ts: 1 }));
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      charRefs.current.forEach((span, idx) => {
        if (!span) return;
        const r = span.getBoundingClientRect();
        const dist = Math.hypot(
          e.clientX - (r.left + r.width / 2),
          e.clientY - (r.top + r.height / 2),
        );
        const p = Math.max(0, 1 - dist / 340);
        state[idx].ty = -p * 0.06;
        state[idx].ts = 1 + p * 0.045;
      });
    };

    const onLeave = () => {
      state.forEach((st) => {
        st.ty = 0;
        st.ts = 1;
      });
    };

    const loop = () => {
      charRefs.current.forEach((span, idx) => {
        if (!span) return;
        const st = state[idx];
        st.y += (st.ty - st.y) * 0.16;
        st.s += (st.ts - st.s) * 0.16;
        span.style.transform = `translateY(${st.y.toFixed(4)}em) scale(${st.s.toFixed(4)})`;
      });
      rafId = window.requestAnimationFrame(loop);
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToProjects = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("projects")?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-10 pt-28 md:pb-12 md:pt-32"
    >
      {/* Ambient Radial Glow + Architectural Drafting Grid + Drifting Embers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] -top-[14%] z-0 h-[72%] w-[64%] rounded-full bg-[radial-gradient(closest-side,rgba(112,72,255,0.12),transparent_72%)]"
      />
      <div aria-hidden="true" className="drafting-grid pointer-events-none absolute inset-0 z-0" />
      <div aria-hidden="true" className="hero-embers pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="container relative z-10 flex flex-1 flex-col justify-center">
        {/* 1. Kicker Row */}
        <div
          data-hero-stagger
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5 font-mono text-[13px] font-normal text-muted"
        >
          <span>
            .NET Backend <em className="not-italic text-label">&amp;</em> Full-Stack Developer
          </span>
          <span>
            {profile.location} · Portfolio <span className="text-label">&apos;26</span>
          </span>
        </div>

        {/* 2. Stacked Display Name (portfolio-source composition + living-name wave) */}
        <h1
          aria-label="Ehab Sadiq"
          data-hero-stagger
          className="mt-7 font-display text-[clamp(3.6rem,15vw,11.5rem)] font-bold leading-[0.9] tracking-[-0.03em] text-fg sm:mt-9"
        >
          <span aria-hidden="true" className="block py-[0.04em]">
            {firstLetters.map((char, idx) => (
              <span
                key={`f-${idx}`}
                ref={(el) => {
                  charRefs.current[idx] = el;
                }}
                style={{ "--i": idx } as CSSProperties}
                className="hero-ch inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </span>

          <span
            aria-hidden="true"
            className="block py-[0.04em] sm:ml-[clamp(0px,7vw,8.5rem)]"
          >
            <span className="inline-flex items-start">
              <span className="cursor-default text-transparent [-webkit-text-stroke:1.5px_var(--text)] transition-colors duration-300 ease-editorial hover:text-accent hover:[-webkit-text-stroke-color:var(--accent)]">
                {lastLetters.map((char, idx) => {
                  const globalIdx = firstLetters.length + idx;
                  return (
                    <span
                      key={`l-${idx}`}
                      ref={(el) => {
                        charRefs.current[globalIdx] = el;
                      }}
                      style={{ "--i": globalIdx } as CSSProperties}
                      className="hero-ch inline-block will-change-transform"
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
              <sup className="animate-slow-spin ml-2 inline-block origin-center text-[0.18em] leading-none text-accent">
                ✳
              </sup>
            </span>
          </span>
        </h1>

        {/* 3. Lower Statement + CTAs + Desktop Architecture Pipeline Card */}
        <div
          data-hero-stagger
          className="mt-8 grid gap-8 sm:mt-11 lg:grid-cols-[1.15fr_0.85fr] lg:items-end"
        >
          <div>
            <p className="max-w-[48ch] text-[16px] font-medium leading-[1.55] text-muted sm:text-[18px]">
              Building{" "}
              <span className="squiggle-accent text-fg">reliable backend systems</span>,
              ASP.NET Core REST APIs, and full-stack web applications — engineered with{" "}
              <span className="text-fg">Clean Architecture</span> from SQL schema to interface.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToProjects}
                className="accent-glow group inline-flex min-h-[44px] items-center gap-2 rounded-chip bg-accent px-6 py-2.5 text-[14px] font-medium text-accent-ink transition-transform duration-200 ease-editorial hover:-translate-y-0.5"
              >
                <span>Explore Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href={profile.resumeUrl}
                download
                className="inline-flex min-h-[44px] items-center gap-2 rounded-chip border border-border bg-surface px-6 py-2.5 text-[14px] font-medium text-fg transition-all duration-200 ease-editorial hover:-translate-y-0.5 hover:border-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <aside
            aria-label="Engineering delivery pipeline"
            className="hidden rounded-card border border-border bg-surface/80 p-5 backdrop-blur-sm lg:block"
          >
            <div className="flex items-center justify-between border-b border-border-soft pb-3 font-mono text-[11px] uppercase tracking-wider text-label">
              <span>.net delivery pipeline</span>
              <span className="inline-flex items-center gap-1.5 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden="true" />
                clean architecture
              </span>
            </div>
            <ol className="mt-3.5 grid grid-cols-2 gap-2.5">
              {pipelineSteps.map((step, idx) => (
                <li
                  key={step.id}
                  className="rounded-control border border-border-soft bg-surface-2/70 px-3 py-2.5"
                >
                  <span className="block font-mono text-[10px] text-label">0{idx + 1}</span>
                  <span className="mt-0.5 block font-mono text-[12px] font-medium text-fg">
                    {step.label}
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        {/* 4. Hero Footer Cue (animated scroll line + proof caption) */}
        <div
          data-hero-stagger
          className="sweep-divider mt-10 flex flex-col gap-3 border-t border-border pt-4 font-mono text-[13px] font-normal text-muted sm:mt-14 sm:flex-row sm:items-center sm:justify-between"
        >
          <button
            type="button"
            onClick={scrollToProjects}
            className="inline-flex min-h-[44px] items-center gap-3 text-left text-fg transition-colors hover:text-label"
          >
            <span className="uppercase tracking-wider">Scroll</span>
            <span
              aria-hidden="true"
              className="scroll-cue-line relative h-px w-14 overflow-hidden bg-border"
            />
          </button>

          <p className="flex flex-wrap items-center gap-2.5">
            <span>B.Sc. CS &apos;26 (GPA 3.68)</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>
              Observex · <em className="not-italic text-label">NUB Best Graduation Projects</em>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
