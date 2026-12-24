import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import ehabPortrait from "@/assets/ehab-portrait.webp";
import {
  EHAB_VIEWBOX,
  LOGO_E,
  LOGO_S,
  LOGO_VIEWBOX,
  SADIQ_VIEWBOX,
  WORDMARK_EHAB,
  WORDMARK_SADIQ,
} from "@/components/layout/LogoMark";
import { profile } from "@/data/portfolio";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const ctaLabelRef = useRef<HTMLSpanElement>(null);
  const githubUrl =
    profile.socialLinks.find((l) => l.platform === "github")?.url ?? "https://github.com/HoBaaMa";
  const linkedinUrl =
    profile.socialLinks.find((l) => l.platform === "linkedin")?.url ??
    "https://www.linkedin.com/in/ehab-sadiq/";

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (motionQuery.matches) return;

    const person = node.querySelector<HTMLElement>(".poster-hero__person");
    const watermark = node.querySelector<HTMLElement>(".poster-hero__mark");
    const words = Array.from(node.querySelectorAll<HTMLElement>(".poster-hero__word"));
    const lights = Array.from(node.querySelectorAll<HTMLElement>(".poster-hero__light i"));

    let goalX = 0;
    let goalY = 0;
    let x = 0;
    let y = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let active = true;

    const onPointerMove = (e: PointerEvent) => {
      goalX = e.clientX / window.innerWidth - 0.5;
      goalY = e.clientY / window.innerHeight - 0.5;
    };

    if (fineQuery.matches) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const tick = (now: number) => {
      if (!active) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isMobile = window.innerWidth <= 860;
      const scroll = clamp(window.scrollY / Math.max(1, node.offsetHeight));
      const lerpFactor = 1 - Math.exp(-5 * dt);
      x += (goalX - x) * lerpFactor;
      y += (goalY - y) * lerpFactor;

      const vh = window.innerHeight;
      if (person) {
        if (isMobile) {
          person.style.transform = "";
        } else {
          person.style.transform = `translate3d(${(x * 20).toFixed(1)}px, ${(y * 8 + scroll * vh * 0.1).toFixed(1)}px, 0) scale(${(1 + scroll * 0.05).toFixed(4)})`;
        }
      }

      lights.forEach((light) => {
        if (isMobile) {
          light.style.transform = "";
        } else {
          light.style.transform = `translate3d(${(x * 58).toFixed(1)}px, ${(y * 42).toFixed(1)}px, 0)`;
        }
      });

      if (watermark) {
        if (isMobile) {
          watermark.style.transform = "";
        } else {
          watermark.style.transform = `translate3d(${(-x * 16).toFixed(1)}px, ${(-y * 10 - scroll * vh * 0.04).toFixed(1)}px, 0)`;
        }
      }

      words.forEach((word, index) => {
        const side = index === 0 ? -1 : 1;
        const spreadFactor = isMobile ? 0.26 : 0.15;
        const spread = side * scroll * window.innerWidth * spreadFactor;
        const parallaxX = isMobile ? 0 : x * 24;
        const driftY = scroll * vh * (isMobile ? 0.1 : 0.16);
        word.style.transform = `translate3d(${(spread - parallaxX).toFixed(1)}px, ${driftY.toFixed(1)}px, 0)`;
        word.style.opacity = clamp(1 - scroll * (isMobile ? 1.25 : 1.15)).toFixed(3);
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      [person, watermark, ...lights, ...words].forEach((el) => {
        if (!el) return;
        el.style.transform = "";
        el.style.opacity = "";
      });
    };
  }, []);

  // Gentle magnetic pull on the Explore Work CTA button (matches reference cta.tsx)
  useEffect(() => {
    const node = ctaRef.current;
    const label = ctaLabelRef.current;
    if (!node) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (motionQuery.matches || !fineQuery.matches) return;

    const strength = 0.28;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let raf = 0;

    const step = () => {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      node.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      if (label) {
        label.style.translate = `${(x * 0.35).toFixed(2)}px ${(y * 0.35).toFixed(2)}px`;
      }
      const moving = Math.abs(targetX - x) > 0.05 || Math.abs(targetY - y) > 0.05;
      raf = moving ? window.requestAnimationFrame(step) : 0;
    };

    const go = () => {
      if (!raf) raf = window.requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      targetX = (event.clientX - (box.left - x + box.width / 2)) * strength;
      targetY = (event.clientY - (box.top - y + box.height / 2)) * strength * 1.2;
      go();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      go();
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      node.style.translate = "";
      if (label) label.style.translate = "";
    };
  }, []);

  const scrollToSection = (id: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="poster-hero relative bg-bg text-fg"
    >
      {/* Ambient Radial Lights (Navy & Electric Violet, zero yellow) */}
      <div className="poster-hero__light" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      {/* Top Centered Status Eyebrow */}
      <p className="poster-hero__status inline-flex items-center gap-2 font-mono text-[12px] text-label">
        <span aria-hidden="true" className="dot-live" />
        <span>
          open to work · {profile.location} · portfolio &apos;26
        </span>
      </p>

      {/* Split Custom Geometric SVG Wordmark flanking the Portrait (0 KB extra webfont) */}
      <h1 id="hero-title" aria-label={profile.fullName} className="poster-hero__name">
        <span className="poster-hero__word" aria-hidden="true">
          <svg
            viewBox={EHAB_VIEWBOX}
            className="poster-hero__wordmark poster-hero__wordmark--ehab"
            aria-hidden="true"
          >
            <path d={WORDMARK_EHAB} fill="var(--text)" fillRule="evenodd" />
          </svg>
        </span>
        <span className="poster-hero__word" aria-hidden="true">
          <svg
            viewBox={SADIQ_VIEWBOX}
            className="poster-hero__wordmark poster-hero__wordmark--sadiq pointer-events-auto cursor-default"
            aria-hidden="true"
          >
            <path d={WORDMARK_SADIQ} fillRule="evenodd" />
          </svg>
        </span>
      </h1>

      {/* Centered Portrait + Oversized ES Monogram Watermark */}
      <div className="poster-hero__figure">
        <div className="poster-hero__person">
          <div className="poster-hero__mark" aria-hidden="true">
            <span className="poster-hero__halo" />
            <svg viewBox={LOGO_VIEWBOX} fill="none" className="poster-hero__es">
              {/* Base monogram silhouette */}
              <path
                d={LOGO_E}
                fill="rgb(var(--text-rgb) / 3%)"
                stroke="rgb(var(--text-rgb) / 16%)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d={LOGO_S}
                fill="rgb(var(--accent-rgb) / 9%)"
                stroke="rgb(var(--accent-rgb) / 36%)"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              {/* Traveling light beams along the E and S outlines */}
              <path
                d={LOGO_E}
                pathLength={1}
                fill="none"
                className="poster-hero__beam poster-hero__beam--e"
              />
              <path
                d={LOGO_S}
                pathLength={1}
                fill="none"
                className="poster-hero__beam poster-hero__beam--s"
              />
            </svg>
          </div>
          <img
            src={ehabPortrait}
            alt="Ehab Sadiq portrait"
            width={1200}
            height={1200}
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
        </div>
      </div>

      {/* Bottom-Left Role & Intro */}
      <div className="poster-hero__side poster-hero__side--start">
        <p className="font-display text-[clamp(1.05rem,1.45vw,1.3rem)] font-bold leading-[1.3] text-fg">
          {profile.headline}
        </p>
        <p className="mt-2.5 text-[14px] font-medium leading-[1.6] text-muted sm:text-[15px]">
          2026 Computer Science graduate building reliable ASP.NET Core REST APIs, Clean
          Architecture systems, and full-stack web apps.
        </p>
      </div>

      {/* Bottom-Right Primary CTA & Quick Links */}
      <div className="poster-hero__side poster-hero__side--end">
        <button
          ref={ctaRef}
          type="button"
          onClick={() => scrollToSection("projects")}
          className="accent-glow group inline-flex min-h-[44px] items-center gap-2 rounded-chip bg-accent px-6 py-2.5 font-display text-[14px] font-bold text-accent-ink will-change-transform"
        >
          <span ref={ctaLabelRef} className="inline-block will-change-transform">
            Explore Work
          </span>
          <ArrowDown
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </button>

        <ul className="poster-hero__links font-mono text-[13px] text-muted">
          <li>
            <a href={profile.resumeUrl} download className="hover:text-fg">
              <ArrowDown className="h-3.5 w-3.5 text-label" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </li>
          <li>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              <Github className="h-3.5 w-3.5 text-label" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </li>
          <li>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
              <Linkedin className="h-3.5 w-3.5 text-label" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex min-h-[28px] items-center gap-2 whitespace-nowrap transition-colors hover:text-fg"
            >
              <ArrowUpRight className="h-3.5 w-3.5 text-label" aria-hidden="true" />
              <span>Contact</span>
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
};
