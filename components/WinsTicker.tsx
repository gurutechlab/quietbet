import { mockWinFeed } from "@/lib/mocks/wins";

function verticalLabel(v: (typeof mockWinFeed)[0]["vertical"]) {
  if (v === "events") return "Events";
  if (v === "sports") return "Sports";
  return "Casino";
}

export function WinsTicker() {
  const doubled = [...mockWinFeed, ...mockWinFeed];

  return (
    <div className="relative overflow-hidden border-b border-rh-border bg-rh-bg-raised py-2">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-rh-bg-raised to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-rh-bg-raised to-transparent" />
      <div className="flex whitespace-nowrap animate-rh-marquee font-mono text-xs text-rh-text-muted">
        {doubled.map((w, i) => (
          <span key={`${w.id}-${i}`} className="mx-8 inline-flex items-center gap-2">
            <span className="text-rh-accent">{w.user}</span>
            <span>
              won {w.amountUsd.toLocaleString(undefined, { style: "currency", currency: "USD" })}{" "}
              on
            </span>
            <span className="text-rh-text">{w.marketLabel}</span>
            <span className="rounded bg-rh-bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-rh-text-muted">
              {verticalLabel(w.vertical)}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
