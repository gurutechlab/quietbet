import Link from "next/link";
import type { Contract } from "@/lib/contracts/types";
import { formatCentsAsUsd, formatProbability } from "@/lib/contracts/pricing";

type Props = {
  contracts: Contract[];
};

function categoryLabel(c: Contract["category"]) {
  return c.charAt(0).toUpperCase() + c.slice(1);
}

export function EventsTable({ contracts }: Props) {
  if (contracts.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-rh-border p-8 text-center text-sm text-rh-text-muted">
        No markets in this category.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-rh-border bg-rh-bg-raised">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-rh-border bg-rh-bg-surface text-[10px] font-semibold uppercase tracking-wider text-rh-text-muted">
          <tr>
            <th className="px-4 py-3">Market</th>
            <th className="hidden px-4 py-3 sm:table-cell">Category</th>
            <th className="px-4 py-3 text-right">Yes</th>
            <th className="px-4 py-3 text-right">No</th>
            <th className="hidden px-4 py-3 text-right md:table-cell">Volume</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rh-border">
          {contracts.map((c) => (
            <tr key={c.id} className="hover:bg-rh-bg-surface/80">
              <td className="px-4 py-3">
                <Link href={`/events/${c.id}`} className="font-medium text-rh-text hover:text-rh-accent">
                  {c.title}
                </Link>
                <p className="mt-0.5 font-mono text-[11px] text-rh-text-muted">
                  Closes {new Date(c.closeTime).toLocaleDateString()}
                </p>
              </td>
              <td className="hidden px-4 py-3 text-rh-text-muted sm:table-cell">
                {categoryLabel(c.category)}
              </td>
              <td className="px-4 py-3 text-right">
                <span className="font-mono text-rh-yes">{formatCentsAsUsd(c.yesPriceCents)}</span>
                <span className="ml-2 text-[11px] text-rh-text-muted">
                  {formatProbability(c.yesPriceCents)}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <span className="font-mono text-rh-no">{formatCentsAsUsd(c.noPriceCents)}</span>
                <span className="ml-2 text-[11px] text-rh-text-muted">
                  {formatProbability(c.noPriceCents)}
                </span>
              </td>
              <td className="hidden px-4 py-3 text-right font-mono text-rh-text-muted md:table-cell">
                {c.volumeUsd.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
