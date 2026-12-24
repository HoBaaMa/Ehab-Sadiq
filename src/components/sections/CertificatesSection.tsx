import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import depiCertificate from "@/assets/certificates/depi-certificate.webp";
import aspnetCertificate from "@/assets/certificates/aspnet-web-api-certificate.webp";
import csharpCertificate from "@/assets/certificates/csharp-masterclass-certificate.webp";
import { startLenis, stopLenis } from "@/lib/lenis";

interface CertificateRecord {
  id: string;
  title: string;
  org: string;
  image: string;
}

const CERTIFICATES: CertificateRecord[] = [
  {
    id: "depi-dotnet",
    title: "Full Stack .NET Web Developer",
    org: "Digital Egypt Pioneers Program (DEPI) · MCIT · May 2025",
    image: depiCertificate,
  },
  {
    id: "udemy-aspnet-api",
    title: "Build ASP.NET Core Web API (.NET 8)",
    org: "Udemy · Sameer Saini · Aug. 2025",
    image: aspnetCertificate,
  },
  {
    id: "udemy-csharp",
    title: "Complete C# Masterclass",
    org: "Udemy · Denis Panjuta · Dec. 2024",
    image: csharpCertificate,
  },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const CertificatesSection = () => {
  const [active, setActive] = useState<number | null>(null);
  const [hovered, setHovered] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerIndexRef = useRef<number>(0);

  const isOpen = active !== null;

  const close = useCallback(() => {
    setActive(null);
    triggerRefs.current[lastTriggerIndexRef.current]?.focus({ preventScroll: true });
  }, []);

  const move = useCallback(
    (step: number) =>
      setActive((current) =>
        current === null ? current : (current + step + CERTIFICATES.length) % CERTIFICATES.length,
      ),
    [],
  );

  // Floating preview trails pointer and tilts subtly with sideways speed (desktop fine pointer)
  useEffect(() => {
    const host = listRef.current;
    const card = floatRef.current;
    if (!host || !card) return;

    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fineQuery.matches) return;

    const ease = motionQuery.matches ? 1 : 0.13;
    let x = 0;
    let y = 0;
    let goalX = 0;
    let goalY = 0;
    let tilt = 0;
    let raf = 0;
    let placed = false;

    const step = () => {
      const before = x;
      x += (goalX - x) * ease;
      y += (goalY - y) * ease;
      tilt += (clamp((x - before) * 0.5, -8, 8) - tilt) * 0.12;
      card.style.transform = `translate3d(${(x - card.offsetWidth / 2).toFixed(1)}px, ${(y - card.offsetHeight / 2).toFixed(1)}px, 0) rotate(${motionQuery.matches ? 0 : tilt.toFixed(2)}deg)`;
      const moving =
        Math.abs(goalX - x) > 0.3 || Math.abs(goalY - y) > 0.3 || Math.abs(tilt) > 0.05;
      raf = moving ? window.requestAnimationFrame(step) : 0;
    };

    const follow = (event: PointerEvent) => {
      goalX = event.clientX;
      goalY = event.clientY;
      if (!placed) {
        x = goalX;
        y = goalY;
        placed = true;
      }
      card.dataset.show = "";
      if (!raf) raf = window.requestAnimationFrame(step);
    };

    const leave = () => {
      delete card.dataset.show;
    };

    host.addEventListener("pointermove", follow);
    host.addEventListener("pointerleave", leave);

    return () => {
      window.cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", follow);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stopLenis();
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key === "ArrowLeft") {
        move(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        move(1);
        return;
      }
      if (event.key === "Tab") {
        const buttons = Array.from(document.querySelectorAll<HTMLElement>(".cert-viewer button"));
        if (buttons.length === 0) return;
        const idx = buttons.indexOf(document.activeElement as HTMLElement);
        event.preventDefault();
        buttons[(idx + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      startLenis();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, move]);

  const certificate = active === null ? null : CERTIFICATES[active];

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-t border-border py-20 md:py-28"
    >
      <div className="container">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p data-text-reveal className="font-mono text-[12px] font-normal text-label">
              05 · certificates
            </p>
            <h2
              id="certificates-heading"
              data-heading-focus
              className="mt-2 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.01em] text-fg md:text-[32px]"
            >
              Verified Certificates
            </h2>
          </div>
          <p data-text-reveal className="max-w-[42ch] text-[14px] font-medium leading-[1.5] text-muted">
            Hover to preview or select any certificate to inspect it in full size.
          </p>
        </div>

        <ul ref={listRef} className="cert-list">
          {CERTIFICATES.map((item, index) => (
            <li key={item.id} style={{ "--cert-i": index } as CSSProperties}>
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el;
                }}
                type="button"
                className="cert-row"
                aria-label={`View certificate: ${item.title}`}
                onClick={() => {
                  lastTriggerIndexRef.current = index;
                  setActive(index);
                }}
                onPointerEnter={() => setHovered(index)}
              >
                <span className="cert-row__num">{String(index + 1).padStart(2, "0")}</span>
                <span className="cert-row__title">{item.title}</span>
                <span className="cert-row__org">{item.org}</span>
                <span className="cert-row__arrow" aria-hidden="true">
                  <ArrowUpRight className="h-[17px] w-[17px]" />
                </span>
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="cert-row__thumb"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop floating pointer-trailing preview */}
      <div ref={floatRef} className="cert-float" aria-hidden="true">
        <div className="cert-float__inner">
          {CERTIFICATES.map((item, index) => (
            <img
              key={item.id}
              src={item.image}
              alt=""
              loading="lazy"
              decoding="async"
              data-on={hovered === index ? "" : undefined}
            />
          ))}
        </div>
      </div>

      {/* Full-screen accessible certificate lightbox (portaled to body) */}
      {certificate &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="cert-viewer"
            role="dialog"
            aria-modal="true"
            aria-label={certificate.title}
            onClick={close}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="cert-viewer__close"
              aria-label="Close certificate viewer"
              onClick={close}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="cert-viewer__nav"
              aria-label="Previous certificate"
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <figure
              key={certificate.id}
              className="cert-viewer__figure"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={certificate.image}
                alt={`${certificate.title} — ${certificate.org}`}
                draggable={false}
              />
              <figcaption>
                <strong>{certificate.title}</strong>
                <span>{certificate.org}</span>
              </figcaption>
            </figure>

            <button
              type="button"
              className="cert-viewer__nav"
              aria-label="Next certificate"
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>,
          document.body,
        )}
    </section>
  );
};
