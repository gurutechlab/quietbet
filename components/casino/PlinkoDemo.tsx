"use client";

import { useCallback, useMemo, useState } from "react";

const ROWS = 12;
const RISK: Record<string, { label: string; color: string }> = {
  low: { label: "Low", color: "from-emerald-500/40 to-emerald-600/20" },
  mid: { label: "Medium", color: "from-amber-500/40 to-amber-600/20" },
  high: { label: "High", color: "from-rose-500/40 to-rose-600/20" },
};

export function PlinkoDemo() {
  const [risk, setRisk] = useState<keyof typeof RISK>("mid");
  const [ballX, setBallX] = useState(50);
  const [running, setRunning] = useState(false);
  const [lastSlot, setLastSlot] = useState<number | null>(null);

  const slots = useMemo(() => Array.from({ length: 9 }, (_, i) => i), []);

  const drop = useCallback(() => {
    if (running) return;
    setRunning(true);
    setLastSlot(null);
    const start = performance.now();
    const duration = 2200;
    const wobble = risk === "high" ? 22 : risk === "mid" ? 14 : 8;

    function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      const base = 50 + Math.sin(t * Math.PI * 8) * wobble * (1 - t);
      setBallX(base + (Math.random() - 0.5) * 6 * (1 - t));
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        const slot = Math.floor(Math.random() * slots.length);
        setLastSlot(slot);
        setRunning(false);
      }
    }
    requestAnimationFrame(tick);
  }, [running, risk, slots.length]);

  return (
    <div className="rounded-xl border border-rh-border bg-rh-bg-raised p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-rh-text">Plinko</h3>
          <p className="text-xs text-rh-text-muted">
            UI prototype · provably fair verification is a server stub in Phase 2+
          </p>
        </div>
        <div className="flex gap-1 rounded-lg bg-rh-bg-surface p-1">
          {(Object.keys(RISK) as (keyof typeof RISK)[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setRisk(k)}
              className={`rounded-md px-3 py-1 text-xs font-semibold ${
                risk === k ? "bg-rh-bg-muted text-rh-accent" : "text-rh-text-muted hover:text-rh-text"
              }`}
            >
              {RISK[k].label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`relative mt-4 h-64 overflow-hidden rounded-lg bg-gradient-to-b ${RISK[risk].color} ring-1 ring-rh-border`}
      >
        <div className="absolute inset-x-0 top-0 flex justify-center gap-1 pt-2">
          {Array.from({ length: ROWS }).map((_, i) => (
            <div
              key={i}
              className="h-2 w-2 rounded-full bg-rh-bg-base/80"
              style={{ marginLeft: i % 2 === 0 ? 0 : 10 }}
            />
          ))}
        </div>
        <div
          className="absolute top-3 h-4 w-4 rounded-full bg-rh-accent shadow-lg transition-[left] duration-75"
          style={{ left: `calc(${ballX}% - 8px)` }}
        />
        <div className="absolute bottom-0 left-0 right-0 flex justify-between border-t border-rh-border/50 bg-rh-bg-base/90 px-1 py-2">
          {slots.map((s) => (
            <div
              key={s}
              className={`flex-1 mx-0.5 rounded text-center font-mono text-[10px] leading-8 ${
                lastSlot === s ? "bg-rh-accent text-rh-bg-base" : "bg-rh-bg-muted text-rh-text-muted"
              }`}
            >
              ×{(1.2 + s * 0.35).toFixed(1)}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        disabled={running}
        onClick={drop}
        className="mt-4 w-full rounded-lg bg-rh-accent py-2.5 text-sm font-semibold text-rh-bg-base disabled:opacity-50"
      >
        {running ? "Dropping…" : "Drop ball (mock)"}
      </button>
    </div>
  );
}
