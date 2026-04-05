import Link from "next/link";
import { mockContracts } from "@/lib/mocks/contracts";

export default function HomePage() {
  const featured = mockContracts.slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-rh-text">
          Welcome back
        </h1>
        <p className="mt-1 text-sm text-rh-text-muted">
          Casino, sportsbook, and event markets — demo data only.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/casino"
          className="rounded-xl border border-rh-border bg-rh-bg-raised p-4 transition hover:border-rh-accent/40"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-rh-accent">Casino</p>
          <p className="mt-2 text-sm text-rh-text-muted">Originals & slots (stubs)</p>
        </Link>
        <Link
          href="/sports"
          className="rounded-xl border border-rh-border bg-rh-bg-raised p-4 transition hover:border-rh-accent/40"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-rh-accent">Sports</p>
          <p className="mt-2 text-sm text-rh-text-muted">Live & pre-match odds (mock)</p>
        </Link>
        <Link
          href="/events"
          className="rounded-xl border border-rh-border bg-rh-bg-raised p-4 transition hover:border-rh-accent/40"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-rh-accent">Events</p>
          <p className="mt-2 text-sm text-rh-text-muted">Binary contracts · Kalshi-style</p>
        </Link>
      </div>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-rh-text-muted">
          Featured event markets
        </h2>
        <ul className="mt-3 space-y-2">
          {featured.map((c) => (
            <li key={c.id}>
              <Link
                href={`/events/${c.id}`}
                className="flex items-center justify-between rounded-lg border border-rh-border bg-rh-bg-raised px-4 py-3 text-sm hover:border-rh-accent/40"
              >
                <span className="text-rh-text">{c.title}</span>
                <span className="font-mono text-rh-yes">{c.yesPriceCents}¢ Yes</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
