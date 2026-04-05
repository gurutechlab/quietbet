import { SportsbookView } from "@/components/sports/SportsbookView";
import type { LeagueId } from "@/lib/sports/providers/types";

type Props = {
  searchParams: Promise<{ league?: string; mode?: string }>;
};

const LEAGUES: LeagueId[] = ["nfl", "nba", "soccer", "esports"];

export default async function SportsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const leagueParam = sp.league as LeagueId | undefined;
  const league = leagueParam && LEAGUES.includes(leagueParam) ? leagueParam : "nfl";
  const mode = sp.mode === "pre" ? "pre" : "live";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-rh-text">Sportsbook</h1>
          <p className="mt-1 text-sm text-rh-text-muted">
            Live scores and odds from the mock provider. Sportradar stub is ready for API keys.
          </p>
        </div>
        <div className="flex gap-1 rounded-lg bg-rh-bg-raised p-1 ring-1 ring-rh-border">
          <a
            href={`/sports?league=${league}&mode=live`}
            className={`rounded-md px-4 py-1.5 text-xs font-semibold uppercase ${
              mode === "live" ? "bg-rh-bg-muted text-rh-accent" : "text-rh-text-muted hover:text-rh-text"
            }`}
          >
            Live
          </a>
          <a
            href={`/sports?league=${league}&mode=pre`}
            className={`rounded-md px-4 py-1.5 text-xs font-semibold uppercase ${
              mode === "pre" ? "bg-rh-bg-muted text-rh-accent" : "text-rh-text-muted hover:text-rh-text"
            }`}
          >
            Pre-match
          </a>
        </div>
      </div>
      <SportsbookView league={league} mode={mode} />
    </div>
  );
}
