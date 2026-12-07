import { useLayoutEffect, useRef } from "react";
import {
  ArrowUpRight,
  GithubLogo,
  LinkedinLogo,
  EnvelopeSimple,
} from "@phosphor-icons/react";
import { gsap } from "../lib/gsap.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import { useMagnetic } from "../hooks/useMagnetic.js";
import SplitHeading from "./SplitHeading.jsx";
import { profile, resumeUrl } from "../data/resume.js";

export default function Contact() {
  const section = useRef();
  const bodyRef = useRef();
  const emailCta = useMagnetic(0.3);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(bodyRef.current.children, {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: bodyRef.current, start: "top 86%" },
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <>
      <section
        ref={section}
        id="contact"
        className="relative overflow-hidden px-6 pt-10 pb-24 md:px-10 md:pt-16 md:pb-32"
      >
        <div ref={bodyRef} className="mx-auto max-w-[1400px]" data-section-reveal>
          <div className="border-t border-line pt-10 md:pt-14">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/55 px-3.5 py-1.5 font-mono text-[11px] text-ink backdrop-blur-md">
                  <span className="ping-dot block h-1.5 w-1.5 rounded-full bg-ink" />
                  Open to internships and freelance work
                </span>

                <SplitHeading className="mt-7 max-w-[12ch] text-[clamp(3.2rem,6.4vw,6.6rem)] leading-[0.96] font-bold tracking-[-0.05em] text-ink">
                  Let&apos;s build something that holds up.
                </SplitHeading>

                <p className="mt-7 max-w-md text-base leading-relaxed text-muted md:text-lg">
                  Send a line about what you&apos;re building, the problem
                  you&apos;re stuck on, or the role you&apos;re hiring for.
                  I&apos;ll reply.
                </p>
              </div>

              <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
                <a
                  href={`mailto:${profile.email}`}
                  className="group block cursor-pointer border-b border-ink/20 pb-4 transition-colors duration-200 hover:border-ink"
                >
                  <span className="font-mono text-[10px] tracking-[0.04em] text-faint">
                    Email
                  </span>
                  <span className="mt-2 block text-[clamp(1.15rem,1.6vw,1.45rem)] font-medium break-all text-ink transition-colors duration-200 group-hover:text-accent-deep">
                    {profile.email}
                  </span>
                </a>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    ref={emailCta}
                    href={`mailto:${profile.email}`}
                    className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold will-change-transform"
                  >
                    <EnvelopeSimple
                      size={16}
                      weight="regular"
                      aria-hidden="true"
                    />
                    Email me
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="glass-btn glass-soft inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                  >
                    <LinkedinLogo
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="glass-btn glass-soft inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                  >
                    <GithubLogo
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-200 hover:text-ink"
                >
                  Download résumé
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] text-faint">
            © 2026 {profile.name}
          </p>
          <p className="font-mono text-[10px] text-faint">
            {profile.location} (30.3165° N, 78.0322° E)
          </p>
          <p className="font-mono text-[10px] text-faint">
            React, Three.js, GSAP, Tailwind
          </p>
        </div>
      </footer>
    </>
  );
}
