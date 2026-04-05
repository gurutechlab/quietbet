import type {
  Fixture,
  LeagueId,
  OddsLine,
  SportsDataProvider,
} from "@/lib/sports/providers/types";

const fixturesByLeague: Record<LeagueId, Fixture[]> = {
  nfl: [
    {
      id: "nfl-1",
      league: "nfl",
      home: "Chiefs",
      away: "Bills",
      startsAt: new Date(Date.now() + 3600000 * 5).toISOString(),
      live: true,
      scoreHome: 17,
      scoreAway: 14,
    },
    {
      id: "nfl-2",
      league: "nfl",
      home: "49ers",
      away: "Packers",
      startsAt: new Date(Date.now() + 3600000 * 28).toISOString(),
      live: false,
    },
  ],
  nba: [
    {
      id: "nba-1",
      league: "nba",
      home: "Lakers",
      away: "Celtics",
      startsAt: new Date(Date.now() + 3600000 * 2).toISOString(),
      live: true,
      scoreHome: 88,
      scoreAway: 91,
    },
    {
      id: "nba-2",
      league: "nba",
      home: "Thunder",
      away: "Nuggets",
      startsAt: new Date(Date.now() + 3600000 * 30).toISOString(),
      live: false,
    },
  ],
  soccer: [
    {
      id: "soc-1",
      league: "soccer",
      home: "Arsenal",
      away: "Chelsea",
      startsAt: new Date(Date.now() + 3600000 * 6).toISOString(),
      live: true,
      scoreHome: 1,
      scoreAway: 1,
    },
    {
      id: "soc-2",
      league: "soccer",
      home: "Real Madrid",
      away: "Barcelona",
      startsAt: new Date(Date.now() + 3600000 * 50).toISOString(),
      live: false,
    },
  ],
  esports: [
    {
      id: "es-1",
      league: "esports",
      home: "Team Liquid",
      away: "Fnatic",
      startsAt: new Date(Date.now() + 3600000 * 1).toISOString(),
      live: true,
      scoreHome: 1,
      scoreAway: 0,
    },
    {
      id: "es-2",
      league: "esports",
      home: "T1",
      away: "Gen.G",
      startsAt: new Date(Date.now() + 3600000 * 20).toISOString(),
      live: false,
    },
  ],
};

const oddsByLeague: Record<LeagueId, OddsLine[]> = {
  nfl: [
    { fixtureId: "nfl-1", market: "Spread", selection: "Bills +3.5", american: -110, decimal: 1.91 },
    { fixtureId: "nfl-1", market: "ML", selection: "Chiefs", american: -140, decimal: 1.71 },
    { fixtureId: "nfl-2", market: "Total", selection: "O 47.5", american: -108, decimal: 1.93 },
  ],
  nba: [
    { fixtureId: "nba-1", market: "Spread", selection: "Lakers -3.5", american: -105, decimal: 1.95 },
    { fixtureId: "nba-1", market: "ML", selection: "Celtics", american: +120, decimal: 2.2 },
    { fixtureId: "nba-2", market: "Total", selection: "U 224.5", american: -112, decimal: 1.89 },
  ],
  soccer: [
    { fixtureId: "soc-1", market: "3-way", selection: "Arsenal", american: +145, decimal: 2.45 },
    { fixtureId: "soc-1", market: "3-way", selection: "Draw", american: +220, decimal: 3.2 },
    { fixtureId: "soc-2", market: "3-way", selection: "Barcelona", american: +185, decimal: 2.85 },
  ],
  esports: [
    { fixtureId: "es-1", market: "Map 1", selection: "Liquid", american: -130, decimal: 1.77 },
    { fixtureId: "es-2", market: "Series", selection: "T1", american: -150, decimal: 1.67 },
  ],
};

export const mockSportsProvider: SportsDataProvider = {
  async getFixtures(league) {
    return fixturesByLeague[league];
  },
  async getOdds(league) {
    return oddsByLeague[league];
  },
  async getLiveScores(league) {
    return fixturesByLeague[league].filter((f) => f.live);
  },
};
