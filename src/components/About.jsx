import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import SplitHeading from "./SplitHeading.jsx";
import { facts } from "../data/resume.js";

export default function About() {
  const section = useRef();
  const bodyRef = useRef();
  const factsRef = useRef();
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(bodyRef.current, {
        opacity: 0,
        y: 26,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: bodyRef.current, start: "top 86%" },
      });
      gsap.from(factsRef.current.children, {
        opacity: 0,
        y: 18,
        duration: 0.65,
        stagger: 0.07,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: factsRef.current, start: "top 90%" },
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={section}
      id="about"
      className="px-6 py-28 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1400px] xl:pr-24" data-section-reveal>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SplitHeading className="max-w-[15ch] text-[clamp(2.6rem,4.4vw,4.6rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance text-ink">
              I build for the moment several people are in the room.
            </SplitHeading>
            <p className="mt-7 max-w-sm text-base leading-relaxed text-muted">
              Real-time software is mostly edge cases: reconnects, stale edits,
              state that has to agree. That is the part I like.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p
              ref={bodyRef}
              className="max-w-[38rem] text-lg leading-[1.75] text-muted"
            >
              I&apos;m a BCA student and web developer who builds full-stack
              applications with React and Node.js. My work so far is a
              real-time Kanban board and an end-to-end encrypted chat app: both
              built around WebSockets, server-side logic and getting the details
              right. I care about clean code and scalable architecture, and I
              spend most of my time in JavaScript, Tailwind, MongoDB, AWS and a
              Linux terminal.
            </p>

            <div
              ref={factsRef}
              className="mt-12 grid max-w-[38rem] grid-cols-2 border-t border-l border-line sm:grid-cols-4 lg:grid-cols-2"
            >
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-r border-b border-line px-5 py-6"
                >
                  <div className="font-mono text-[clamp(1.6rem,2.4vw,2.15rem)] leading-none font-medium tracking-tight whitespace-nowrap text-ink">
                    {fact.value}
                  </div>
                  <div className="mt-3 max-w-[16ch] text-sm leading-snug text-muted">
                    {fact.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
