export type BetSlipPreview = {
  id: string;
  vertical: "events" | "sports" | "casino";
  label: string;
  stakeUsd: number;
  /** For events: entry in cents; optional for others */
  entryCents?: number;
};

export type ChatMessage =
  | {
      kind: "text";
      id: string;
      user: string;
      text: string;
      at: string;
    }
  | {
      kind: "tip";
      id: string;
      user: string;
      toUser: string;
      amountUsd: number;
      at: string;
    }
  | {
      kind: "betShare";
      id: string;
      user: string;
      slip: BetSlipPreview;
      at: string;
    };
