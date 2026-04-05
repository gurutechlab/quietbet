import Link from "next/link";
import { LiveWinsRow } from "@/components/home/LiveWinsRow";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-lg space-y-8 lg:max-w-5xl">
      <section className="space-y-5">
        <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          Experience Betting Without Boundaries
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/wallet"
            className="inline-flex items-center gap-2 rounded-xl bg-fb-neon px-6 py-3.5 text-base font-bold text-[#04120a] shadow-lg shadow-fb-neon/25"
          >
            Register
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/15">
              →
            </span>
          </Link>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-rh-border bg-rh-bg-surface px-4 py-3 text-sm font-medium text-rh-text-muted"
          >
            <span className="flex gap-1">
              <span className="h-6 w-6 rounded bg-[#1b2838]" />
              <span className="h-6 w-6 rounded bg-white/10" />
              <span className="h-6 w-6 rounded bg-[#ea4335]/80" />
            </span>
            More ways to join
            <span className="text-rh-text-muted">▾</span>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:gap-4">
        <Link
          href="/casino"
          className="group relative flex min-h-[200px] flex-col overflow-hidden rounded-2xl border border-rh-border bg-rh-bg-raised shadow-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-fb-purple/20 via-transparent to-black/60" />
          <div className="absolute inset-2 rounded-xl bg-[linear-gradient(135deg,rgba(168,85,247,0.15),rgba(15,23,42,0.9))] opacity-90" />
          <div className="relative mt-auto flex items-center justify-between gap-2 rounded-b-2xl bg-sky-500/90 px-3 py-3">
            <span className="text-lg">🍒</span>
            <span className="text-sm font-bold uppercase tracking-wide text-white">Casino</span>
          </div>
        </Link>
        <Link
          href="/sports"
          className="group relative flex min-h-[200px] flex-col overflow-hidden rounded-2xl border border-rh-border bg-rh-bg-raised shadow-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-sky-500/15 via-transparent to-black/60" />
          <div className="absolute inset-2 rounded-xl bg-[linear-gradient(135deg,rgba(56,189,248,0.12),rgba(15,23,42,0.92))] opacity-90" />
          <div className="relative mt-auto flex items-center justify-between gap-2 rounded-b-2xl bg-rh-bg-muted px-3 py-3 ring-1 ring-rh-border">
            <span className="text-lg">🏀</span>
            <span className="text-sm font-bold uppercase tracking-wide text-white">Sportsbook</span>
          </div>
        </Link>
      </section>

      <Link
        href="/events"
        className="flex items-center justify-between rounded-2xl border border-fb-neon/30 bg-rh-bg-surface p-4 ring-1 ring-fb-neon/10"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-fb-neon">Event markets</p>
          <p className="mt-1 text-sm text-rh-text-muted">Yes/No contracts · Kalshi-style</p>
        </div>
        <span className="text-fb-neon">→</span>
      </Link>

      <LiveWinsRow />

      <button
        type="button"
        className="fixed bottom-24 right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-fb-blue-cta text-white shadow-lg shadow-fb-blue-cta/40 lg:bottom-8"
        aria-label="Support"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 4a4 4 0 00-4 4v3a4 4 0 004 4m0-11a4 4 0 014 4v3a4 4 0 01-4 4M8 15v2a4 4 0 004 4m-4-6h8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
