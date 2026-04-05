export type LeagueId = "nfl" | "nba" | "soccer" | "esports";

export type Fixture = {
  id: string;
  league: LeagueId;
  home: string;
  away: string;
  startsAt: string;
  live: boolean;
  scoreHome?: number;
  scoreAway?: number;
};

export type OddsLine = {
  fixtureId: string;
  market: string;
  selection: string;
  american: number;
  decimal: number;
};

export interface SportsDataProvider {
  getFixtures(league: LeagueId): Promise<Fixture[]>;
  getOdds(league: LeagueId): Promise<OddsLine[]>;
  getLiveScores(league: LeagueId): Promise<Fixture[]>;
}
