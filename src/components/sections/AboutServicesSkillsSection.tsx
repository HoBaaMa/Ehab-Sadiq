import { useEffect, useRef, useState } from "react";
import { TechBrandIcon } from "@/components/icons/TechBrandIcons";
import { profile, skillGroups } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const manifestoWords =
  "Designing maintainable backends, REST APIs, and full-stack web experiences from SQL schema to interface.".split(
    " ",
  );

type ToolkitTabId = "backend-data" | "frontend" | "architecture" | "tools";

interface ToolkitItemMeta {
  iconId: string;
  tag: string;
}

const skillMeta: Record<string, ToolkitItemMeta> = {
  "C#": { iconId: "csharp", tag: "BACKEND" },
  "ASP.NET Core": { iconId: "aspnet", tag: "FRAMEWORK" },
  "REST APIs": { iconId: "rest-apis", tag: "API" },
  "Entity Framework Core": { iconId: "ef-core", tag: "ORM" },
  "SQL Server": { iconId: "sql-server", tag: "DATABASE" },
  HTML: { iconId: "html", tag: "MARKUP" },
  CSS: { iconId: "css", tag: "STYLING" },
  JavaScript: { iconId: "javascript", tag: "SCRIPTING" },
  Bootstrap: { iconId: "bootstrap", tag: "UI" },
  React: { iconId: "react", tag: "UI" },
  "Clean Architecture": { iconId: "clean-arch", tag: "PATTERN" },
  "Onion Architecture": { iconId: "onion-arch", tag: "PATTERN" },
  Git: { iconId: "git", tag: "VCS" },
  GitHub: { iconId: "github", tag: "PLATFORM" },
  "Visual Studio": { iconId: "visual-studio", tag: "IDE" },
};

const toolkitTabs: { id: ToolkitTabId; label: string; groupIds: string[] }[] = [
  { id: "backend-data", label: "Backend & Data", groupIds: ["backend", "database"] },
  { id: "frontend", label: "Frontend", groupIds: ["frontend"] },
  { id: "architecture", label: "Architecture", groupIds: ["architecture"] },
  { id: "tools", label: "Tools", groupIds: ["tools"] },
];

const totalSkillsCount = skillGroups.reduce((sum, group) => sum + group.items.length, 0);

const getTabItems = (tabId: ToolkitTabId) => {
  const tab = toolkitTabs.find((entry) => entry.id === tabId);
  if (!tab) return [];
  return tab.groupIds.flatMap((groupId) => {
    const group = skillGroups.find((entry) => entry.id === groupId);
    if (!group) return [];
    return group.items.map((name) => ({
      name,
      iconId: skillMeta[name]?.iconId ?? "rest-apis",
      tag: skillMeta[name]?.tag ?? group.category.toUpperCase(),
    }));
  });
};

export const AboutServicesSkillsSection = () => {
  const leadRef = useRef<HTMLParagraphElement>(null);
  const [litCount, setLitCount] = useState<number>(manifestoWords.length);
  const [activeTab, setActiveTab] = useState<ToolkitTabId>("backend-data");

  const activeItems = getTabItems(activeTab);

  const moveTab = (step: number) => {
    const idx = toolkitTabs.findIndex((t) => t.id === activeTab);
    const next = toolkitTabs[(idx + step + toolkitTabs.length) % toolkitTabs.length];
    if (!next) return;
    setActiveTab(next.id);
    document.getElementById(`toolkit-tab-${next.id}`)?.focus();
  };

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
      className="border-t border-border py-20 md:py-28"
    >
      <div className="container">
        <div className="mb-8 border-b border-border pb-6">
          <p data-text-reveal className="font-mono text-[12px] font-normal text-label">
            03 · about
          </p>
          <h2
            id="about-heading"
            data-heading-focus
            className="mt-2 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
          >
            Engineering Focus
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Scroll-Scrubbed Manifesto Lead */}
          <p
            ref={leadRef}
            className="max-w-[34ch] font-display text-[24px] font-bold leading-[1.22] tracking-[-0.015em] md:text-[30px]"
          >
            {manifestoWords.map((word, idx) => {
              const isLit = idx < litCount;
              const isAccentWord = word.startsWith("REST") || word.startsWith("SQL");
              return (
                <span
                  key={`${word}-${idx}`}
                  className={cn(
                    "inline-block transition-colors duration-300 ease-editorial",
                    isLit ? (isAccentWord ? "text-label" : "text-fg") : "text-muted/35",
                  )}
                >
                  {word}
                  {idx < manifestoWords.length - 1 ? "\u00A0" : ""}
                </span>
              );
            })}
          </p>

          {/* About Bio Paragraphs */}
          <div className="space-y-4 text-[16px] font-medium leading-[1.6] text-muted">
            {profile.aboutSummary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Interactive Toolkit Card */}
        <div className="mt-12 border-t border-border pt-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
            <div>
              <h3 className="font-mono text-[12px] font-normal text-label">technical skills</h3>
              <p className="mt-3 max-w-[36ch] font-display text-[22px] font-bold leading-[1.2] tracking-[-0.015em] text-fg md:text-[26px]">
                Core stack across backend, data, architecture &amp; web.
              </p>
              <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.6] text-muted">
                Browse each domain to inspect the languages, frameworks, patterns, and daily tools
                behind my projects.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 sm:max-w-[340px]">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Technologies
                  </dt>
                  <dd className="mt-1 font-display text-[20px] font-bold text-fg">
                    {totalSkillsCount}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Domains
                  </dt>
                  <dd className="mt-1 font-display text-[20px] font-bold text-fg">
                    {toolkitTabs.length}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Toolkit Panel */}
            <figure className="toolkit-panel w-full max-w-[440px] lg:ml-auto">
              <div className="rounded-[24px] border border-border bg-surface p-2.5 shadow-sm">
                <header className="flex min-h-[48px] items-center justify-between px-2.5">
                  <b className="font-display text-[15px] font-semibold tracking-[-0.01em] text-fg">
                    Toolkit
                  </b>
                  <small className="font-mono text-[12px] text-muted">{totalSkillsCount}</small>
                </header>

                <div
                  className="grid grid-cols-2 gap-1.5 pb-1.5"
                  role="tablist"
                  aria-label="Technical skills categories"
                >
                  {toolkitTabs.map((tab) => {
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        id={`toolkit-tab-${tab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls="toolkit-tabpanel"
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => setActiveTab(tab.id)}
                        onKeyDown={(event) => {
                          if (event.key === "ArrowRight") {
                            event.preventDefault();
                            moveTab(1);
                          }
                          if (event.key === "ArrowLeft") {
                            event.preventDefault();
                            moveTab(-1);
                          }
                        }}
                        className={cn(
                          "min-h-[44px] rounded-[14px] px-3 py-2 text-center text-[12.5px] font-medium leading-[1.3] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                          isSelected
                            ? "bg-accent text-accent-ink"
                            : "bg-surface-2 text-muted hover:text-fg",
                        )}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <ul
                  id="toolkit-tabpanel"
                  key={activeTab}
                  role="tabpanel"
                  aria-labelledby={`toolkit-tab-${activeTab}`}
                  className="toolkit-list min-h-[278px] rounded-[17px] border border-border-soft bg-surface-2 px-3.5 py-1"
                >
                  {activeItems.map((item, idx) => (
                    <li
                      key={item.name}
                      style={{ "--toolkit-i": idx } as React.CSSProperties}
                      className="toolkit-row flex min-h-[54px] items-center gap-3 border-b border-border last:border-b-0"
                    >
                      <TechBrandIcon
                        id={item.iconId}
                        className="h-5 w-5 shrink-0 text-fg"
                      />
                      <b className="flex-1 text-[13.5px] font-medium leading-[1.35] text-fg">
                        {item.name}
                      </b>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-muted">
                        {item.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
