import { useEffect, useRef } from "react";

/**
 * Desktop-only subtle right-margin scroll-telemetry trace (>= 1081px, fine pointer).
 * Automatically disabled when prefers-reduced-motion is active.
 */
export const ScrollTelemetry = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1081px) and (pointer: fine)");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let running = false;
    let lastScrollY = window.scrollY;
    let smoothedDelta = 0;
    const samples: number[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const height = window.innerHeight;
      canvas.width = 54 * dpr;
      canvas.height = height * dpr;
      canvas.style.width = "54px";
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const currentY = window.scrollY;
      const rawDelta = currentY - lastScrollY;
      lastScrollY = currentY;

      smoothedDelta += (rawDelta - smoothedDelta) * 0.22;
      const clamped = Math.max(-22, Math.min(22, smoothedDelta * 0.85));

      samples.unshift(clamped);
      const maxPoints = Math.ceil(window.innerHeight / 2);
      if (samples.length > maxPoints) {
        samples.length = maxPoints;
      }

      const w = 54;
      const h = window.innerHeight;
      const centerX = w / 2;

      ctx.clearRect(0, 0, w, h);

      // Center hairline reference
      ctx.strokeStyle = "rgba(166, 157, 196, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX, 0);
      ctx.lineTo(centerX, h);
      ctx.stroke();

      // Electric-violet telemetry trace
      if (samples.length > 1) {
        ctx.strokeStyle = "rgba(112, 72, 255, 0.85)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        for (let i = 0; i < samples.length; i++) {
          const x = centerX + samples[i];
          const y = i * 2;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      lastScrollY = window.scrollY;
      smoothedDelta = 0;
      samples.length = 0;
      resize();
      window.addEventListener("resize", resize);
      rafId = window.requestAnimationFrame(draw);
    };

    const stopLoop = () => {
      if (!running) return;
      running = false;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const syncEligibility = () => {
      if (!motionQuery.matches && desktopQuery.matches) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    syncEligibility();
    motionQuery.addEventListener("change", syncEligibility);
    desktopQuery.addEventListener("change", syncEligibility);

    return () => {
      stopLoop();
      motionQuery.removeEventListener("change", syncEligibility);
      desktopQuery.removeEventListener("change", syncEligibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed right-2 top-0 z-30 hidden opacity-55 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] min-[1081px]:block"
    />
  );
};
