"use client";

import Link from "next/link";
import { useState } from "react";

const sports = [
  { id: "explore", label: "Explore", emoji: "✦" },
  { id: "nba", label: "NBA", emoji: "🏀" },
  { id: "nfl", label: "NFL", emoji: "🏈" },
  { id: "mlb", label: "MLB", emoji: "⚾" },
  { id: "soccer", label: "Soccer", emoji: "⚽" },
] as const;

const filters = ["Popular 🔥", "Points", "Pts+Rebs+Ast", "Rebounds"] as const;

const games = [
  { away: "TOR", home: "BOS", time: "2:30 PM", stripe: "bg-fb-purple" },
  { away: "LAL", home: "BOS", time: "5:00 PM", stripe: "bg-fb-neon" },
  { away: "MIA", home: "NYK", time: "7:30 PM", stripe: "bg-fb-purple" },
] as const;

const picks = [
  { name: "N. Queta", team: "BOS · C", heat: "45.8k", hot: true },
  { name: "J. Tatum", team: "BOS · F", heat: "38.2k", hot: false },
  { name: "S. Barnes", team: "TOR · F", heat: "22.1k", hot: false },
] as const;

export function SportsBoardMobile() {
  const [sport, setSport] = useState<string>("nba");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 rounded-2xl bg-rh-bg-raised px-3 py-2 ring-1 ring-rh-border">
        <button type="button" className="rounded-lg p-2 text-rh-text-muted" aria-label="Open menu">
          <span className="flex flex-col gap-0.5">
            <span className="h-0.5 w-4 rounded-full bg-current" />
            <span className="h-0.5 w-4 rounded-full bg-current" />
            <span className="h-0.5 w-4 rounded-full bg-current" />
          </span>
        </button>
        <button
          type="button"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-rh-bg-surface px-4 py-2 text-sm font-bold uppercase tracking-wide text-white ring-1 ring-rh-border"
        >
          <span className="text-fb-purple">👤</span> Players <span className="text-rh-text-muted">▾</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm text-fb-neon">$0.36</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-fb-neon/20 text-fb-neon ring-1 ring-fb-neon/40">
            +
          </span>
        </div>
      </div>

      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1">
        {sports.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSport(s.id)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide ring-1 transition ${
              sport === s.id
                ? "bg-fb-purple text-white ring-fb-purple"
                : "bg-rh-bg-surface text-rh-text-muted ring-rh-border hover:text-white"
            }`}
          >
            <span>{s.emoji}</span>
            {s.label}
          </button>
        ))}
      </div>

      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1">
        <button type="button" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rh-bg-surface ring-1 ring-rh-border" aria-label="Search">
          ⌕
        </button>
        <button type="button" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rh-bg-surface ring-1 ring-rh-border" aria-label="Calendar">
          📅
        </button>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold ring-1 ${
              f.startsWith("Popular")
                ? "bg-rh-bg-raised text-white ring-white/30"
                : "bg-rh-bg-surface text-rh-text-muted ring-rh-border"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-rh-border bg-rh-bg-raised ring-1 ring-white/5">
        <div className="flex border-b border-rh-border text-xs font-semibold">
          <span className="flex-1 px-4 py-3 text-rh-text-muted">Promos 0</span>
          <span className="flex-1 border-b-2 border-fb-purple px-4 py-3 text-white">Missions 1</span>
        </div>
        <div className="flex gap-3 p-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-fb-purple/30 text-fb-purple">
            ✓
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-white">Earn a $5 Protected Play</p>
            <p className="mt-1 text-xs text-rh-text-muted">Enter $10+ in lineups to complete this mission.</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-rh-bg-surface">
              <div className="h-full w-[5%] rounded-full bg-fb-neon" />
            </div>
            <p className="mt-1 font-mono text-[10px] text-rh-text-muted">$0 / $10</p>
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-bold text-white">NBA Games</h2>
        <div className="-mx-1 flex gap-2 overflow-x-auto pb-1">
          {games.map((g) => (
            <div
              key={`${g.away}-${g.home}`}
              className="flex w-[120px] shrink-0 overflow-hidden rounded-xl border border-rh-border bg-rh-bg-surface"
            >
              <div className={`w-1 ${g.stripe}`} />
              <div className="flex-1 px-2 py-2">
                <p className="text-center text-[10px] font-bold text-white">
                  {g.away} vs {g.home}
                </p>
                <p className="mt-1 text-center font-mono text-[10px] text-rh-text-muted">{g.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-bold text-white">Popular Picks</h2>
        <div className="-mx-1 flex gap-3 overflow-x-auto pb-2">
          {picks.map((p) => (
            <Link
              href="/sports/pick"
              key={p.name}
              className={`w-[150px] shrink-0 overflow-hidden rounded-2xl border bg-rh-bg-raised ${
                p.hot ? "border-fb-neon ring-2 ring-fb-neon/50" : "border-rh-border"
              }`}
            >
              <div className="relative h-28 bg-gradient-to-b from-rh-bg-muted to-rh-bg-base">
                <div className="absolute inset-0 flex items-end justify-center pb-2 text-4xl opacity-90">
                  🏀
                </div>
                <span className="absolute right-2 top-2 flex items-center gap-0.5 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white">
                  🔥 {p.heat}
                </span>
              </div>
              <div className="p-2">
                <p className="text-sm font-bold text-white">{p.name}</p>
                <p className="text-[10px] text-rh-text-muted">{p.team}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="sticky bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-10 -mx-2 flex items-center justify-between gap-2 rounded-2xl border border-rh-border bg-[#0a1020]/95 px-3 py-2 backdrop-blur-md lg:bottom-4">
        <div className="flex -space-x-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rh-bg-muted text-[10px] ring-2 ring-rh-bg-base">
            NQ
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rh-bg-muted text-[10px] ring-2 ring-rh-bg-base">
            JT
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-fb-neon/20 text-[10px] font-bold text-fb-neon ring-2 ring-rh-bg-base">
            +1
          </span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="font-mono text-xs text-fb-neon">Pays up to 22.5x</span>
          <Link
            href="/sports?league=nba&mode=live"
            className="text-xs font-bold text-white underline-offset-2 hover:underline"
          >
            Finalize Lineup →
          </Link>
        </div>
      </div>

      <p className="text-center text-[11px] text-rh-text-muted">
        Board UI mock · odds & lineups below
      </p>
    </div>
  );
}
