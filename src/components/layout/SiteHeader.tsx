import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { startLenis, stopLenis } from "@/lib/lenis";
import { setBackgroundInert, trapTabFocus } from "@/lib/modalFocus";
import { LogoMark } from "@/components/layout/LogoMark";

const navItems = [
  { num: "01", id: "projects", label: "projects" },
  { num: "02", id: "services", label: "services" },
  { num: "03", id: "about", label: "about" },
  { num: "04", id: "background", label: "experience" },
  { num: "05", id: "feedback", label: "feedback" },
  { num: "06", id: "certificates", label: "certificates" },
  { num: "07", id: "contact", label: "contact" },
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
  const barRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const themeButtonRef = useRef<HTMLButtonElement>(null);

  // Measure centered links & sides so the floating pill squeezes snugly on scroll (matching reference nav.tsx)
  useEffect(() => {
    const node = barRef.current;
    if (!node) return;
    const width = (selector: string) => node.querySelector<HTMLElement>(selector)?.offsetWidth ?? 0;
    const fit = () => {
      if (window.innerWidth < 768) {
        node.style.setProperty("--squeeze", "0px");
        return;
      }
      const links = width(".pill-nav__links");
      const side = Math.max(width(".pill-nav__brand") + 12, width(".pill-nav__actions") + 8) + 28;
      const squeeze = links ? Math.max(0, (node.offsetWidth - links - side * 2) / 2) : 0;
      node.style.setProperty("--squeeze", `${squeeze}px`);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(node);
    node
      .querySelectorAll(".pill-nav__links, .pill-nav__actions, .pill-nav__brand")
      .forEach((child) => observer.observe(child));
    fit();
    return () => observer.disconnect();
  }, []);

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
      metaTheme.setAttribute("content", next === "dark" ? "#0b0b0c" : "#f2f1ee");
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
      <header
        ref={barRef}
        data-compact={isScrolled || mobileOpen ? "" : undefined}
        className="pill-nav"
      >
        {/* Floating morphing pill plate + all-side dual-color glowing progress border */}
        <i
          className="pill-nav__plate"
          aria-hidden="true"
          style={{ "--p": `${scrollProgress}%` } as React.CSSProperties}
        >
          <span className="pill-nav__glow-top" />
          <span className="pill-nav__glow-bottom" />
          <span className="pill-nav__progress-top" />
          <span className="pill-nav__progress-bottom" />
        </i>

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
          className="pill-nav__brand logo min-h-[44px] font-display text-[17px] font-bold tracking-[-0.02em] text-fg transition-colors hover:text-label"
        >
          <LogoMark className="header-logo-mark h-[20px] w-auto shrink-0" />
          <span className="whitespace-nowrap">{profile.shortName}</span>
        </a>

        {/* Centered Desktop Navigation */}
        <nav aria-label="Primary navigation" className="pill-nav__links hidden md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="pill-nav__link font-display text-[14px] font-medium text-muted hover:text-fg"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="pill-nav__actions hidden items-center gap-1.5 md:flex">
          <button
            ref={themeButtonRef}
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="pill-nav__icon"
          >
            {theme === "dark" ? (
              <Sun className="h-[17px] w-[17px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[17px] w-[17px]" aria-hidden="true" />
            )}
          </button>

          <a
            href={profile.resumeUrl}
            download
            className="pill-nav__cta"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="pill-nav__actions flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="pill-nav__icon"
          >
            {theme === "dark" ? (
              <Sun className="h-[17px] w-[17px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[17px] w-[17px]" aria-hidden="true" />
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="pill-nav__icon"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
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
