import { useLayoutEffect, useRef } from "react";
import { Asterisk } from "@phosphor-icons/react";
import { gsap } from "../lib/gsap.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

export default function SectionTransition({ className = "" }) {
  const root = useRef();
  const line = useRef();
  const mark = useRef();
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 94%",
          end: "bottom 58%",
          scrub: 0.6,
        },
      });
      tl.from(line.current, { scaleX: 0, ease: "none" }, 0).from(
        mark.current,
        { scale: 0.45, rotate: -120, opacity: 0, ease: "none" },
        0,
      );
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div
      ref={root}
      className={`section-transition ${className}`}
      aria-hidden="true"
    >
      <span ref={line} className="section-transition__line" />
      <span ref={mark} className="section-transition__mark">
        <Asterisk size={12} weight="bold" />
      </span>
    </div>
  );
}
