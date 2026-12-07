import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  GithubLogo,
  LockKey,
} from "@phosphor-icons/react";
import { gsap } from "../lib/gsap.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import { useMagnetic } from "../hooks/useMagnetic.js";
import SplitHeading from "./SplitHeading.jsx";
import cipherApp from "../assets/cipher/cipher-app.webp";
import cipherInvite from "../assets/cipher/cipher-invite.webp";
import { projects, profile } from "../data/resume.js";

const SHOT_BASE = `${import.meta.env.BASE_URL}projects/flowboard/flowboard`;

const FLOWBOARD_SHOTS = [
  {
    id: "workspace",
    label: "Workspace",
    file: "workspace",
    alt: "FlowBoard workspace showing board statistics, a new-board composer and a board card.",
  },
  {
    id: "board",
    label: "Board",
    file: "board",
    alt: "FlowBoard kanban board with colour-coded To Do, In Progress and Done lanes.",
  },
  {
    id: "sign-in",
    label: "Sign in",
    file: "sign-in",
    alt: "FlowBoard sign-in screen with Google and GitHub sign-on and a username form.",
  },
];

function FlowBoardShots() {
  const [view, setView] = useState(FLOWBOARD_SHOTS[0].id);
  const tabRefs = useRef([]);

  const pick = (index) => {
    setView(FLOWBOARD_SHOTS[index].id);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event, index) => {
    const last = FLOWBOARD_SHOTS.length - 1;
    let next = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    pick(next);
  };

  const active = FLOWBOARD_SHOTS.find((shot) => shot.id === view) ?? FLOWBOARD_SHOTS[0];

  return (
    <div className="flowboard-shots">
      <div
        className="flowboard-shots__stage"
        role="tabpanel"
        id="flowboard-shot-panel"
        aria-labelledby={`flowboard-tab-${active.id}`}
      >
        {FLOWBOARD_SHOTS.map((shot) => (
          <img
            key={shot.id}
            className={`flowboard-shots__img${view === shot.id ? " is-active" : ""}`}
            src={`${SHOT_BASE}-${shot.file}-1600.webp`}
            srcSet={`${SHOT_BASE}-${shot.file}-800.webp 800w, ${SHOT_BASE}-${shot.file}-1600.webp 1600w`}
            sizes="(min-width: 1280px) 36vw, (min-width: 1024px) 42vw, 92vw"
            width="1600"
            height="900"
            alt={view === shot.id ? shot.alt : ""}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>

      <div
        className="flowboard-shots__tabs"
        role="tablist"
        aria-label="FlowBoard screenshots"
      >
        {FLOWBOARD_SHOTS.map((shot, index) => (
          <button
            key={shot.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`flowboard-tab-${shot.id}`}
            aria-selected={view === shot.id}
            aria-controls="flowboard-shot-panel"
            tabIndex={view === shot.id ? 0 : -1}
            className={`flowboard-shots__tab${view === shot.id ? " is-active" : ""}`}
            onClick={() => setView(shot.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <img
              src={`${SHOT_BASE}-${shot.file}-800.webp`}
              width="800"
              height="450"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span>{shot.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function CipherPreview() {
  return (
    <div className="cipher-preview">
      <div className="cipher-preview__bar">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#cbbfb1]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#dccfbe]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#e6dbcb]" />
        </span>
        <span className="font-mono text-[9px] tracking-[0.03em] text-[#7d7669]">
          cipher / private chat
        </span>
        <span className="cipher-preview__live">
          <LockKey size={10} weight="bold" aria-hidden="true" />
          E2EE active
        </span>
      </div>

      <div className="cipher-preview__window">
        <img
          src={cipherApp}
          alt="Cipher workspace with the E2EE Active badge and an empty conversation list."
          width="1600"
          height="900"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="cipher-preview__lower">
        <div className="cipher-preview__copy">
          <p className="font-mono text-[9px] tracking-[0.04em] text-[#8b8375]">
            Invite flow
          </p>
          <p className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-[#20211d]">
            Private by default.
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-[#6c665b]">
            Single-use links expire after seven days. Keys never leave the
            device.
          </p>
          <div className="cipher-preview__keyline">
            <LockKey size={11} aria-hidden="true" />
            Private key, local
          </div>
        </div>

        <div className="cipher-preview__modal">
          <img
            src={cipherInvite}
            alt="Cipher invite dialog with a single-use link, invite history and a Create invite link button."
            width="1000"
            height="969"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, vertical }) {
  return (
    <article
      data-tilt
      className={
        vertical
          ? "slab mx-auto w-full max-w-3xl rounded-[28px] p-6 md:p-8"
          : "slab w-full shrink-0 rounded-[28px] p-7 md:p-8 xl:h-[82vh] xl:max-h-[760px] xl:min-h-[560px] xl:w-[72vw] xl:overflow-hidden xl:p-10"
      }
    >
      <div className="grid h-full gap-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(300px,0.94fr)] lg:gap-10">
        <div className="flex min-h-0 flex-col">
          <div>
            <h3 className="text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none font-semibold tracking-[-0.04em] text-ink">
              {project.name}
            </h3>
            <p className="mt-3 text-base font-medium text-ink">
              {project.tagline}
            </p>
            <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <ul
              className="mt-5 flex flex-wrap gap-x-2 gap-y-2"
              aria-label="Technologies used"
            >
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-white/45 px-2.5 py-1 font-mono text-[10px] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <p className="mt-0 font-mono text-[10px] text-faint">
              What makes it work
            </p>
            <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2.5 text-[12px] leading-relaxed text-muted lg:text-[13px]"
                >
                  <span
                    className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-ink/55"
                    aria-hidden="true"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex min-h-0 flex-col justify-center gap-4">
          {project.name === "FlowBoard" ? <FlowBoardShots /> : <CipherPreview />}

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit cursor-pointer items-center gap-2 text-sm font-medium text-ink transition-colors duration-200 hover:text-accent-deep"
          >
            <GithubLogo size={16} weight="regular" aria-hidden="true" />
            View source
            <ArrowRight
              size={13}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const wrap = useRef();
  const track = useRef();
  const progress = useRef();
  const githubCta = useMagnetic(0.34);
  const reduced = usePrefersReducedMotion();
  const vertical = reduced;

  useLayoutEffect(() => {
    if (vertical) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1280px)", () => {
      const distance = () =>
        Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to(track.current, { x: () => -distance(), ease: "none" }, 0).fromTo(
        progress.current,
        { scaleX: 0 },
        { scaleX: 1, ease: "none" },
        0,
      );
    });
    return () => mm.revert();
  }, [vertical]);

  return (
    <section ref={wrap} id="work" className="relative overflow-hidden">
      <div
        ref={track}
        className={`relative z-10 flex flex-col gap-8 px-6 py-24 md:px-10 ${
          vertical
            ? ""
            : "xl:h-[100dvh] xl:flex-row xl:items-center xl:gap-10 xl:pt-16 xl:pb-6"
        }`}
      >
        <div
          className={
            vertical
              ? "mx-auto w-full max-w-3xl"
              : "w-full shrink-0 xl:w-[40vw] xl:max-w-md"
          }
        >
          <SplitHeading className="text-[clamp(2.6rem,4.4vw,4.6rem)] leading-[1.02] font-bold tracking-[-0.04em] text-ink">
            Two products, built end to end.
          </SplitHeading>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-muted">
            Real-time products built for more than one person: designed,
            built, and tested by me.
          </p>
          <p
            className={`mt-9 items-center gap-2 font-mono text-[10px] text-faint ${
              vertical ? "hidden" : "hidden xl:flex"
            }`}
          >
            Scroll to move through the work
            <ArrowDown size={13} aria-hidden="true" />
          </p>
        </div>

        {projects.map((project) => (
          <ProjectCard
            key={project.name}
            project={project}
            vertical={vertical}
          />
        ))}

        <div
          data-tilt
          className={
            vertical
              ? "slab relative mx-auto flex w-full max-w-3xl flex-col justify-center overflow-hidden rounded-[28px] p-8 md:p-10"
              : "slab relative flex w-full shrink-0 flex-col justify-center overflow-hidden rounded-[28px] p-8 md:p-10 xl:w-[44vw] xl:max-w-lg"
          }
        >
          <GithubLogo
            size={268}
            weight="fill"
            className="pointer-events-none absolute -right-12 -bottom-16 text-ink/[0.035]"
            aria-hidden="true"
          />
          <span className="relative inline-flex w-fit rounded-2xl border border-line bg-white/65 p-3 text-ink">
            <GithubLogo
              size={26}
              className="text-ink"
              weight="regular"
              aria-hidden="true"
            />
          </span>
          <p className="relative mt-7 text-[clamp(1.8rem,2.8vw,2.6rem)] leading-[1.05] font-medium tracking-[-0.03em] text-ink">
            More experiments live on GitHub.
          </p>
          <p className="relative mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Smaller builds, tests, and whatever I&apos;m learning next.
          </p>
          <a
            ref={githubCta}
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary relative mt-9 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold will-change-transform"
          >
            Open GitHub
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {!vertical && (
        <div
          className="track-press absolute right-10 bottom-8 left-10 z-20 hidden h-[4px] overflow-hidden rounded-full xl:block"
          aria-hidden="true"
        >
          <div
            ref={progress}
            className="h-full w-full origin-left rounded-full bg-accent"
          />
        </div>
      )}
    </section>
  );
}
