import type { LeagueId, SportsDataProvider } from "@/lib/sports/providers/types";

export class SportradarNotConfiguredError extends Error {
  constructor() {
    super("Sportradar provider is not configured (missing API credentials).");
    this.name = "SportradarNotConfiguredError";
  }
}

/**
 * Placeholder for Sportradar (or similar) integration.
 * Wire env vars and HTTP client in a later phase.
 */
export function createSportradarProvider(): SportsDataProvider {
  return {
    async getFixtures(league: LeagueId) {
      void league;
      throw new SportradarNotConfiguredError();
    },
    async getOdds(league: LeagueId) {
      void league;
      throw new SportradarNotConfiguredError();
    },
    async getLiveScores(league: LeagueId) {
      void league;
      throw new SportradarNotConfiguredError();
    },
  };
}
