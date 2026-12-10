import { Suspense, useEffect, type ComponentPropsWithoutRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import { projects } from "@/data/portfolio";
import { projectMdxRegistry } from "@/content/projects";
import { ProjectVisualPanel } from "@/components/projects/ProjectVisualPanel";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useTextReveals } from "@/hooks/useTextReveals";
import { scrollToTopImmediate } from "@/lib/lenis";
import NotFound from "@/pages/NotFound";

const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mt-10 border-b border-border pb-2 font-display text-2xl font-bold tracking-[-0.01em] text-fg first:mt-0"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mt-4 text-base leading-[1.7] text-muted" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-[1.65] text-muted" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-[1.65] text-muted" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li className="pl-1" {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-bold text-fg" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="mt-6 rounded-r-card border-l-2 border-accent bg-surface px-5 py-4 text-sm leading-relaxed text-muted"
      {...props}
    />
  ),
  hr: () => <hr className="my-8 border-border" />,
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs text-label"
      {...props}
    />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className="border-b border-border text-label transition-colors hover:border-accent"
      {...props}
    />
  ),
  figure: (props: ComponentPropsWithoutRef<"figure">) => (
    <figure className="mt-6 overflow-hidden rounded-card border border-border bg-surface p-2.5" {...props} />
  ),
  figcaption: (props: ComponentPropsWithoutRef<"figcaption">) => (
    <figcaption className="mt-2.5 px-1 font-mono text-[12px] text-muted" {...props} />
  ),
  img: (props: ComponentPropsWithoutRef<"img">) => (
    <img
      loading="lazy"
      decoding="async"
      className="block h-auto w-full rounded-[10px] object-cover"
      {...props}
    />
  ),
};

const ProjectCaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const prefersReducedMotion = useReducedMotion();
  useTextReveals(slug);

  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;
  const MdxContent = slug ? projectMdxRegistry[slug] : undefined;
  const nextProject =
    projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : undefined;

  useEffect(() => {
    scrollToTopImmediate();
  }, [slug]);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} — Case Study | Ehab Sadiq`;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.href = `https://ehab-sadiq.me/projects/${project.slug}`;
    }
  }, [project]);

  if (!project || !MdxContent) {
    return <NotFound />;
  }

  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <AmbientBackground />
      <div aria-hidden="true" className="grain-overlay" />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <motion.main
        id="main-content"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 pb-20 pt-28 md:pt-32"
      >
        <div className="container max-w-[1120px]">
          <Link
            to="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-label"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>back to projects</span>
          </Link>

          {/* Header Block */}
          <header className="mt-4 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-chip border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-label">
                {project.badge}
              </span>
              <span className="font-mono text-xs text-muted">{project.roleLabel}</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.02em] text-fg">
              {project.title}
            </h1>

            {project.award && (
              <p className="mt-2.5 inline-flex items-center gap-2 font-mono text-xs text-label">
                <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden="true" />
                <span>{project.award}</span>
              </p>
            )}

            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
              {project.summary}
            </p>
          </header>

          {/* Two-Column Case Study Layout */}
          <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-12">
            {/* Sticky Sidebar Metadata */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-card border border-border bg-surface p-5">
                <h2 className="font-mono text-xs text-label">technologies</h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-chip border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] text-fg"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-2.5 border-t border-border-soft pt-5">
                  {project.repoPrivate ? (
                    <button
                      type="button"
                      disabled
                      aria-label={`${project.title} repository is private`}
                      className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-chip border border-border bg-surface-2 px-4 py-2.5 font-mono text-xs text-muted opacity-65"
                    >
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      <span>view repository (Private)</span>
                    </button>
                  ) : (
                    project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-chip bg-accent px-4 py-2.5 font-mono text-xs font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>view repository</span>
                      </a>
                    )
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-chip border border-border bg-surface-2 px-4 py-2.5 font-mono text-xs text-fg transition-colors hover:border-accent"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>{project.liveLabel ?? "live demo"}</span>
                    </a>
                  )}
                </div>
              </div>
            </aside>

            {/* Main MDX Case Study Body */}
            <div className="min-w-0">
              <div className="mb-10 overflow-hidden rounded-card border border-border">
                <ProjectVisualPanel project={project} />
              </div>

              <article className="max-w-[65ch]">
                <Suspense
                  fallback={
                    <p className="font-mono text-xs text-muted">Loading case study...</p>
                  }
                >
                  <MdxContent components={mdxComponents} />
                </Suspense>
              </article>

              {/* Next Case Study */}
              {nextProject && (
                <div className="mt-14 border-t border-border pt-8">
                  <p className="font-mono text-xs text-label">next case study</p>
                  <Link
                    to={`/projects/${nextProject.slug}`}
                    className="group mt-2 inline-flex min-h-[44px] items-center gap-3 font-display text-2xl font-bold text-fg transition-colors hover:text-label"
                  >
                    <span>{nextProject.title}</span>
                    <ArrowRight
                      className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.main>

      <SiteFooter />
    </div>
  );
};

export default ProjectCaseStudy;
