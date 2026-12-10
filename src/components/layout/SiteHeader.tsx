import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { startLenis, stopLenis } from "@/lib/lenis";
import { setBackgroundInert, trapTabFocus } from "@/lib/modalFocus";
import { cn } from "@/lib/utils";

const navItems = [
  { num: "01", id: "projects", label: "work" },
  { num: "02", id: "about", label: "services" },
  { num: "03", id: "background", label: "track record" },
  { num: "04", id: "feedback", label: "feedback" },
  { num: "05", id: "contact", label: "contact" },
];

type ThemeMode = "light" | "dark";

function getInitialTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export const SiteHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const themeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled(y > 32);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const mdQuery = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileOpen(false);
      }
    };
    if (mdQuery.matches) {
      setMobileOpen(false);
    }
    mdQuery.addEventListener("change", onBreakpoint);
    return () => mdQuery.removeEventListener("change", onBreakpoint);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    stopLenis();
    const restoreInert = setBackgroundInert(["header", "main", "footer"]);
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      trapTabFocus(e, drawerRef.current);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      startLenis();
      restoreInert();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const applyTheme = (next: ThemeMode, withFallbackFade: boolean) => {
    const root = document.documentElement;
    if (withFallbackFade) {
      root.classList.add("theming");
      window.setTimeout(() => root.classList.remove("theming"), 450);
    }
    root.setAttribute("data-theme", next);
    setTheme(next);
    try {
      localStorage.setItem("ehab-theme", next);
    } catch {
      // Ignore storage errors in restricted environments
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", next === "dark" ? "#0F0B1C" : "#EFEBF7");
    }
  };

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (doc.startViewTransition && !prefersReducedMotion && themeButtonRef.current) {
      const rect = themeButtonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const radius = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy),
      );
      const transition = doc.startViewTransition(() => applyTheme(next, false));
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${cx}px ${cy}px)`,
              `circle(${radius}px at ${cx}px ${cy}px)`,
            ],
          },
          {
            duration: 600,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      });
    } else {
      applyTheme(next, true);
    }
  };

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <>
      {/* Top 3px Scroll Progress Bar */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
        <span
          className="block h-full bg-accent transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[72px] transition-colors duration-200 ease-editorial",
          isScrolled
            ? "border-b border-border bg-[var(--nav-bg)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container flex h-full items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="/"
            aria-label="Ehab S. home"
            onClick={(e) => {
              e.preventDefault();
              if (location.pathname !== "/") {
                navigate("/");
              } else {
                window.scrollTo({
                  top: 0,
                  behavior: prefersReducedMotion ? "auto" : "smooth",
                });
              }
            }}
            className="logo min-h-[44px] font-display text-lg tracking-tight text-fg transition-colors hover:text-label"
          >
            <svg width="50" height="24" viewBox="0 0 66 32" fill="none" aria-hidden="true">
              <g fill="var(--logo-main)">
                {/* E */}
                <rect x="3.5" y="1.5" width="5" height="5" rx="1" />
                <rect x="9.5" y="1.5" width="5" height="5" rx="1" />
                <rect x="15.5" y="1.5" width="5" height="5" rx="1" />
                <rect x="3.5" y="7.5" width="5" height="5" rx="1" />
                <rect x="3.5" y="13.5" width="5" height="5" rx="1" />
                <rect x="9.5" y="13.5" width="5" height="5" rx="1" />
                <rect x="3.5" y="19.5" width="5" height="5" rx="1" />
                <rect x="3.5" y="25.5" width="5" height="5" rx="1" />
                <rect x="9.5" y="25.5" width="5" height="5" rx="1" />
                <rect x="15.5" y="25.5" width="5" height="5" rx="1" />
                {/* S */}
                <rect x="33.5" y="1.5" width="5" height="5" rx="1" />
                <rect x="39.5" y="1.5" width="5" height="5" rx="1" />
                <rect x="45.5" y="1.5" width="5" height="5" rx="1" />
                <rect x="27.5" y="7.5" width="5" height="5" rx="1" />
                <rect x="33.5" y="13.5" width="5" height="5" rx="1" />
                <rect x="39.5" y="13.5" width="5" height="5" rx="1" />
                <rect x="45.5" y="19.5" width="5" height="5" rx="1" />
                <rect x="27.5" y="25.5" width="5" height="5" rx="1" />
                <rect x="33.5" y="25.5" width="5" height="5" rx="1" />
                <rect x="39.5" y="25.5" width="5" height="5" rx="1" />
              </g>
              {/* cursor */}
              <rect
                className="logo-cursor"
                x="57.5"
                y="25.5"
                width="5"
                height="5"
                rx="1"
                fill="var(--logo-accent)"
              />
            </svg>
            <span>{profile.shortName}</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="group flex min-h-[44px] items-center gap-1.5 font-mono text-[13px] text-muted transition-colors duration-150 hover:text-fg"
              >
                <span className="text-[11px] text-label">{item.num} ·</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <span className="hidden min-h-[44px] items-center gap-2 rounded-chip border border-border bg-surface px-3.5 font-mono text-[13px] font-normal text-muted lg:inline-flex">
              <span
                className="h-2 w-2 rounded-full bg-highlight"
                aria-hidden="true"
              />
              open to work
            </span>

            <button
              ref={themeButtonRef}
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-chip border border-border bg-surface text-fg transition-all duration-200 hover:border-accent hover:text-accent"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={profile.resumeUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-chip border border-border bg-surface px-4 font-mono text-[13px] font-medium text-fg transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-ink"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>cv</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-chip border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-chip border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[100] flex flex-col bg-bg p-6 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-display text-lg font-bold text-fg">{profile.fullName}</span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-chip border border-border bg-surface text-fg hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="mt-8 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex min-h-[56px] items-baseline gap-3 border-b border-border-soft py-4 text-left font-display text-2xl font-bold text-fg transition-colors hover:text-label"
                >
                  <span className="font-mono text-xs font-normal text-label">{item.num} ·</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3 border-t border-border pt-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden="true" />
                <span>{profile.availabilityLabel}</span>
              </div>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-chip bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>download cv</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
