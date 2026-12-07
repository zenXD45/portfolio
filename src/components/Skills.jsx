import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import SplitHeading from "./SplitHeading.jsx";
import { skillGroups } from "../data/resume.js";

export default function Skills() {
  const section = useRef();
  const gridRef = useRef();
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(gridRef.current.children, {
        opacity: 0,
        y: 22,
        duration: 0.7,
        stagger: 0.08,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: gridRef.current, start: "top 86%" },
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={section}
      id="skills"
      className="px-6 py-28 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1400px] xl:pr-24" data-section-reveal>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SplitHeading className="max-w-[13ch] text-[clamp(2.6rem,4.4vw,4.6rem)] leading-[1.02] font-bold tracking-[-0.04em] text-ink">
              Tools I reach for, by layer.
            </SplitHeading>
            <p className="mt-7 max-w-[30ch] text-base leading-relaxed text-muted">
              The stack changes with the problem. These are the tools I know
              well enough to choose deliberately.
            </p>
          </div>

          <div
            ref={gridRef}
            className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7"
          >
            {skillGroups.map((group) => (
              <div key={group.label} className="border-t border-line pt-5">
                <h3 className="flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-faint">
                  <span
                    className="h-1 w-1 rounded-full bg-ink/45"
                    aria-hidden="true"
                  />
                  {group.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-white/40 px-3 py-1.5 text-[13px] text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
