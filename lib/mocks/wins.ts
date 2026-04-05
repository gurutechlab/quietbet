import type { WinFeedItem } from "@/lib/mocks/winTypes";

export type { WinFeedItem } from "@/lib/mocks/winTypes";

export const mockWinFeed: WinFeedItem[] = [
  {
    id: "w1",
    user: "Enzo",
    amountUsd: 45,
    vertical: "events",
    marketLabel: "Fed Rate Hike · Yes",
  },
  {
    id: "w2",
    user: "Aria",
    amountUsd: 120,
    vertical: "sports",
    marketLabel: "NBA spread · Lakers -3.5",
  },
  {
    id: "w3",
    user: "Jun",
    amountUsd: 18.5,
    vertical: "casino",
    marketLabel: "Crash · 3.1x cashout",
  },
  {
    id: "w4",
    user: "Sam",
    amountUsd: 210,
    vertical: "events",
    marketLabel: "GDP growth · No",
  },
  {
    id: "w5",
    user: "Lee",
    amountUsd: 64,
    vertical: "sports",
    marketLabel: "Soccer ML · Arsenal",
  },
  {
    id: "w6",
    user: "Rin",
    amountUsd: 9.2,
    vertical: "casino",
    marketLabel: "Plinko · high risk",
  },
];
