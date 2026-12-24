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

/**
 * Custom geometric inline SVG wordmarks built with the exact 13.55° slant,
 * stem/bar weights, and 45° chamfer rules of LOGO_E and LOGO_S.
 * Uses even-odd fill rules so outlined & filled hover states stay razor-sharp
 * with zero extra webfont downloads.
 */
export const EHAB_VIEWBOX = "0 0 382 116";
export const WORDMARK_EHAB =
  "M102 1 L28 2 L1 114 L65 114 L81 88 L35 88 L34 84 L38 71 L63 71 L79 44 L46 44 L48 28 L86 27 Z M109.2 1 L137.2 1 L110 114 L82 114 Z M159.2 1 L187.2 1 L160 114 L132 114 Z M125.9 44 L149.9 44 L143.6 70 L119.6 70 Z M215.2 1 L273.2 1 L283.9 15 L260 114 L232 114 L242.1 72 L212.1 72 L202 114 L174 114 L197.9 15 Z M223 27 L253 27 L248.2 47 L218.2 47 Z M301.2 1 L368.2 1 L378.1 14 L370.2 47 L358.7 57 L365.3 67 L357.1 101 L341 114 L274 114 Z M323 27 L349 27 L344.4 46 L318.4 46 Z M313.1 68 L339.1 68 L334.3 88 L308.3 88 Z";

export const SADIQ_VIEWBOX = "0 0 442 128";
export const WORDMARK_SADIQ =
  "M106 1 L42 1 L24 15 L10 71 L61 71 L62 75 L58 88 L16 88 L0 114 L64 114 L82 100 L96 44 L45 44 L44 40 L48 27 L90 27 Z M131.2 1 L189.2 1 L199.9 15 L176 114 L148 114 L158.1 72 L128.1 72 L118 114 L90 114 L113.9 15 Z M139 27 L169 27 L164.2 47 L134.2 47 Z M217.2 1 L283.2 1 L295.4 17 L275.9 98 L256 114 L190 114 Z M239 27 L265 27 L250.3 88 L224.3 88 Z M313.2 1 L341.2 1 L314 114 L286 114 Z M372.2 1 L426.2 1 L438.4 17 L418.9 98 L399 114 L345 114 L332.9 98 L352.4 17 Z M378 27 L408 27 L393.3 88 L363.3 88 Z M389.7 78 L413.7 78 L416.1 126 L392.1 126 Z";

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
