"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function CrashDemo() {
  const [phase, setPhase] = useState<"idle" | "running" | "crashed">("idle");
  const [mult, setMult] = useState(1);
  const crashAt = useRef<number | null>(null);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const start = useCallback(() => {
    if (phase === "running") return;
    crashAt.current = 1.15 + Math.random() * 5;
    setPhase("running");
    setMult(1);
    const startAt = performance.now();

    function step(now: number) {
      const t = (now - startAt) / 1000;
      const m = 1 + t * 1.15 + t * t * 0.08;
      setMult(m);
      if (crashAt.current !== null && m >= crashAt.current) {
        setPhase("crashed");
        return;
      }
      raf.current = requestAnimationFrame(step);
    }
    raf.current = requestAnimationFrame(step);
  }, [phase]);

  const cashOut = useCallback(() => {
    if (phase !== "running") return;
    if (raf.current) cancelAnimationFrame(raf.current);
    setPhase("idle");
    alert(`Mock cashout at ${mult.toFixed(2)}×`);
    setMult(1);
  }, [phase, mult]);

  const reset = useCallback(() => {
    setPhase("idle");
    setMult(1);
  }, []);

  return (
    <div className="rounded-xl border border-rh-border bg-rh-bg-raised p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-rh-text">Crash</h3>
          <p className="text-xs text-rh-text-muted">
            Rocket climb · cash out before crash. Server seed chain is a later phase.
          </p>
        </div>
      </div>

      <div className="relative mt-4 h-48 overflow-hidden rounded-lg bg-rh-bg-surface ring-1 ring-rh-border">
        <div
          className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-rh-accent/30 to-transparent transition-all duration-75"
          style={{ height: `${Math.min(100, (mult / 8) * 100)}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`font-mono text-4xl font-bold ${
              phase === "crashed" ? "text-rh-danger" : "text-rh-accent"
            }`}
          >
            {phase === "crashed" ? "CRASH" : `${mult.toFixed(2)}×`}
          </span>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={start}
          disabled={phase === "running"}
          className="flex-1 rounded-lg bg-rh-bg-muted py-2.5 text-sm font-semibold text-rh-text hover:bg-rh-border disabled:opacity-40"
        >
          Start round
        </button>
        <button
          type="button"
          onClick={cashOut}
          disabled={phase !== "running"}
          className="flex-1 rounded-lg bg-rh-accent py-2.5 text-sm font-semibold text-rh-bg-base disabled:opacity-40"
        >
          Cash out
        </button>
        {phase === "crashed" ? (
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-rh-border px-4 py-2.5 text-sm text-rh-text-muted hover:text-rh-text"
          >
            Reset
          </button>
        ) : null}
      </div>
    </div>
  );
}
