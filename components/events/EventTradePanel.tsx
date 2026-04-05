"use client";

import { useState } from "react";
import type { Contract } from "@/lib/contracts/types";
import { formatCentsAsUsd } from "@/lib/contracts/pricing";

type Props = {
  contract: Contract;
};

export function EventTradePanel({ contract }: Props) {
  const [side, setSide] = useState<"yes" | "no">("yes");
  const [contracts, setContracts] = useState(10);
  const price = side === "yes" ? contract.yesPriceCents : contract.noPriceCents;
  const est = (contracts * price) / 100;

  function trade() {
    alert(
      `Mock ${side.toUpperCase()} × ${contracts} @ ${price}¢ (~${est.toFixed(2)} USD notional). No settlement.`,
    );
  }

  return (
    <div className="rounded-xl border border-rh-border bg-rh-bg-raised p-4">
      <h3 className="text-sm font-semibold text-rh-text">Trade (mock)</h3>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setSide("yes")}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold ${
            side === "yes" ? "bg-rh-yes/20 text-rh-yes ring-1 ring-rh-yes/50" : "bg-rh-bg-surface text-rh-text-muted"
          }`}
        >
          Buy Yes {formatCentsAsUsd(contract.yesPriceCents)}
        </button>
        <button
          type="button"
          onClick={() => setSide("no")}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold ${
            side === "no" ? "bg-rh-no/20 text-rh-no ring-1 ring-rh-no/50" : "bg-rh-bg-surface text-rh-text-muted"
          }`}
        >
          Buy No {formatCentsAsUsd(contract.noPriceCents)}
        </button>
      </div>
      <label className="mt-4 block text-xs font-medium text-rh-text-muted">
        Contracts
        <input
          type="number"
          min={1}
          max={9999}
          value={contracts}
          onChange={(e) => setContracts(Number(e.target.value) || 0)}
          className="mt-1 w-full rounded-lg border border-rh-border bg-rh-bg-surface px-3 py-2 font-mono text-sm text-rh-text"
        />
      </label>
      <p className="mt-2 font-mono text-xs text-rh-text-muted">
        Est. notional ~{est.toLocaleString(undefined, { style: "currency", currency: "USD" })}
      </p>
      <button
        type="button"
        onClick={trade}
        className="mt-4 w-full rounded-lg bg-rh-accent py-2.5 text-sm font-semibold text-rh-bg-base"
      >
        Place order (stub)
      </button>
    </div>
  );
}
