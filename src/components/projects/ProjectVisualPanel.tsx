import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import veroneDesktop from "@/assets/verone-desktop.webp";
import veroneMobile from "@/assets/verone-mobile.webp";
import type { ProjectSummary } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface ProjectVisualPanelProps {
  project: ProjectSummary;
}

export const ProjectVisualPanel = ({ project }: ProjectVisualPanelProps) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // GSAP SVG stroke trace animation
  useEffect(() => {
    const el = panelRef.current;
    if (
      !el ||
      project.visualType === "eurofabrics-preview" ||
      project.visualType === "verone-showcase"
    ) {
      return;
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const paths = el.querySelectorAll<SVGGeometryElement>("[data-svg-trace]");
        paths.forEach((p) => {
          const length = typeof p.getTotalLength === "function" ? p.getTotalLength() : 220;
          gsap.set(p, { strokeDasharray: length, strokeDashoffset: length });
        });

        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      }, el);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [project.visualType]);

  // 3D perspective tilt + pointer torchlight (--sx/--sy) on desktop fine pointer
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    let active = false;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transition = "transform 0.14s ease-out";
      el.style.transform = `perspective(1100px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) scale(1.01)`;
      el.style.setProperty("--sx", `${((px + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--sy", `${((py + 0.5) * 100).toFixed(1)}%`);
    };

    const onLeave = () => {
      el.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.transform = "";
    };

    const attach = () => {
      if (active) return;
      active = true;
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    };

    const detach = () => {
      if (!active) return;
      active = false;
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.transition = "";
      el.style.transform = "";
    };

    const syncEligibility = () => {
      if (!motionQuery.matches && fineQuery.matches) {
        attach();
      } else {
        detach();
      }
    };

    syncEligibility();
    motionQuery.addEventListener("change", syncEligibility);
    fineQuery.addEventListener("change", syncEligibility);

    return () => {
      detach();
      motionQuery.removeEventListener("change", syncEligibility);
      fineQuery.removeEventListener("change", syncEligibility);
    };
  }, []);

  return (
    <div
      ref={panelRef}
      data-project-media
      className="panel-grid group/panel relative aspect-[7/5] w-full overflow-hidden border-b border-border"
    >
      {/* Pointer-following torchlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--sx, 50%) var(--sy, 42%), rgba(112, 72, 255, 0.18), transparent 62%)",
        }}
      />

      {/* Midpoint registration ticks */}
      <span aria-hidden="true" className="absolute left-2 top-1/2 h-3 w-px -translate-y-1/2 bg-[#4E5A80]" />
      <span aria-hidden="true" className="absolute right-2 top-1/2 h-3 w-px -translate-y-1/2 bg-[#4E5A80]" />

      {project.visualType === "observex-architecture" && (
        <svg
          viewBox="0 0 420 300"
          className="h-full w-full p-4"
          role="img"
          aria-label="Observex 4-layer Clean Architecture and SignalR integration diagram"
        >
          <text x="20" y="28" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10">
            CLEAN ARCHITECTURE · .NET 9
          </text>
          <text x="302" y="28" fill="#9b8cff" fontFamily="JetBrains Mono, monospace" fontSize="10">
            SIGNALR + REST v1
          </text>

          {/* 4 Architecture Layers */}
          <rect x="28" y="54" width="210" height="38" rx="8" fill="#161618" stroke="#7048FF" strokeWidth="1.3" data-svg-trace />
          <text x="44" y="77" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="11">
            01. Observex.API (v1 + Hub)
          </text>

          <rect x="28" y="106" width="210" height="38" rx="8" fill="#161618" stroke="#2a2a2e" strokeWidth="1.2" data-svg-trace />
          <text x="44" y="129" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="11">
            02. Observex.Application
          </text>

          <rect x="28" y="158" width="210" height="38" rx="8" fill="#161618" stroke="#2a2a2e" strokeWidth="1.2" data-svg-trace />
          <text x="44" y="181" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="11">
            03. Observex.Core (Domain)
          </text>

          <rect x="28" y="210" width="210" height="38" rx="8" fill="#161618" stroke="#2a2a2e" strokeWidth="1.2" data-svg-trace />
          <text x="44" y="233" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="11">
            04. Infrastructure (SQL)
          </text>

          {/* Integration connectors */}
          <path d="M238 73H286" stroke="#7048FF" strokeWidth="1.5" data-svg-trace />
          <path d="M262 73V229H286" stroke="#7048FF" strokeWidth="1.2" fill="none" data-svg-trace />
          <path d="M262 151H286" stroke="#7048FF" strokeWidth="1.2" data-svg-trace />

          {/* Connected clients */}
          <rect x="286" y="54" width="106" height="38" rx="8" fill="#121214" stroke="#7048FF" strokeWidth="1" />
          <circle cx="297" cy="73" r="3" fill="#c9beff" />
          <text x="307" y="77" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
            React Admin
          </text>

          <rect x="286" y="132" width="106" height="38" rx="8" fill="#121214" stroke="#2a2a2e" strokeWidth="1" />
          <text x="302" y="155" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
            Flutter App
          </text>

          <rect x="286" y="210" width="106" height="38" rx="8" fill="#121214" stroke="#2a2a2e" strokeWidth="1" />
          <text x="298" y="233" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
            CV / AI Module
          </text>

          <text x="20" y="278" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10">
            NUB GRADUATION PROJECT · REAL-TIME NOTIFICATIONS
          </text>
        </svg>
      )}

      {project.visualType === "blog-api-flow" && (
        <svg
          viewBox="0 0 420 300"
          className="h-full w-full p-4"
          role="img"
          aria-label="Blog API layered request flow with JWT auth, rate limiting, and RFC 7807 diagnostics"
        >
          <text x="20" y="28" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10">
            ASP.NET CORE 8 · LAYERED API
          </text>
          <text x="284" y="28" fill="#9b8cff" fontFamily="JetBrains Mono, monospace" fontSize="10">
            JWT + EF CORE + SQL
          </text>

          <rect x="24" y="82" width="110" height="46" rx="8" fill="#161618" stroke="#7048FF" strokeWidth="1.3" data-svg-trace />
          <text x="38" y="102" fill="#9b8cff" fontFamily="JetBrains Mono, monospace" fontSize="10">
            AUTH / RATE
          </text>
          <text x="38" y="117" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="10">
            JWT + Limiter
          </text>

          <path d="M134 105H156" stroke="#7048FF" strokeWidth="1.5" data-svg-trace />

          <rect x="156" y="82" width="110" height="46" rx="8" fill="#161618" stroke="#2a2a2e" strokeWidth="1.2" data-svg-trace />
          <text x="170" y="102" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10">
            CONTROLLERS
          </text>
          <text x="170" y="117" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="10">
            Posts / Replies
          </text>

          <path d="M266 105H288" stroke="#7048FF" strokeWidth="1.5" data-svg-trace />

          <rect x="288" y="82" width="108" height="46" rx="8" fill="#161618" stroke="#2a2a2e" strokeWidth="1.2" data-svg-trace />
          <text x="302" y="102" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10">
            SERVICES
          </text>
          <text x="302" y="117" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="10">
            AutoMapper
          </text>

          <path d="M342 128V166H211V182" stroke="#7048FF" strokeWidth="1.3" fill="none" data-svg-trace />

          <rect x="96" y="182" width="228" height="46" rx="8" fill="#121214" stroke="#7048FF" strokeWidth="1.2" data-svg-trace />
          <text x="118" y="203" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="11">
            Repositories → EF Core → SQL Server
          </text>
          <text x="132" y="218" fill="#c9beff" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
            /health · RFC 7807 ProblemDetails · Serilog
          </text>

          <text x="20" y="278" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10">
            POSTS · CATEGORIES · TAGS · NESTED COMMENTS · LIKES
          </text>
        </svg>
      )}

      {project.visualType === "todo-api-crud" && (
        <svg
          viewBox="0 0 420 300"
          className="h-full w-full p-4"
          role="img"
          aria-label="To-Do List Web API CRUD, JSON Patch, and custom validation diagram"
        >
          <text x="20" y="28" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10">
            .NET 8 REST API · REPOSITORY PATTERN
          </text>

          <rect x="28" y="64" width="364" height="36" rx="8" fill="#161618" stroke="#7048FF" strokeWidth="1.3" data-svg-trace />
          <text x="44" y="86" fill="#9b8cff" fontFamily="JetBrains Mono, monospace" fontSize="11">
            GET
          </text>
          <text x="90" y="86" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="11">
            /api/todo &amp; /api/todo/date/&#123;date&#125;
          </text>

          <rect x="28" y="114" width="364" height="36" rx="8" fill="#161618" stroke="#2a2a2e" strokeWidth="1.2" data-svg-trace />
          <text x="44" y="136" fill="#c9beff" fontFamily="JetBrains Mono, monospace" fontSize="11">
            POST / PUT
          </text>
          <text x="132" y="136" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="11">
            Custom State &amp; Date Validation
          </text>

          <rect x="28" y="164" width="364" height="36" rx="8" fill="#161618" stroke="#2a2a2e" strokeWidth="1.2" data-svg-trace />
          <text x="44" y="186" fill="#9b8cff" fontFamily="JetBrains Mono, monospace" fontSize="11">
            PATCH
          </text>
          <text x="104" y="186" fill="#f2f1ee" fontFamily="JetBrains Mono, monospace" fontSize="11">
            /api/todo/&#123;id&#125; (JSON Patch)
          </text>

          <rect x="28" y="214" width="364" height="34" rx="8" fill="#121214" stroke="#2a2a2e" strokeWidth="1" />
          <text x="44" y="235" fill="#adaca9" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
            EF Core · SQL Server · Serilog · Swagger UI
          </text>
        </svg>
      )}

      {project.visualType === "verone-showcase" && (
        <div className="relative h-full w-full overflow-hidden bg-[#0b0b0c] p-3 sm:p-4">
          {/* Desktop Browser Frame (back left, matching reference composition) */}
          <div className="flex h-[90%] w-[87%] flex-col overflow-hidden rounded-[10px] border border-white/15 bg-[#161618] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <div className="flex h-6 shrink-0 items-center justify-between border-b border-white/10 bg-[#121214] px-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
              </div>
              <span className="rounded-full border border-white/10 bg-[#0b0b0c] px-3 py-0.5 font-mono text-[9px] text-[#C8C0DF]">
                verone-mauve.vercel.app
              </span>
              <span className="w-8" aria-hidden="true" />
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden bg-white">
              <img
                src={veroneDesktop}
                alt="Veroné desktop storefront full-page preview"
                loading="lazy"
                decoding="async"
                className="verone-autoscroll-desktop block h-auto w-full will-change-transform group-hover/panel:[animation-play-state:paused]"
              />
            </div>
          </div>

          {/* Overlapping Mobile Phone Frame (bottom-right foreground) */}
          <div className="absolute bottom-2 right-2.5 z-20 flex aspect-[9/19] w-[27%] max-w-[120px] flex-col overflow-hidden rounded-[16px] border-[3px] border-[#2a2a2e] bg-[#0b0b0c] p-[3px] shadow-[0_18px_42px_rgba(0,0,0,0.75)] sm:bottom-3 sm:right-4">
            <div className="mx-auto mb-1 mt-0.5 h-1 w-7 shrink-0 rounded-full bg-[#2a2a2e]" aria-hidden="true" />
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-[11px] bg-white">
              <img
                src={veroneMobile}
                alt="Veroné mobile storefront full-page preview"
                loading="lazy"
                decoding="async"
                className="verone-autoscroll-mobile block h-auto w-full will-change-transform group-hover/panel:[animation-play-state:paused]"
              />
            </div>
          </div>
        </div>
      )}

      {project.visualType === "eurofabrics-preview" && project.thumbnailSrc && (
        <div className="flex h-full w-full flex-col bg-[#0e0e10] p-3">
          <div className="flex items-center justify-between rounded-t-[8px] border border-b-0 border-border bg-surface px-3 py-1.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-muted/40" />
              <span className="h-2 w-2 rounded-full bg-muted/40" />
              <span className="h-2 w-2 rounded-full bg-highlight/80" />
            </div>
            <span className="font-mono text-[10px] text-muted">
              wordpress · woocommerce storefront
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden rounded-b-[8px] border border-border bg-white p-1.5">
            <img
              src={project.thumbnailSrc}
              alt={project.thumbnailAlt ?? project.title}
              width={1400}
              height={1000}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain object-top transition-transform duration-500 ease-editorial group-hover/panel:scale-[1.02]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
