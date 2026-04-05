import type { OrderBookView } from "@/lib/contracts/types";
import { formatCentsAsUsd } from "@/lib/contracts/pricing";

type Props = {
  book: OrderBookView;
};

function SideTable({
  title,
  bids,
  asks,
}: {
  title: string;
  bids: OrderBookView["yes"]["bids"];
  asks: OrderBookView["yes"]["asks"];
}) {
  return (
    <div className="rounded-lg border border-rh-border bg-rh-bg-surface">
      <div className="border-b border-rh-border px-3 py-2 text-xs font-semibold uppercase tracking-wider text-rh-text-muted">
        {title}
      </div>
      <div className="grid grid-cols-2 gap-0 text-xs">
        <div className="border-r border-rh-border p-2">
          <p className="mb-1 text-[10px] uppercase text-rh-yes">Bids</p>
          <ul className="space-y-0.5 font-mono">
            {bids.map((l, i) => (
              <li key={`b-${i}`} className="flex justify-between gap-2 text-rh-text">
                <span>{formatCentsAsUsd(l.priceCents)}</span>
                <span className="text-rh-text-muted">{l.contracts}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-2">
          <p className="mb-1 text-[10px] uppercase text-rh-no">Asks</p>
          <ul className="space-y-0.5 font-mono">
            {asks.map((l, i) => (
              <li key={`a-${i}`} className="flex justify-between gap-2 text-rh-text">
                <span>{formatCentsAsUsd(l.priceCents)}</span>
                <span className="text-rh-text-muted">{l.contracts}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function OrderBookPanel({ book }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-rh-text">Order book (mock)</h3>
        <span className="font-mono text-[10px] text-rh-text-muted">
          {new Date(book.lastUpdated).toLocaleTimeString()}
        </span>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <SideTable title="Yes" bids={book.yes.bids} asks={book.yes.asks} />
        <SideTable title="No" bids={book.no.bids} asks={book.no.asks} />
      </div>
      <p className="text-[11px] text-rh-text-muted">
        Yes buyers match with No buyers at complementary prices. Settlement: winner $1.00, loser $0.00
        per contract.
      </p>
    </div>
  );
}
