import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap.js";

let instance = null;

export function initSmoothScroll() {
  if (typeof window === "undefined" || instance) return () => {};

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduced) return () => {};

  instance = new Lenis({
    autoRaf: false,
    lerp: 0.085,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.35,
    smoothWheel: true,
    syncTouch: false,
    anchors: false,
  });

  const onScroll = () => ScrollTrigger.update();
  instance.on("scroll", onScroll);

  const tick = (time) => {
    instance?.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  if (document.fonts) {
    document.fonts.ready.then(refresh).catch(() => {});
  }
  const refreshTimer = window.setTimeout(refresh, 700);

  return () => {
    window.clearTimeout(refreshTimer);
    window.removeEventListener("load", refresh);
    instance?.off("scroll", onScroll);
    gsap.ticker.remove(tick);
    instance?.destroy();
    instance = null;
  };
}

export function getLenis() {
  return instance;
}

export function stopScroll() {
  instance?.stop();
}

export function startScroll() {
  instance?.start();
}

export function jumpToY(top, { immediate = true } = {}) {
  if (instance) {
    instance.scrollTo(top, { immediate, force: true, lock: immediate });
    return;
  }
  if (immediate) {
    window.scrollTo(0, top);
  } else {
    window.scrollTo({ top, behavior: "smooth" });
  }
}
