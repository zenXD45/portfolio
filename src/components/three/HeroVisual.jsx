import { lazy, Suspense, useEffect, useState } from "react";
import CoreMark from "./CoreMark.jsx";

const SignalCore = lazy(() => import("./SignalCore.jsx"));

function Annotation({ className, title, detail, align = "left" }) {
  return (
    <div
      data-hero-annotation
      className={`pointer-events-none absolute hidden items-center gap-3 sm:flex ${className}`}
    >
      {align === "right" && (
        <span className="h-px w-10 bg-ink/20" aria-hidden="true" />
      )}
      <div className="rounded-2xl border border-white/70 bg-white/55 px-3.5 py-2.5 shadow-[0_8px_30px_rgba(23,25,30,0.06)] backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="ping-dot block h-1.5 w-1.5 rounded-full bg-ink" />
          <span className="text-[12px] font-medium tracking-tight text-ink">
            {title}
          </span>
        </div>
        <p className="mt-0.5 font-mono text-[10px] text-faint">{detail}</p>
      </div>
      {align === "left" && (
        <span className="h-px w-10 bg-ink/20" aria-hidden="true" />
      )}
    </div>
  );
}

export default function HeroVisual({ reduced }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    const connection = navigator.connection;
    if (connection?.saveData) return undefined;

    let idleId;
    let timerId;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setEnabled(true);
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(start, { timeout: 1400 });
    } else {
      timerId = window.setTimeout(start, 500);
    }

    return () => {
      cancelled = true;
      if (idleId) window.cancelIdleCallback(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [reduced]);

  const showMark = reduced || failed || !ready;

  return (
    <div className="hero-visual relative">
      <div className="hero-stage relative mx-auto aspect-square w-full max-w-[min(620px,62svh)] max-lg:max-w-[340px] max-sm:max-w-[250px]">
        <span className="hero-stage-glow" aria-hidden="true" />

        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            ready && !failed ? "opacity-100" : "opacity-0"
          }`}
        >
          {!reduced && !failed && enabled && (
            <Suspense fallback={null}>
              <SignalCore
                onReady={() => setReady(true)}
                onFail={() => {
                  setFailed(true);
                  setReady(false);
                }}
              />
            </Suspense>
          )}
        </div>

        {showMark && (
          <CoreMark className="absolute inset-0 h-full w-full" />
        )}

        <Annotation
          className="top-[8%] right-0 xl:-right-4"
          title="Live sockets"
          detail="acknowledged writes"
          align="right"
        />
        <Annotation
          className="bottom-[13%] left-0 xl:-left-4"
          title="Keys stay local"
          detail="AES-256-GCM"
        />
      </div>
    </div>
  );
}
