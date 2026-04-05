import type { Contract } from "./types";

const clampCents = (n: number) => Math.min(99, Math.max(1, Math.round(n)));

/** Implied probability 0–1 from Yes price in cents */
export function impliedProbabilityYes(yesPriceCents: number): number {
  return clampCents(yesPriceCents) / 100;
}

export function formatCentsAsUsd(cents: number): string {
  const v = clampCents(cents) / 100;
  return v.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

export function formatProbability(yesPriceCents: number): string {
  return `${clampCents(yesPriceCents)}%`;
}

/** Keep Yes/No mid prices complementary for display */
export function withDerivedNoPrice(
  partial: Pick<Contract, "yesPriceCents">,
): { yesPriceCents: number; noPriceCents: number } {
  const yes = clampCents(partial.yesPriceCents);
  return { yesPriceCents: yes, noPriceCents: 100 - yes };
}
