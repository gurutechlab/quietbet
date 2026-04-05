import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderBookPanel } from "@/components/events/OrderBookPanel";
import { EventTradePanel } from "@/components/events/EventTradePanel";
import { getContractById, mockOrderBookFor } from "@/lib/mocks/contracts";
import { formatCentsAsUsd, formatProbability } from "@/lib/contracts/pricing";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const contract = getContractById(id);
  if (!contract) notFound();

  const book = mockOrderBookFor(contract.id);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link href="/events" className="text-xs text-rh-chart hover:underline">
        ← All events
      </Link>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1 space-y-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-rh-text-muted">
              {contract.category}
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-rh-text">{contract.title}</h1>
            <p className="mt-2 text-sm text-rh-text-muted">
              Closes {new Date(contract.closeTime).toLocaleString()} · Status{" "}
              <span className="text-rh-text">{contract.status}</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-rh-border bg-rh-bg-raised p-3">
              <p className="text-[10px] uppercase text-rh-text-muted">Yes</p>
              <p className="font-mono text-xl text-rh-yes">{formatCentsAsUsd(contract.yesPriceCents)}</p>
              <p className="text-xs text-rh-text-muted">{formatProbability(contract.yesPriceCents)} implied</p>
            </div>
            <div className="rounded-lg border border-rh-border bg-rh-bg-raised p-3">
              <p className="text-[10px] uppercase text-rh-text-muted">No</p>
              <p className="font-mono text-xl text-rh-no">{formatCentsAsUsd(contract.noPriceCents)}</p>
              <p className="text-xs text-rh-text-muted">{formatProbability(contract.noPriceCents)} implied</p>
            </div>
            <div className="rounded-lg border border-rh-border bg-rh-bg-raised p-3">
              <p className="text-[10px] uppercase text-rh-text-muted">Volume</p>
              <p className="font-mono text-lg text-rh-text">
                {contract.volumeUsd.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="rounded-lg border border-rh-border bg-rh-bg-raised p-3">
              <p className="text-[10px] uppercase text-rh-text-muted">Open interest</p>
              <p className="font-mono text-lg text-rh-text">
                {contract.openInterestUsd.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>
          <OrderBookPanel book={book} />
        </div>
        <div className="w-full shrink-0 lg:w-80">
          <EventTradePanel contract={contract} />
        </div>
      </div>
    </div>
  );
}
