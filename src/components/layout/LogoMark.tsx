/**
 * Vector paths traced from the owner's uploaded ES logo mark.
 * Normalized to a tight 193x115 viewBox so the stroke-draw and fill
 * animations stay razor-sharp at any scale.
 */
export const LOGO_VIEWBOX = "0 0 193 115";

export const LOGO_E =
  "M102 1 L28 2 L1 114 L65 114 L81 88 L35 88 L34 84 L38 71 L63 71 L79 44 L46 44 L48 28 L86 27 Z";

export const LOGO_S =
  "M192 1 L128 1 L110 15 L96 71 L147 71 L148 75 L144 88 L102 88 L86 114 L150 114 L168 100 L182 44 L131 44 L130 40 L134 27 L176 27 Z";

interface LogoMarkProps {
  className?: string;
}

/** Branded ES monogram using theme ink for E and Electric Violet (--accent) for S. */
export const LogoMark = ({ className = "" }: LogoMarkProps) => (
  <svg
    className={className}
    viewBox={LOGO_VIEWBOX}
    fill="none"
    aria-hidden="true"
  >
    <path d={LOGO_E} fill="var(--text)" />
    <path d={LOGO_S} fill="var(--accent)" />
  </svg>
);
