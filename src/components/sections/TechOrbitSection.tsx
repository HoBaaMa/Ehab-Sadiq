import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers,
  Server,
} from "lucide-react";
import { TechBrandIcon } from "@/components/icons/TechBrandIcons";
import { orbitNodes, orbitPhases, type OrbitPhaseId } from "@/data/techOrbit";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

function getPhaseIcon(phaseId: OrbitPhaseId) {
  switch (phaseId) {
    case "backend":
      return Server;
    case "database":
      return Database;
    case "architecture":
      return Layers;
    case "frontend":
      return Braces;
    case "tools":
      return GitBranch;
  }
}

export const TechOrbitSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitRingRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const [progress, setProgress] = useState(0);
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const [revealedCount, setRevealedCount] = useState(
    prefersReducedMotion ? orbitNodes.length : 0,
  );

  useEffect(() => {
    const section = sectionRef.current;
    const ring = orbitRingRef.current;
    if (!section || !ring) return;

    const mm = gsap.matchMedia();

    // Reduced-motion fallback: show all icon nodes statically without pinning
    mm.add("(prefers-reduced-motion: reduce)", () => {
      setProgress(1);
      setActivePhaseIdx(orbitPhases.length - 1);
      setRevealedCount(orbitNodes.length);
      nodeRefs.current.forEach((node) => {
        if (node) {
          gsap.set(node, { opacity: 1, scale: 1, rotation: 0 });
        }
      });
    });

    const setupScrollOrbit = (pinDistance: string, maxRotation: number) => {
      const ctx = gsap.context(() => {
        nodeRefs.current.forEach((node) => {
          if (node) {
            gsap.set(node, { opacity: 0, scale: 0.65, rotation: 0 });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: pinDistance,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              setProgress(p);

              const phaseIdx = orbitPhases.findIndex(
                (ph) => p >= ph.startProgress && p <= ph.endProgress,
              );
              setActivePhaseIdx(phaseIdx >= 0 ? phaseIdx : orbitPhases.length - 1);

              const count = orbitNodes.filter((n) => p >= n.revealAt).length;
              setRevealedCount(count);
            },
          },
        });

        // Rotate the orbit continuously while counter-rotating each node so icons + labels stay upright
        tl.to(ring, { rotation: maxRotation, ease: "none", duration: 1 }, 0);

        orbitNodes.forEach((node, idx) => {
          const el = nodeRefs.current[idx];
          if (!el) return;

          tl.to(el, { rotation: -maxRotation, ease: "none", duration: 1 }, 0);
          tl.to(
            el,
            {
              opacity: 1,
              scale: 1,
              duration: 0.08,
              ease: "power2.out",
            },
            node.revealAt,
          );
        });
      }, section);

      return () => ctx.revert();
    };

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () =>
      setupScrollOrbit("+=2200", 72),
    );

    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () =>
      setupScrollOrbit("+=1350", 48),
    );

    return () => mm.revert();
  }, []);

  const activePhase = orbitPhases[activePhaseIdx] ?? orbitPhases[0];
  const ActiveIcon = getPhaseIcon(activePhase.id);
  const progressPct = Math.round(progress * 100);

  return (
    <section
      id="tech-orbit"
      ref={sectionRef}
      aria-labelledby="tech-orbit-heading"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-t border-border bg-bg/75 py-10 lg:py-16"
    >
      {/* Subtle Violet Ambient Glow Behind Orbit */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(112,72,255,0.12)_0%,transparent_68%)] lg:left-1/4 lg:h-[520px] lg:w-[520px]"
      />

      <div className="container relative z-10">
        {/* Compact Mobile / Desktop Section Header */}
        <div className="mb-5 flex flex-col gap-2 border-b border-border pb-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left lg:mb-8">
          <div>
            <p className="font-mono text-[12px] font-normal uppercase tracking-wider text-label">
              03 · skills &amp; technologies
            </p>
            <h2
              id="tech-orbit-heading"
              data-heading-focus
              className="mt-1 font-display text-[26px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
            >
              My Tech Stack.
            </h2>
            <p className="mt-1 text-[13px] font-medium text-muted sm:hidden">
              Scroll to reveal each layer of the stack.
            </p>
          </div>

          {/* Discreet Scroll Progress Readout */}
          <div className="mx-auto flex items-center gap-3 font-mono text-[12px] text-muted sm:mx-0">
            <span>
              {String(revealedCount).padStart(2, "0")} / {orbitNodes.length}
            </span>
            <span className="text-border">|</span>
            <span className="text-label">{progressPct}%</span>
            <div
              aria-hidden="true"
              className="h-1 w-20 overflow-hidden rounded-chip bg-surface-2"
            >
              <span
                className="block h-full bg-accent transition-[width] duration-75"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Two-Column Desktop / Centered Mobile Composition */}
        <div className="grid items-center gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          {/* Icon-Driven Tech Orbit (fits cleanly inside 360px/390px viewports) */}
          <div className="relative mx-auto aspect-square w-[280px] sm:w-[400px] lg:w-full lg:max-w-[520px]">
            {/* Concentric Orbit Rings & Technical Crosslines + Subtle Particles */}
            <svg
              viewBox="0 0 500 500"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <circle
                cx="250"
                cy="250"
                r="105"
                fill="none"
                stroke="var(--border)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx="250"
                cy="250"
                r="170"
                fill="none"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <circle
                cx="250"
                cy="250"
                r="222"
                fill="none"
                stroke="var(--border-soft)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              <line x1="250" y1="20" x2="250" y2="480" stroke="var(--border-soft)" strokeWidth="1" />
              <line x1="20" y1="250" x2="480" y2="250" stroke="var(--border-soft)" strokeWidth="1" />
              {/* Subtle glowing orbit particles */}
              <circle cx="250" cy="28" r="2.5" fill="var(--hl)" opacity="0.85" />
              <circle cx="420" cy="250" r="2.5" fill="var(--accent)" opacity="0.85" />
              <circle cx="145" cy="250" r="2" fill="var(--hl)" opacity="0.7" />
            </svg>

            {/* Central Developer Emblem </> */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-surface shadow-[0_0_28px_rgba(112,72,255,0.28)] sm:h-20 sm:w-20"
            >
              <Code2 className="h-6 w-6 text-label sm:h-8 sm:w-8" />
            </div>

            {/* Rotating Orbit Layer Containing All 18 Icon-First Technology Nodes */}
            <div
              ref={orbitRingRef}
              className="absolute inset-0 will-change-transform"
              role="list"
              aria-label="Approved technical skills"
            >
              {orbitNodes.map((node, idx) => {
                const rad = (node.angleDeg * Math.PI) / 180;
                // Slightly tighten outer radius on narrow screens so labels never clip at 360px
                const effectiveRadius = node.radiusPct * 0.92;
                const leftPct = 50 + effectiveRadius * Math.cos(rad);
                const topPct = 50 + effectiveRadius * Math.sin(rad);
                const isActivePhase = node.phaseId === activePhase.id;

                return (
                  <div
                    key={node.id}
                    role="listitem"
                    aria-label={`${node.name} (${node.phaseId})`}
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    style={{
                      left: `${leftPct.toFixed(2)}%`,
                      top: `${topPct.toFixed(2)}%`,
                    }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 will-change-transform"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <div
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-[11px] border bg-surface transition-all duration-200 sm:h-11 sm:w-11",
                          isActivePhase
                            ? "border-accent shadow-[0_0_16px_rgba(112,72,255,0.38)]"
                            : "border-border",
                        )}
                      >
                        <TechBrandIcon
                          id={node.id}
                          className="h-5 w-5 text-fg sm:h-6 sm:w-6"
                        />
                      </div>
                      <span
                        className={cn(
                          "max-w-[64px] truncate rounded-chip border px-1.5 py-0.5 text-center font-mono text-[9px] leading-none sm:max-w-[96px] sm:text-[10px]",
                          isActivePhase
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-border bg-surface text-muted",
                        )}
                      >
                        <span className="hidden sm:inline">{node.name}</span>
                        <span className="sm:hidden">{node.shortLabel}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dynamic Category Information Panel */}
          <div className="space-y-4">
            <div className="rounded-card border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-border-soft pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[12px] text-label">
                  <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden="true" />
                  <span>{activePhase.index} / 05</span>
                </span>
                <ActiveIcon className="h-4 w-4 text-label" aria-hidden="true" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="mt-3.5"
                >
                  <h3 className="font-display text-[20px] font-bold tracking-[-0.01em] text-fg sm:text-[22px]">
                    {activePhase.heading}
                  </h3>
                  <p className="mt-1.5 text-[14px] font-medium leading-[1.5] text-muted sm:text-[15px]">
                    {activePhase.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Category Skill Chips with Icons */}
              <ul className="mt-4 flex flex-wrap gap-2 border-t border-border-soft pt-4">
                {orbitNodes
                  .filter((n) => n.phaseId === activePhase.id)
                  .map((n) => (
                    <li
                      key={n.id}
                      className="inline-flex items-center gap-1.5 rounded-chip border border-border bg-surface-2 px-3 py-1 text-[13px] font-medium text-fg"
                    >
                      <TechBrandIcon id={n.id} className="h-3.5 w-3.5 shrink-0 text-fg" />
                      <span>{n.name}</span>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Phase Progress Pills + Discreet Scroll Hint */}
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-3">
              {orbitPhases.map((phase, idx) => {
                const isCurrent = idx === activePhaseIdx;
                const isDone = progress >= phase.endProgress;
                return (
                  <div
                    key={phase.id}
                    className={cn(
                      "rounded-control border px-2.5 py-1.5 font-mono text-[11px] transition-colors",
                      isCurrent
                        ? "border-accent bg-accent-soft text-fg"
                        : isDone
                          ? "border-border bg-surface text-muted"
                          : "border-border-soft bg-bg text-muted/60",
                    )}
                  >
                    <span className="block text-label">{phase.index}</span>
                    <span className="truncate font-sans text-[12px] font-medium">
                      {phase.title.split(" ")[0]}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="text-center font-mono text-[11px] text-muted lg:text-left">
              Scroll to explore stack
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
