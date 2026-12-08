import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center text-fg">
      <p className="font-mono text-xs text-label">404 · route not found</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        The page or project case study you requested does not exist.
      </p>
      <Link
        to="/"
        className="accent-glow mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-chip bg-accent px-6 py-2.5 font-mono text-xs font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>return home</span>
      </Link>
    </div>
  );
};

export default NotFound;
