import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectVisualPanel } from "@/components/projects/ProjectVisualPanel";

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-project-card]", {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        });

        // Developing-print clip-path wipe on project visual plates
        gsap.from("[data-project-media]", {
          clipPath: "inset(0 100% 0 0)",
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        });
      }, el);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="py-20 md:py-28"
    >
      <div className="container">
        {/* Section Header */}
        <div className="mb-6 flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p data-text-reveal className="font-mono text-[12px] font-normal text-label">
              01 · projects
            </p>
            <h2
              id="projects-heading"
              data-heading-focus
              className="mt-2 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
            >
              Featured Projects
            </h2>
          </div>
          <p data-text-reveal className="max-w-[44ch] text-[14px] font-medium leading-[1.5] text-muted">
            Backend systems, RESTful APIs, and freelance WordPress/WooCommerce delivery — each
            documented with honest role boundaries.
          </p>
        </div>

        {/* 2x2 Project Grid (16px card gap) */}
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, idx) => (
            <article
              key={project.slug}
              data-project-card
              className="card-surface group flex flex-col overflow-hidden"
            >
              <ProjectVisualPanel project={project} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-chip border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-label">
                    <span>0{idx + 1} · {project.badge}</span>
                  </span>
                  <span className="font-mono text-[12px] text-muted">
                    {project.roleLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[22px] font-bold tracking-[-0.01em] text-fg">
                  {project.title}
                </h3>

                {project.award && (
                  <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-label">
                    <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden="true" />
                    <span>{project.award}</span>
                  </p>
                )}

                <p className="mt-3 text-[14px] font-medium leading-[1.5] text-muted">
                  {project.summary}
                </p>

                {/* Tech Stack Pills (Space Grotesk 14px/500, 999px pill) */}
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-chip border border-border bg-surface-2 px-3.5 py-1.5 text-[14px] font-medium leading-[1.5] text-muted transition-colors duration-150 group-hover:border-border-soft"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {/* Card Actions */}
                <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border-soft pt-5 mt-6">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-chip bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {project.repoPrivate ? (
                    <button
                      type="button"
                      disabled
                      aria-label={`${project.title} GitHub repository is private`}
                      className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-1.5 rounded-chip border border-border bg-surface-2 px-4 py-2 text-[14px] font-medium text-muted opacity-65"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub (Private)</span>
                    </button>
                  ) : (
                    project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-chip border border-border bg-surface-2 px-4 py-2 text-[14px] font-medium text-fg transition-colors hover:border-accent"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-chip border border-border bg-surface-2 px-4 py-2 text-[14px] font-medium text-fg transition-colors hover:border-accent"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.liveLabel ?? "Live"}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
