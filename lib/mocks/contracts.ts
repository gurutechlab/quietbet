import type { Contract, OrderBookLevel, OrderBookView } from "@/lib/contracts/types";
import { withDerivedNoPrice } from "@/lib/contracts/pricing";

function c(
  id: string,
  title: string,
  category: Contract["category"],
  yes: number,
  status: Contract["status"] = "open",
  outcome: Contract["outcome"] = null,
): Contract {
  const { yesPriceCents, noPriceCents } = withDerivedNoPrice({ yesPriceCents: yes });
  return {
    id,
    title,
    category,
    closeTime: new Date(Date.now() + 86400000 * 14).toISOString(),
    status,
    outcome,
    yesPriceCents,
    noPriceCents,
    volumeUsd: Math.round(50000 + Math.random() * 400000),
    openInterestUsd: Math.round(20000 + Math.random() * 150000),
  };
}

export const mockContracts: Contract[] = [
  c("evt-fed-may", "Will the Fed raise rates in May?", "economics", 65),
  c("evt-oscars", "Will Film X win Best Picture?", "entertainment", 42),
  c("evt-nyc-mayor", "Will Candidate A win NYC mayoral primary?", "politics", 58),
  c("evt-carbon-2030", "Will US net emissions fall 50% by 2030 vs 2005?", "climate", 33),
  c("evt-gdp-q3", "Will Q3 GDP growth exceed 2.5% annualized?", "economics", 71),
  c("evt-hurricane", "Will Atlantic hurricane season exceed 18 named storms?", "climate", 55),
  c("evt-streamer", "Will Streamer Y hit 10M subs this quarter?", "entertainment", 24),
  c("evt-tariff", "Will new tariff bill pass both chambers in 2026?", "politics", 49),
];

export function getContractById(id: string): Contract | undefined {
  return mockContracts.find((x) => x.id === id);
}

export function mockOrderBookFor(contractId: string): OrderBookView {
  const base = 50 + (contractId.length % 30);
  const mk = (offset: number): OrderBookLevel[] =>
    [0, 1, 2, 3].map((i) => ({
      priceCents: clamp(base + offset - i * 2),
      contracts: Math.round(200 + Math.random() * 1800),
    }));

  function clamp(n: number) {
    return Math.min(99, Math.max(1, n));
  }

  return {
    contractId,
    yes: { bids: mk(2), asks: mk(-2) },
    no: { bids: mk(-1), asks: mk(1) },
    lastUpdated: new Date().toISOString(),
  };
}
