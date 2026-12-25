import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import {
  EHAB_VIEWBOX,
  SADIQ_VIEWBOX,
  WORDMARK_EHAB,
  WORDMARK_SADIQ,
} from "@/components/layout/LogoMark";
import { profile } from "@/data/portfolio";

const UpworkIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-muted" aria-hidden="true">
    <path d="M18.56 6.02a4.68 4.68 0 0 0-4.46 3.3c-.63-1.08-1.15-2.38-1.54-3.78H9.88v6.14a2.32 2.32 0 1 1-4.64 0V5.54H2.56v6.14a5 5 0 0 0 9.98.48v-.12c.36.73.81 1.49 1.35 2.2l-1.15 5.42h2.74l.83-3.92c.73.47 1.59.75 2.52.75a4.72 4.72 0 0 0 4.73-4.74 4.72 4.72 0 0 0-4.73-4.73Zm0 7.08a2.35 2.35 0 0 1-1.94-.99l.15-.71.01-.03c.26-1.12.78-2.99 1.78-2.99a2.36 2.36 0 1 1 0 4.72Z" />
  </svg>
);

const FreelancerIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-muted" aria-hidden="true">
    <path d="M14.09 5.5 16.5 9l5.5-3.5H14.09ZM3.2 5.5l4.9 4.7 1.6-2.4L3.2 5.5Zm6.9 2.7L8.4 10.7l3.2 1.8 1.5-2.6-3-1.7Zm-1.9 3.3-5.7 7 5.7-3.4 2.4-2.1-2.4-1.5Zm4.1-.2-2 3.3 2.9 3.9 2.5-5.6-3.4-1.6Z" />
  </svg>
);

export const SiteFooter = () => {
  const magnetRef = useRef<HTMLAnchorElement>(null);
  const [wordmarkFilled, setWordmarkFilled] = useState(false);
  const contactLinks = profile.socialLinks.filter((l) => l.showInContact && l.platform !== "email");

  // Magnetic pointer pull on the email bar (desktop fine pointer only)
  useEffect(() => {
    const el = magnetRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate3d(${(x * 0.04).toFixed(1)}px, ${(y * 0.12).toFixed(1)}px, 0)`;
    };
    const onLeave = () => {
      el.style.transform = "";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <footer id="contact" className="border-t border-border bg-surface/50">
      <div className="container py-16 md:py-24">
        <div className="mb-6 border-b border-border pb-6">
          <p data-text-reveal className="font-mono text-[12px] font-normal text-label">
            07 · contact
          </p>
          <h2
            data-heading-focus
            className="mt-2 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
          >
            Let&apos;s build something{" "}
            <span className="squiggle-accent text-label">reliable</span>.
          </h2>
          <p data-text-reveal className="mt-4 max-w-[54ch] text-[16px] font-medium leading-[1.5] text-muted">
            {profile.availabilityLabel}. Reach out directly by email for junior .NET backend roles,
            internships, full-stack opportunities, or WordPress &amp; WooCommerce projects.
          </p>
        </div>

        {/* Full-Width Magnetic Email Bar (bottom-up accent sweep on hover) */}
        <a
          ref={magnetRef}
          href={`mailto:${profile.email}`}
          className="group relative flex min-h-[76px] flex-wrap items-center justify-between gap-4 overflow-hidden border-y border-border px-0 py-6 transition-[padding,border-color,transform] duration-300 ease-editorial hover:border-accent hover:px-6"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-300 ease-editorial group-hover:scale-y-100"
          />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
            <span className="font-mono text-xs uppercase tracking-wider text-label transition-colors group-hover:text-accent-ink/80">
              email me
            </span>
            <span className="font-display text-[clamp(1.35rem,3.6vw,2.75rem)] font-bold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent-ink">
              {profile.email}
            </span>
          </div>
          <ArrowUpRight
            className="h-7 w-7 text-label transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-ink"
            aria-hidden="true"
          />
        </a>

        {/* Links + CV Row */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={link.note}
              className="card-surface group flex min-h-[76px] flex-col justify-between p-4"
            >
              <span className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-label">
                <span>{link.platform}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 flex items-center gap-2 font-display text-base font-bold text-fg">
                {link.platform === "github" && <Github className="h-4 w-4 text-muted" aria-hidden="true" />}
                {link.platform === "linkedin" && <Linkedin className="h-4 w-4 text-muted" aria-hidden="true" />}
                {link.platform === "upwork" && <UpworkIcon />}
                {link.platform === "freelancer" && <FreelancerIcon />}
                <span>{link.label}</span>
              </span>
            </a>
          ))}

          <a
            href={profile.resumeUrl}
            download
            className="card-surface group flex min-h-[76px] flex-col justify-between p-4"
          >
            <span className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-label">
              <span>resume</span>
              <Download
                className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </span>
            <span className="mt-2 font-display text-base font-bold text-fg">Download CV (PDF)</span>
          </a>
        </div>

        {/* Giant Centered Custom SVG Wordmark (hollow outline, fills violet on hover or click) */}
        <div className="mt-16 flex justify-center overflow-hidden border-t border-border-soft pt-12 pb-2">
          <button
            type="button"
            onClick={() => setWordmarkFilled((prev) => !prev)}
            data-filled={wordmarkFilled ? "" : undefined}
            aria-label="Toggle Ehab Sadiq wordmark fill"
            className="footer-wordmark-group flex flex-wrap items-start justify-center gap-x-5 gap-y-3 sm:gap-x-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
          >
            <svg
              viewBox={EHAB_VIEWBOX}
              className="h-[clamp(2.4rem,9vw,7.5rem)] w-auto overflow-visible"
              aria-hidden="true"
            >
              <path d={WORDMARK_EHAB} fillRule="evenodd" />
            </svg>
            <svg
              viewBox={SADIQ_VIEWBOX}
              className="h-[clamp(2.65rem,9.9vw,8.28rem)] w-auto overflow-visible"
              aria-hidden="true"
            >
              <path d={WORDMARK_SADIQ} fillRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Footer Meta Bar */}
        <div className="mt-8 grid gap-4 border-t border-border pt-6 font-mono text-[13px] text-muted sm:grid-cols-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-label">index</p>
            <p className="mt-1 text-fg">© {new Date().getFullYear()} {profile.fullName}</p>
            <p>{profile.location}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-label">status</p>
            <p className="mt-1 flex items-center gap-2 text-fg">
              <span className="dot-live shrink-0" aria-hidden="true" />
              <span>{profile.availabilityLabel}</span>
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] uppercase tracking-wider text-label">navigation</p>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
              }}
              className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-fg transition-colors hover:text-label"
            >
              <span>back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
