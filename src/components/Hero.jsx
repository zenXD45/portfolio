import { useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, DownloadSimple } from "@phosphor-icons/react";
import { gsap } from "../lib/gsap.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import { useMagnetic } from "../hooks/useMagnetic.js";
import { profile, resumeUrl } from "../data/resume.js";
import { handleNavLink } from "../lib/glaze.js";
import HeroVisual from "./three/HeroVisual.jsx";

export default function Hero() {
  const section = useRef();
  const copyRef = useRef();
  const visualRef = useRef();
  const ctaPrimary = useMagnetic(0.3);
  const ctaSecondary = useMagnetic(0.3);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray("[data-hero-line]");

      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from("[data-hero-meta]", { opacity: 0, y: 14, duration: 0.7 }, 0.12)
        .from(lines, { yPercent: 116, duration: 1.1, stagger: 0.11 }, 0.08)
        .from(
          "[data-hero-rule]",
          { scaleX: 0, duration: 0.9, ease: "power3.inOut" },
          0.6,
        )
        .from("[data-hero-sub]", { opacity: 0, y: 18, duration: 0.8 }, 0.66)
        .from(
          "[data-hero-cta] > *",
          { opacity: 0, y: 16, duration: 0.7, stagger: 0.07 },
          0.78,
        )
        .from("[data-hero-now]", { opacity: 0, y: 12, duration: 0.7 }, 0.9)
        .from(
          "[data-hero-visual]",
          { opacity: 0, scale: 0.94, duration: 1.35 },
          0.2,
        )
        .from(
          "[data-hero-annotation]",
          { opacity: 0, y: 10, duration: 0.6, stagger: 0.12 },
          1,
        );

      gsap.to(copyRef.current, {
        y: -54,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(visualRef.current, {
        y: 78,
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={section}
      id="top"
      className="hero relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="hero-field" aria-hidden="true" />

      <div className="relative z-10 w-full px-6 pt-24 pb-8 md:px-10 md:pt-32 md:pb-16">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 md:gap-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-8 xl:gap-12">
          <div ref={copyRef} className="relative z-10">
            <div
              data-hero-meta
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/60 px-3.5 py-1.5 font-mono text-[11px] text-ink shadow-[0_2px_12px_rgba(23,25,30,0.04)] backdrop-blur-md">
                <span className="ping-dot block h-1.5 w-1.5 rounded-full bg-ink" />
                Open to internships
              </span>
              <span className="font-mono text-[11px] text-faint">
                Dehradun, India
              </span>
            </div>

            <h1 className="mt-7 text-[clamp(3.9rem,8.6vw,7.9rem)] leading-[0.9] font-extrabold tracking-[-0.055em] text-ink max-lg:text-[clamp(3.2rem,15vw,5.4rem)]">
              <span className="line-mask">
                <span data-hero-line className="block">
                  Parag
                </span>
              </span>
              <span className="line-mask">
                <span data-hero-line className="block">
                  Manwal
                </span>
              </span>
            </h1>

            <div
              data-hero-rule
              className="mt-7 h-[3px] w-16 origin-left rounded-full bg-ink"
              aria-hidden="true"
            />

            <p
              data-hero-sub
              className="mt-6 max-w-[34rem] text-[clamp(1.05rem,1.45vw,1.25rem)] leading-relaxed text-balance text-muted"
            >
              {profile.heroSub} BCA student at Swami Rama Himalayan
              University.
            </p>

            <div
              data-hero-cta
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 md:gap-x-5 md:gap-y-4"
            >
              <a
                ref={ctaPrimary}
                href="#work"
                onClick={(e) => handleNavLink(e, "#work")}
                className="btn-primary inline-flex cursor-pointer items-center gap-2.5 rounded-full px-5 py-3 text-[14px] font-semibold will-change-transform md:px-7 md:py-3.5 md:text-[15px]"
              >
                See the work
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </a>
              <a
                ref={ctaSecondary}
                href="#contact"
                onClick={(e) => handleNavLink(e, "#contact")}
                className="glass-btn glass-soft inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold will-change-transform md:px-6 md:py-3.5 md:text-[15px]"
              >
                Get in touch
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden cursor-pointer items-center gap-1.5 py-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-ink sm:inline-flex"
              >
                <DownloadSimple size={15} weight="regular" aria-hidden="true" />
                Résumé
              </a>
            </div>

            <div
              data-hero-now
              className="mt-9 hidden max-w-[34rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-4 md:flex"
            >
              <p className="text-sm text-muted">
                Currently building{" "}
                <span className="font-medium text-ink">FlowBoard</span> and{" "}
                <span className="font-medium text-ink">Cipher</span>.
              </p>
              <p className="font-mono text-[10px] tracking-[0.06em] text-faint">
                30.3165° N, 78.0322° E
              </p>
            </div>
          </div>

          <div ref={visualRef} data-hero-visual className="relative">
            <HeroVisual reduced={reduced} />
          </div>
        </div>
      </div>

      <div
        className="hero-rail absolute right-6 bottom-7 hidden items-center gap-3 font-mono text-[10px] text-faint md:right-10 md:flex"
        aria-hidden="true"
      >
        <span>Scroll to explore</span>
        <span className="h-px w-16 bg-ink/15" />
        <ArrowDown size={11} aria-hidden="true" />
      </div>
    </section>
  );
}
