import type { BetSlipPreview } from "@/lib/mocks/chatTypes";
import { formatCentsAsUsd } from "@/lib/contracts/pricing";

type Props = {
  slip: BetSlipPreview;
  onOpen?: () => void;
};

export function BetSlipCard({ slip, onOpen }: Props) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full rounded-lg border border-rh-border bg-rh-bg-surface p-3 text-left transition hover:border-rh-accent/50 hover:bg-rh-bg-muted"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-rh-accent">
          {slip.vertical}
        </span>
        <span className="font-mono text-xs text-rh-text-muted">
          {slip.stakeUsd.toLocaleString(undefined, { style: "currency", currency: "USD" })}
        </span>
      </div>
      <p className="mt-1 text-sm text-rh-text">{slip.label}</p>
      {typeof slip.entryCents === "number" ? (
        <p className="mt-1 font-mono text-xs text-rh-text-muted">
          Entry {formatCentsAsUsd(slip.entryCents)}
        </p>
      ) : null}
      <p className="mt-2 text-[11px] text-rh-chart">Open slip (mock)</p>
    </button>
  );
}
