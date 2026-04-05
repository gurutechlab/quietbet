export type EventCategory =
  | "politics"
  | "economics"
  | "entertainment"
  | "climate";

export type ContractStatus = "open" | "closed" | "resolved";

export type ContractOutcome = "yes" | "no" | null;

export type Contract = {
  id: string;
  title: string;
  category: EventCategory;
  closeTime: string;
  status: ContractStatus;
  outcome: ContractOutcome;
  /** Last traded / mid price for Yes, 1–99 cents */
  yesPriceCents: number;
  /** Derived: 100 - yesPriceCents for a balanced binary */
  noPriceCents: number;
  volumeUsd: number;
  openInterestUsd: number;
};

export type OrderBookLevel = {
  priceCents: number;
  contracts: number;
};

export type OrderBookSide = {
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
};

export type OrderBookView = {
  contractId: string;
  yes: OrderBookSide;
  no: OrderBookSide;
  lastUpdated: string;
};
