import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle, X } from "lucide-react";
import {
  createRememberallRobot,
  type RememberallInstance,
  type RobotFinish,
  type RobotState,
} from "@/lib/rememberallRobot";

interface SectionDialogue {
  id: string;
  label: string;
  state: RobotState;
  message: string;
}

const SECTION_DIALOGUES: SectionDialogue[] = [
  {
    id: "top",
    label: "welcome",
    state: "Greeting",
    message: "Hey! Scroll down to explore Ehab's .NET & full-stack work.",
  },
  {
    id: "projects",
    label: "projects",
    state: "Thinking",
    message: "Observex, Blog API & EuroFabrics — open any card for the case study.",
  },
  {
    id: "about",
    label: "services",
    state: "Talking",
    message: "Clean Architecture APIs, SQL Server & custom WordPress storefronts.",
  },
  {
    id: "tech-orbit",
    label: "stack",
    state: "Excited",
    message: "Keep scrolling to spin through the full technology orbit.",
  },
  {
    id: "background",
    label: "track record",
    state: "Talking",
    message: "B.Sc. CS '26 (3.68 GPA), plus DEPI & ITI .NET training.",
  },
  {
    id: "feedback",
    label: "client feedback",
    state: "Excited",
    message: "5.0 / 5.0 Upwork reviews — tap any screenshot to enlarge.",
  },
  {
    id: "contact",
    label: "contact",
    state: "Goodbye",
    message: "Open to .NET & full-stack roles — let's connect!",
  },
];

function getThemeFinish(): RobotFinish {
  if (typeof document === "undefined") return "black";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light") return "white";
  if (attr === "dark") return "black";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "black" : "white";
}

export const PortfolioCompanion = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const robotRef = useRef<RememberallInstance | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState<SectionDialogue>(SECTION_DIALOGUES[0]);
  const [webglReady, setWebglReady] = useState(true);
  const [bubbleOpen, setBubbleOpen] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      if (sessionStorage.getItem("ehab-companion-muted") === "1") return false;
    } catch {
      // Ignore storage errors
    }
    return window.innerWidth >= 768;
  });

  // Initialize Three.js Rememberall renderer + eye tracking + theme finish sync
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1.4, 1.4, 1.4, -1.4, 0.1, 20);
    camera.position.z = 5.6;

    const robot = createRememberallRobot(renderer, getThemeFinish());
    robotRef.current = robot;
    scene.add(robot.root);
    scene.add(new THREE.HemisphereLight(0xf1eefa, 0x181228, 1.65));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(-3, 5, 3);
    scene.add(keyLight);

    const violetRim = new THREE.DirectionalLight(0x7048ff, 2.0);
    violetRim.position.set(3.5, -2, -2.5);
    scene.add(violetRim);

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const aspect = w / h;
      const halfH = 1.45;
      camera.top = halfH;
      camera.bottom = -halfH;
      camera.right = halfH * aspect;
      camera.left = -camera.right;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Sync robot shell finish with Light / Dark theme toggle
    const syncTheme = () => robot.setFinish(getThemeFinish());
    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const mqDark = window.matchMedia("(prefers-color-scheme: dark)");
    mqDark.addEventListener("change", syncTheme);

    // Pointer eye tracking
    const gaze = new THREE.Vector2(0, 0);
    const pointer = new THREE.Vector2(0, 0);
    let tracking = false;

    const onPointerMove = (e: PointerEvent) => {
      if (!e.isPrimary) return;
      pointer.set(e.clientX, e.clientY);
      tracking = true;
    };
    const onRelease = () => {
      tracking = false;
      gaze.set(0, 0);
    };

    if (!prefersReducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onRelease);
      window.addEventListener("blur", onRelease);
    }

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!prefersReducedMotion) {
        robot.update(dt);
        if (tracking) {
          const rect = canvas.getBoundingClientRect();
          const pixelsPerUnit = rect.height / (2 * camera.top);
          if (pixelsPerUnit > 0) {
            const dx = (pointer.x - rect.left - rect.width / 2) / pixelsPerUnit;
            const dy = (rect.top + rect.height / 2 - pointer.y) / pixelsPerUnit - robot.root.position.y;
            const dist = Math.hypot(dx, dy, 1);
            gaze.set(dx / dist, dy / dist);
          }
        }
        robot.lookAtPointer(gaze, dt);
      }
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      mo.disconnect();
      mqDark.removeEventListener("change", syncTheme);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onRelease);
      window.removeEventListener("blur", onRelease);
      scene.remove(robot.root);
      robot.dispose();
      renderer.dispose();
      robotRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Section-aware state & dialogue observer
  useEffect(() => {
    const observed = SECTION_DIALOGUES.map((entry) => ({
      entry,
      el: document.getElementById(entry.id),
    })).filter((item): item is { entry: SectionDialogue; el: HTMLElement } => item.el !== null);

    if (observed.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const match = observed.find((o) => o.el === visible.target);
        if (match) {
          setActiveSection(match.entry);
          robotRef.current?.setState(match.entry.state);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0, 0.15, 0.4] },
    );

    observed.forEach(({ el }) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggleBubble = () => {
    const next = !bubbleOpen;
    setBubbleOpen(next);
    try {
      sessionStorage.setItem("ehab-companion-muted", next ? "0" : "1");
    } catch {
      // Ignore storage errors
    }
    if (next) {
      robotRef.current?.setState("Greeting");
    }
  };

  return (
    <aside
      aria-label="Interactive portfolio guide"
      className="pointer-events-none fixed bottom-4 left-4 z-40 flex items-end gap-3 sm:bottom-6 sm:left-6"
    >
      {/* Interactive Orb Trigger */}
      <button
        type="button"
        onClick={toggleBubble}
        aria-expanded={bubbleOpen}
        aria-label={bubbleOpen ? "Minimize guide bubble" : "Open guide bubble"}
        className="pointer-events-auto group relative flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-full border border-border bg-surface shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent sm:h-[88px] sm:w-[88px]"
      >
        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="h-full w-full rounded-full"
          />
        ) : (
          <MessageCircle className="h-6 w-6 text-label" aria-hidden="true" />
        )}
        <span
          aria-hidden="true"
          className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full border border-surface bg-highlight"
        />
      </button>

      {/* Section-Aware Speech Bubble */}
      <AnimatePresence>
        {bubbleOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative max-w-[260px] rounded-card border border-border bg-surface p-3.5 shadow-[0_16px_38px_-14px_rgba(0,0,0,0.45)] sm:max-w-[290px]"
          >
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-label">
                <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden="true" />
                <span>guide · {activeSection.label}</span>
              </span>
              <button
                type="button"
                onClick={toggleBubble}
                aria-label="Close guide message"
                className="inline-flex h-7 w-7 items-center justify-center rounded-chip text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeSection.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                className="text-[13px] font-medium leading-[1.45] text-fg"
              >
                {activeSection.message}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
};
