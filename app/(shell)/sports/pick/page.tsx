import Link from "next/link";

const bars = [
  { h: 40, ok: false, opp: "OKC" },
  { h: 85, ok: true, opp: "ATL" },
  { h: 55, ok: true, opp: "NY" },
  { h: 30, ok: false, opp: "MIA" },
  { h: 70, ok: true, opp: "CHI" },
] as const;

export default function PlayerPickPage() {
  return (
    <div className="mx-auto max-w-lg space-y-4 pb-32">
      <Link href="/sports" className="text-xs text-sky-400 hover:underline">
        ← Board
      </Link>

      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900/80 via-rh-bg-raised to-rh-bg-base ring-1 ring-emerald-500/30">
        <div className="flex gap-4 p-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-white">Neemias Queta</h1>
            <p className="text-sm text-rh-text-muted">NBA · BOS · C</p>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-black/30 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/10">
              <span>TOR Raptors</span>
              <span className="text-rh-text-muted">Today · 2:30pm</span>
              <span>Celtics BOS</span>
            </div>
          </div>
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-rh-bg-surface text-4xl ring-1 ring-rh-border">
            🏀
          </div>
        </div>
      </div>

      <section className="space-y-3 rounded-2xl border border-rh-border bg-rh-bg-raised p-4 ring-1 ring-white/5">
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-white">
            14.5 Points <span className="text-fb-neon">🔥</span>
          </p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {[9.5, 11.5, 12.5, 14.5].map((n) => (
            <button
              key={n}
              type="button"
              className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-xs font-bold ${
                n === 14.5
                  ? "bg-white text-black ring-2 ring-fb-neon"
                  : "bg-rh-bg-surface text-rh-text-muted ring-1 ring-rh-border"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="relative h-32 rounded-xl bg-rh-bg-surface px-2 pt-4 ring-1 ring-rh-border">
          <div className="absolute left-2 right-2 top-[38%] border-t border-dashed border-white/40" />
          <div className="flex h-full items-end justify-between gap-1 px-1">
            {bars.map((b, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className={`w-full max-w-[28px] rounded-t-md ${b.ok ? "bg-fb-neon" : "bg-red-500"}`}
                  style={{ height: `${b.h}%` }}
                />
                <span className="text-[9px] text-rh-text-muted">{b.opp}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-center font-mono text-xs text-rh-text-muted">14 avg last 5</p>
        <button
          type="button"
          className="w-full rounded-xl bg-rh-bg-surface py-3 text-sm font-semibold text-white ring-1 ring-rh-border"
        >
          ↑ More
        </button>
      </section>

      <section className="grid gap-3">
        {[
          { label: "20 PRA", side: "more" as const },
          { label: "9.5 Rebounds", side: "less" as const },
          { label: "3.5 Assists", side: "more" as const },
        ].map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-2xl border border-rh-border bg-rh-bg-raised px-4 py-3 ring-1 ring-white/5"
          >
            <span className="font-bold text-white">{row.label}</span>
            <div className="flex overflow-hidden rounded-lg ring-1 ring-rh-border">
              <button
                type="button"
                className={`px-4 py-2 text-xs font-bold ${row.side === "less" ? "bg-fb-neon text-black" : "bg-rh-bg-surface text-rh-text-muted"}`}
              >
                ↓ Less
              </button>
              <button
                type="button"
                className={`px-4 py-2 text-xs font-bold ${row.side === "more" ? "bg-fb-neon text-black" : "bg-rh-bg-surface text-rh-text-muted"}`}
              >
                ↑ More
              </button>
            </div>
          </div>
        ))}
      </section>

      <div className="fixed bottom-[calc(4.25rem+env(safe-area-inset-bottom))] left-0 right-0 z-10 mx-auto flex max-w-lg items-center justify-between gap-2 border-t border-rh-border bg-[#0a1020]/95 px-4 py-3 backdrop-blur-md lg:max-w-none lg:px-8">
        <div className="flex -space-x-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rh-bg-muted text-[10px] ring-2 ring-rh-bg-base">
            NQ
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-fb-neon/20 text-[10px] font-bold text-fb-neon ring-2 ring-rh-bg-base">
            +1
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-mono text-xs text-fb-neon">Pays up to 22.5x</span>
          <span className="text-xs font-bold text-white">Finalize Lineup →</span>
        </div>
      </div>
    </div>
  );
}
