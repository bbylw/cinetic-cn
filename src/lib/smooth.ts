import Lenis from "lenis";

let lenis: Lenis | null = null;

export function setupLenis(): () => void {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 0.95,
    smoothWheel: true,
  });

  let raf = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function syncHash(id: string) {
  const hash = id === "top" ? "" : `#${id}`;
  const next = `${window.location.pathname}${window.location.search}${hash}`;
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` === next)
    return;
  window.history.replaceState(window.history.state, "", next);
}

type ScrollOptions = {
  updateHash?: boolean;
  offset?: number;
};

export function scrollToTop(options: ScrollOptions = {}) {
  const { updateHash = true, offset = 0 } = options;
  if (updateHash) syncHash("top");
  if (lenis) {
    lenis.scrollTo(offset, { duration: 1.1 });
  } else {
    window.scrollTo({ top: offset, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

export function scrollToId(id: string, options: ScrollOptions = {}) {
  const { updateHash = true, offset } = options;
  if (id === "top") {
    scrollToTop({ updateHash, offset: offset ?? 0 });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;
  if (updateHash) syncHash(id);

  if (lenis) {
    lenis.scrollTo(el, {
      // Lenis already subtracts the root scroll-padding-top.
      offset: offset ?? 0,
      duration: 1.15,
    });
  } else {
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }
}

export function setScrollLocked(locked: boolean) {
  const html = document.documentElement;
  const body = document.body;

  if (locked) {
    const gap = window.innerWidth - html.clientWidth;
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    lenis?.stop();
  } else {
    body.style.paddingRight = "";
    body.style.overflow = "";
    html.style.overflow = "";
    lenis?.start();
  }
}
