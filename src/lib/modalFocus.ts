const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

/**
 * Traps Tab / Shift+Tab keyboard focus within `container` when called from a keydown handler.
 */
export function trapTabFocus(e: KeyboardEvent, container: HTMLElement | null): void {
  if (e.key !== "Tab" || !container) return;

  const focusables = Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);

  if (focusables.length === 0) {
    e.preventDefault();
    return;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (e.shiftKey) {
    if (!active || active === first || !container.contains(active)) {
      e.preventDefault();
      last.focus();
    }
  } else if (!active || active === last || !container.contains(active)) {
    e.preventDefault();
    first.focus();
  }
}

/**
 * Marks background landmark elements inert while a modal dialog is open and
 * returns a cleanup function that restores their prior `inert` state.
 */
export function setBackgroundInert(selectors: string[]): () => void {
  const entries = selectors
    .flatMap((selector) => Array.from(document.querySelectorAll<HTMLElement>(selector)))
    .map((el) => ({ el, prevInert: el.inert }));

  entries.forEach(({ el }) => {
    el.inert = true;
  });

  return () => {
    entries.forEach(({ el, prevInert }) => {
      el.inert = prevInert;
    });
  };
}
