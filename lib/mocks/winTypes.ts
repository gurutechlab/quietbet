export type WinFeedItem = {
  id: string;
  user: string;
  amountUsd: number;
  vertical: "events" | "sports" | "casino";
  marketLabel: string;
};
