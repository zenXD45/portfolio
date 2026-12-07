import { gsap } from "./gsap.js";
import { jumpToY, startScroll, stopScroll } from "./smoothScroll.js";

let busy = false;

function targetTop(target) {
  const pin = target.closest(".pin-spacer");
  const anchor = pin || target;
  return anchor.getBoundingClientRect().top + window.scrollY;
}

export function runGlaze(hash) {
  const target = document.querySelector(hash);
  if (!target) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const top = targetTop(target);
    jumpToY(top);
    window.history.replaceState(null, "", hash);
    return;
  }

  if (busy) return;
  const sheet = document.getElementById("glaze-sheet");
  if (!sheet) {
    const top = targetTop(target);
    jumpToY(top);
    window.history.replaceState(null, "", hash);
    return;
  }

  busy = true;
  stopScroll();
  sheet.style.translate = "none";
  const top = targetTop(target);

  gsap
    .timeline({
      onComplete: () => {
        busy = false;
        startScroll();
      },
    })
    .fromTo(
      sheet,
      { x: 0, xPercent: 105 },
      { x: 0, xPercent: 0, duration: 0.45, ease: "power3.inOut" },
    )
    .add(() => {
      jumpToY(top);
      window.history.replaceState(null, "", hash);
    })
    .to(
      sheet,
      { x: 0, xPercent: -105, duration: 0.55, ease: "power3.inOut" },
      "+=0.05",
    );
}

export function handleNavLink(e, hash) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }
  e.preventDefault();
  runGlaze(hash);
}
