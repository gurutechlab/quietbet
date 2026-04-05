import { SportsBoardMobile } from "@/components/sports/SportsBoardMobile";
import { SportsbookView } from "@/components/sports/SportsbookView";
import type { LeagueId } from "@/lib/sports/providers/types";

type Props = {
  searchParams: Promise<{ league?: string; mode?: string }>;
};

const LEAGUES: LeagueId[] = ["nfl", "nba", "soccer", "esports"];

export default async function SportsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const leagueParam = sp.league as LeagueId | undefined;
  const league = leagueParam && LEAGUES.includes(leagueParam) ? leagueParam : "nba";
  const mode = sp.mode === "pre" ? "pre" : "live";

  return (
    <div className="mx-auto max-w-lg space-y-8 lg:max-w-5xl">
      <div className="lg:hidden">
        <SportsBoardMobile />
      </div>

      <div className="hidden lg:block space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Sportsbook</h1>
            <p className="mt-1 text-sm text-rh-text-muted">
              Live scores and odds — mock provider. Sportradar stub ready for API keys.
            </p>
          </div>
          <div className="flex gap-1 rounded-xl bg-rh-bg-raised p-1 ring-1 ring-rh-border">
            <a
              href={`/sports?league=${league}&mode=live`}
              className={`rounded-lg px-4 py-2 text-xs font-bold uppercase ${
                mode === "live" ? "bg-fb-purple/30 text-fb-neon ring-1 ring-fb-purple/40" : "text-rh-text-muted hover:text-white"
              }`}
            >
              Live
            </a>
            <a
              href={`/sports?league=${league}&mode=pre`}
              className={`rounded-lg px-4 py-2 text-xs font-bold uppercase ${
                mode === "pre" ? "bg-fb-purple/30 text-fb-neon ring-1 ring-fb-purple/40" : "text-rh-text-muted hover:text-white"
              }`}
            >
              Pre-match
            </a>
          </div>
        </div>
        <SportsbookView league={league} mode={mode} />
      </div>

      <div className="lg:hidden space-y-4 border-t border-rh-border pt-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-rh-text-muted">Odds & fixtures</h2>
        <SportsbookView league={league} mode={mode} />
      </div>
    </div>
  );
}
