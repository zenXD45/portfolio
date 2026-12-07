import { gsap } from "./gsap.js";

export function initSectionReveals() {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const elements = gsap.utils.toArray("[data-section-reveal]");
  if (!elements.length) return () => {};

  document.documentElement.classList.add("section-reveal-ready");
  const tweens = [];

  elements.forEach((element) => {
    element.classList.remove("is-revealed");
    element.style.setProperty("--section-reveal", "-30%");

    const tween = gsap.to(element, {
      "--section-reveal": "135%",
      duration: 1.15,
      ease: "expo.out",
      scrollTrigger: {
        trigger: element,
        start: "top 90%",
        once: true,
      },
      onComplete: () => {
        element.classList.add("is-revealed");
      },
    });
    tweens.push(tween);
  });

  return () => {
    tweens.forEach((tween) => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
    elements.forEach((element) => {
      element.classList.remove("is-revealed");
      element.style.removeProperty("--section-reveal");
    });
    document.documentElement.classList.remove("section-reveal-ready");
  };
}
