import { useEffect, useRef, useState, type ReactNode } from "react";
import { services } from "@/data/portfolio";

const SERVICE_KEYWORDS: Record<string, string> = {
  "aspnet-backend": "C# · ASP.NET Core · EF Core · Clean Architecture",
  "rest-api": "REST · JWT · Swagger · SignalR · Serilog",
  "wordpress-dev": "Custom Themes · Elementor · Content Architecture",
  "woocommerce-dev": "WooCommerce · Catalog Setup · Store Templates",
  "customization-responsive": "HTML · CSS · JavaScript · Bootstrap · Mobile-First",
};

/** One small looping CSS/SVG illustration per service; plays while its row is active. */
const SERVICE_DEMOS: Record<string, ReactNode> = {
  "aspnet-backend": (
    <div className="svc-demo svc-demo--stack" aria-hidden="true">
      <span>CORE</span>
      <span>APP</span>
      <span>API</span>
      <i className="svc-demo__pulse" />
    </div>
  ),
  "rest-api": (
    <div className="svc-demo svc-demo--flow" aria-hidden="true">
      <svg viewBox="0 0 180 76" className="h-full w-full">
        <path className="svc-demo__rail" d="M20 38 H160" />
        <path className="svc-demo__signal" pathLength={1} d="M20 38 H160" />
        <circle cx="24" cy="38" r="10" className="svc-demo__node" />
        <rect x="74" y="24" width="32" height="28" rx="6" className="svc-demo__node" />
        <circle cx="156" cy="38" r="10" className="svc-demo__node" />
      </svg>
    </div>
  ),
  "wordpress-dev": (
    <div className="svc-demo svc-demo--grid" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </div>
  ),
  "woocommerce-dev": (
    <div className="svc-demo svc-demo--cards" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  ),
  "customization-responsive": (
    <div className="svc-demo svc-demo--resp" aria-hidden="true">
      <div className="svc-demo__frame">
        <i />
        <i />
      </div>
    </div>
  ),
};

export const ServicesSection = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const [scrolled, setScrolled] = useState(0);
  const [pointed, setPointed] = useState<number | null>(null);
  const active = pointed ?? scrolled;

  // Without pointer hover (and on mobile), the row crossing the middle of the viewport becomes active.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const rows = Array.from(list.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = rows.indexOf(entry.target);
            if (idx >= 0) setScrolled(idx);
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-border py-20 md:py-28"
    >
      <div className="container">
        <header className="mb-12 flex flex-col items-start gap-3">
          <p className="font-mono text-[12px] font-normal uppercase tracking-wider text-label">
            02 · services
          </p>
          <h2
            id="services-heading"
            className="font-display text-[clamp(2rem,4.2vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.02em] text-fg"
          >
            Services &amp; <span className="text-label">Solutions</span>
          </h2>
          <p className="max-w-[52ch] text-[15px] font-medium leading-[1.6] text-muted">
            From layered ASP.NET Core APIs and SQL schemas to custom WordPress &amp; WooCommerce
            storefronts delivered end-to-end.
          </p>
        </header>

        <ol
          ref={listRef}
          className="svc-index"
          onPointerLeave={() => setPointed(null)}
        >
          {services.map((service, index) => (
            <li
              key={service.id}
              data-active={active === index ? "" : undefined}
              className="svc-row"
              onPointerEnter={() => setPointed(index)}
            >
              <span className="svc-row__num">{service.index}</span>
              <h3 className="svc-row__title">{service.title}</h3>
              <div className="svc-row__body">
                <p>{service.description}</p>
                <p className="svc-row__tags">
                  {SERVICE_KEYWORDS[service.id] ?? ""}
                </p>
              </div>
              <div className="svc-row__demo">
                {SERVICE_DEMOS[service.id]}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
