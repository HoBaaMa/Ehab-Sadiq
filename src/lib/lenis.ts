import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

/**
 * Registers the active Lenis instance from App so dialogs and route resets
 * can coordinate scroll locking and immediate scroll-to-top behavior.
 */
export function registerLenis(instance: Lenis | null): void {
  activeLenis = instance;
}

/** Pauses Lenis smooth wheel/programmatic scrolling while a modal owns scroll lock. */
export function stopLenis(): void {
  activeLenis?.stop();
}

/** Resumes Lenis smooth scrolling after a modal releases scroll lock. */
export function startLenis(): void {
  activeLenis?.start();
}

/**
 * Resets scroll to the top immediately, stopping any in-flight Lenis momentum
 * so subsequent animation frames do not restore the previous scroll position.
 */
export function scrollToTopImmediate(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true, force: true });
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}
