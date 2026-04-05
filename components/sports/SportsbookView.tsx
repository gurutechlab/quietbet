import Link from "next/link";
import type { LeagueId } from "@/lib/sports/providers/types";
import { mockSportsProvider } from "@/lib/sports/providers/mock";

const LEAGUES: { id: LeagueId; label: string }[] = [
  { id: "nfl", label: "NFL" },
  { id: "nba", label: "NBA" },
  { id: "soccer", label: "Soccer" },
  { id: "esports", label: "Esports" },
];

type Props = {
  league: LeagueId;
  mode: "live" | "pre";
};

export async function SportsbookView({ league, mode }: Props) {
  const fixtures = await mockSportsProvider.getFixtures(league);
  const odds = await mockSportsProvider.getOdds(league);
  const filtered =
    mode === "live" ? fixtures.filter((f) => f.live) : fixtures.filter((f) => !f.live);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {LEAGUES.map((l) => (
          <Link
            key={l.id}
            href={`/sports?league=${l.id}&mode=${mode}`}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${
              l.id === league
                ? "border-rh-accent bg-rh-bg-muted text-rh-accent"
                : "border-rh-border text-rh-text-muted hover:border-rh-border-strong hover:text-rh-text"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.length === 0 ? (
          <p className="text-sm text-rh-text-muted">
            No {mode === "live" ? "live" : "pre-match"} fixtures in mock data for this league.
          </p>
        ) : null}
        {filtered.map((f) => (
          <article
            key={f.id}
            className="rounded-xl border border-rh-border bg-rh-bg-raised p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-rh-text-muted">
                {f.league.toUpperCase()}
                {f.live ? (
                  <span className="ml-2 rounded bg-rh-danger/20 px-1.5 py-0.5 text-rh-danger">
                    Live
                  </span>
                ) : null}
              </span>
              <span className="font-mono text-[10px] text-rh-text-muted">
                {new Date(f.startsAt).toLocaleString()}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-rh-text">{f.away}</p>
                <p className="text-lg font-semibold text-rh-text">{f.home}</p>
              </div>
              {typeof f.scoreAway === "number" && typeof f.scoreHome === "number" ? (
                <div className="font-mono text-2xl text-rh-accent">
                  {f.scoreAway} – {f.scoreHome}
                </div>
              ) : (
                <div className="text-sm text-rh-text-muted">vs</div>
              )}
            </div>
            <div className="mt-4 space-y-2 border-t border-rh-border pt-3">
              {odds
                .filter((o) => o.fixtureId === f.id)
                .map((o) => (
                  <div
                    key={`${o.fixtureId}-${o.market}-${o.selection}`}
                    className="flex items-center justify-between rounded-lg bg-rh-bg-surface px-3 py-2"
                  >
                    <div>
                      <p className="text-[10px] uppercase text-rh-text-muted">{o.market}</p>
                      <p className="text-sm text-rh-text">{o.selection}</p>
                    </div>
                    <div className="text-right font-mono text-sm text-rh-chart">
                      {o.american > 0 ? `+${o.american}` : o.american}
                      <span className="ml-2 text-rh-text-muted">{o.decimal.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
            </div>
          </article>
        ))}
      </div>
      <p className="text-[11px] text-rh-text-muted">
        Data from <code className="text-rh-chart">mockSportsProvider</code>. Swap in{" "}
        <code className="text-rh-chart">sportradar</code> when credentials exist.
      </p>
    </div>
  );
}
