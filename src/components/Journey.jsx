import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import SplitHeading from "./SplitHeading.jsx";
import { experience } from "../data/resume.js";

export default function Journey() {
  const section = useRef();
  const lineRef = useRef();
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: section.current.querySelector("[data-track]"),
            start: "top 72%",
            end: "bottom 64%",
            scrub: 0.5,
          },
        },
      );
      gsap.utils
        .toArray(section.current.querySelectorAll("[data-entry]"))
        .forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 28,
            duration: 0.75,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 86%" },
          });
        });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={section}
      id="journey"
      className="px-6 py-28 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1400px] xl:pr-24" data-section-reveal>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SplitHeading className="max-w-[12ch] text-[clamp(2.6rem,4.2vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.04em] text-ink">
                Experience, education, and the work between.
              </SplitHeading>
              <p className="mt-7 max-w-[26ch] text-base leading-relaxed text-muted">
                A degree in progress, one internship delivered, and a lot of
                small builds in between.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div data-track className="relative pt-1">
              <div
                className="track-press absolute top-0 bottom-0 left-[3px] w-[3px] rounded-full"
                aria-hidden="true"
              />
              <div
                ref={lineRef}
                className="absolute top-0 bottom-0 left-[3px] w-[3px] rounded-full bg-ink"
                aria-hidden="true"
              />

              <div className="space-y-12 md:space-y-16">
                {experience.map((item) => (
                  <article
                    key={item.title}
                    data-entry
                    className="relative border-t border-line pl-8 md:pl-12"
                  >
                    <span
                      className="absolute top-0 -left-[6px] flex h-3.5 w-3.5 -translate-y-1/2 items-center justify-center rounded-full border border-ink/15 bg-bg"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                    </span>

                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pt-6">
                      <p className="font-mono text-[11px] tracking-[0.04em] text-faint">
                        {item.date}
                      </p>
                    </div>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-ink md:text-[1.9rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink/60 md:text-[15px]">
                      {item.org}
                    </p>
                    <ul className="mt-5 max-w-[62ch] space-y-2.5">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-sm leading-relaxed text-muted md:text-[15px]"
                        >
                          <span
                            className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-faint"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
