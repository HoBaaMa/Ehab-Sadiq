import type { SVGProps } from "react";

interface TechIconProps extends SVGProps<SVGSVGElement> {
  id: string;
}

export const TechBrandIcon = ({ id, className = "h-6 w-6", ...props }: TechIconProps) => {
  switch (id) {
    case "csharp":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
          <path
            d="M16 2.5 28 9.4v13.2L16 29.5 4 22.6V9.4L16 2.5Z"
            fill="#68217A"
            stroke="#A78BFF"
            strokeWidth="1.2"
          />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11.5"
            fontWeight="700"
          >
            C#
          </text>
        </svg>
      );

    case "aspnet":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#512BD4" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="9.5"
            fontWeight="700"
          >
            .NET
          </text>
        </svg>
      );

    case "rest-apis":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M11 7C8.5 7 8 8.5 8 10.5v3c0 1.4-1 2.5-2.5 2.5 1.5 0 2.5 1.1 2.5 2.5v3c0 2 .5 3.5 3 3.5M21 7c2.5 0 3 1.5 3 3.5v3c0 1.4 1 2.5 2.5 2.5-1.5 0-2.5 1.1-2.5 2.5v3c0 2-.5 3.5-3 3.5"
            stroke="#A78BFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.2" fill="#FFD84D" />
        </svg>
      );

    case "ef-core":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <ellipse cx="16" cy="8.5" rx="9.5" ry="3.5" stroke="#A78BFF" strokeWidth="1.8" />
          <path
            d="M6.5 8.5v7c0 1.9 4.25 3.5 9.5 3.5s9.5-1.6 9.5-3.5v-7M6.5 15.5v7c0 1.9 4.25 3.5 9.5 3.5s9.5-1.6 9.5-3.5v-7"
            stroke="#7048FF"
            strokeWidth="1.8"
          />
          <circle cx="23.5" cy="22.5" r="4" fill="#FFD84D" />
        </svg>
      );

    case "sql-server":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <ellipse cx="16" cy="8" rx="9" ry="3.5" fill="#7048FF" fillOpacity="0.25" stroke="#A78BFF" strokeWidth="1.8" />
          <path
            d="M7 8v15.5C7 25.4 11 27 16 27s9-1.6 9-3.5V8"
            stroke="#A78BFF"
            strokeWidth="1.8"
          />
          <path d="M7 15.5c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" stroke="#A78BFF" strokeWidth="1.8" />
        </svg>
      );

    case "clean-arch":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="16" cy="16" r="12" stroke="#7048FF" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="8" stroke="#A78BFF" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="3.5" fill="#FFD84D" />
        </svg>
      );

    case "onion-arch":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="16" cy="17.5" r="10.5" stroke="#7048FF" strokeWidth="1.6" />
          <circle cx="16" cy="18.5" r="7" stroke="#A78BFF" strokeWidth="1.6" />
          <circle cx="16" cy="19.5" r="3.2" fill="#FFD84D" />
          <path d="M16 4v3" stroke="#A78BFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "html":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
          <path d="M5 4h22l-2 21-9 3-9-3L5 4Z" fill="#E34F26" />
          <path d="M16 6.5v19.4l7.2-2.4L24.8 6.5H16Z" fill="#EF652A" />
          <path
            d="M10.5 11h11l-.3 2.8h-7.8l.3 2.7h7.2l-.7 6.5-4.2 1.3-4.2-1.3-.3-3.2h2.8l.1 1.6 1.6.5 1.6-.5.2-2.4H11.2L10.5 11Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "css":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
          <path d="M5 4h22l-2 21-9 3-9-3L5 4Z" fill="#1572B6" />
          <path d="M16 6.5v19.4l7.2-2.4L24.8 6.5H16Z" fill="#33A9DC" />
          <path
            d="M10.5 11h11l-.3 2.8h-4.7l4.4 1.6-.6 6.7-4.3 1.3-4.3-1.3-.3-3.2h2.8l.2 1.6 1.5.5 1.6-.5.2-2.4h-6.4l-.2-2.5 5.4-1.8h-5.6L10.5 11Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#F7DF1E" />
          <text
            x="24.5"
            y="25"
            textAnchor="end"
            fill="#17102B"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="13.5"
            fontWeight="700"
          >
            JS
          </text>
        </svg>
      );

    case "bootstrap":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
          <rect x="3" y="4" width="26" height="24" rx="6" fill="#7952B3" />
          <text
            x="16"
            y="21.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="15"
            fontWeight="700"
          >
            B
          </text>
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
          <rect
            x="16"
            y="3"
            width="18.4"
            height="18.4"
            rx="3.2"
            transform="rotate(45 16 3)"
            fill="#F05032"
          />
          <circle cx="16" cy="12" r="2.1" fill="#FFFFFF" />
          <circle cx="16" cy="21" r="2.1" fill="#FFFFFF" />
          <circle cx="21" cy="16.5" r="2.1" fill="#FFFFFF" />
          <path d="M16 12v9M16 12l5 4.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      );

    case "visual-studio":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M22.5 4.5 27.5 7v18l-5 2.5L9.5 14l-4 3-2.5-1.2v-5.6L5.5 9l4 3 13-7.5Z" fill="#7048FF" />
          <path d="M22.5 4.5v23l5-2.5V7l-5-2.5Z" fill="#A78BFF" />
        </svg>
      );

    case "signalr":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="16" cy="16" r="3" fill="#FFD84D" />
          <path
            d="M11 11a7 7 0 0 0 0 10M21 11a7 7 0 0 1 0 10M7.5 7.5a12 12 0 0 0 0 17M24.5 7.5a12 12 0 0 1 0 17"
            stroke="#A78BFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "jwt":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M16 4v8M16 20v8M5.6 10l6.9 4M19.5 18l6.9 4M26.4 10l-6.9 4M12.5 18l-6.9 4"
            stroke="#FFD84D"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="2.6" fill="#7048FF" />
        </svg>
      );

    case "automapper":
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
          <rect x="4" y="9" width="8" height="14" rx="2.5" stroke="#A78BFF" strokeWidth="1.8" />
          <rect x="20" y="9" width="8" height="14" rx="2.5" stroke="#FFD84D" strokeWidth="1.8" />
          <path
            d="M13 13.5h5.5m0 0-2-2m2 2-2 2M19 18.5h-5.5m0 0 2-2m-2 2 2 2"
            stroke="#7048FF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
