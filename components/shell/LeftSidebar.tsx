"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { EventCategory } from "@/lib/contracts/types";

const universal = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/events", label: "Events", icon: "◉" },
  { href: "/search", label: "Search", icon: "⌕" },
  { href: "/wallet", label: "Wallet", icon: "◈" },
  { href: "/vip", label: "VIP Progress", icon: "★" },
] as const;

const races = ["Daily", "Weekly", "Monthly"] as const;

const eventCategories: { id: EventCategory; label: string }[] = [
  { id: "politics", label: "Politics" },
  { id: "economics", label: "Economics" },
  { id: "entertainment", label: "Entertainment" },
  { id: "climate", label: "Climate" },
];

function NavLink({
  href,
  label,
  icon,
  active,
}: {
  href: string;
  label: string;
  icon: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
        active
          ? "bg-rh-bg-muted text-rh-accent"
          : "text-rh-text-muted hover:bg-rh-bg-surface hover:text-rh-text"
      }`}
    >
      <span className="w-5 text-center opacity-80">{icon}</span>
      {label}
    </Link>
  );
}

function LeftSidebarContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") as EventCategory | null;
  const showEvents = pathname.startsWith("/events");

  return (
    <aside className="flex h-full w-[240px] shrink-0 flex-col border-r border-rh-border bg-rh-bg-raised">
      <div className="flex-1 overflow-y-auto p-3">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-rh-text-muted">
          Menu
        </p>
        <nav className="flex flex-col gap-0.5">
          {universal.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              icon={item.icon}
              active={
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/events"
                    ? pathname.startsWith("/events")
                    : pathname.startsWith(item.href)
              }
            />
          ))}
        </nav>

        <div className="mt-4 rounded-lg border border-rh-border bg-rh-bg-surface p-3">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-rh-text-muted">
            Wallet (mock)
          </p>
          <p className="mt-1 font-mono text-lg text-rh-text">$1,240.00</p>
          <p className="mt-0.5 font-mono text-xs text-rh-text-muted">0.42 ETH · 120 USDC</p>
        </div>

        {showEvents ? (
          <>
            <p className="mb-2 mt-6 px-3 text-[10px] font-semibold uppercase tracking-wider text-rh-text-muted">
              Events categories
            </p>
            <nav className="flex flex-col gap-0.5">
              <Link
                href="/events"
                className={`rounded-lg px-3 py-2 text-sm ${
                  !category
                    ? "bg-rh-bg-muted text-rh-accent"
                    : "text-rh-text-muted hover:bg-rh-bg-surface hover:text-rh-text"
                }`}
              >
                All markets
              </Link>
              {eventCategories.map((c) => (
                <Link
                  key={c.id}
                  href={`/events?category=${c.id}`}
                  className={`rounded-lg px-3 py-2 text-sm ${
                    category === c.id
                      ? "bg-rh-bg-muted text-rh-accent"
                      : "text-rh-text-muted hover:bg-rh-bg-surface hover:text-rh-text"
                  }`}
                >
                  {c.label}
                </Link>
              ))}
            </nav>
          </>
        ) : null}

        <p className="mb-2 mt-6 px-3 text-[10px] font-semibold uppercase tracking-wider text-rh-text-muted">
          Race leaderboards
        </p>
        <div className="flex gap-1 px-1">
          {races.map((r) => (
            <button
              key={r}
              type="button"
              className="flex-1 rounded-md border border-rh-border bg-rh-bg-surface py-1.5 text-[10px] font-medium uppercase tracking-wide text-rh-text-muted hover:border-rh-accent/40 hover:text-rh-text"
            >
              {r}
            </button>
          ))}
        </div>
        <ol className="mt-2 space-y-1 px-2 text-xs text-rh-text-muted">
          <li className="flex justify-between">
            <span>1. Kai</span>
            <span className="font-mono text-rh-accent">$42k</span>
          </li>
          <li className="flex justify-between">
            <span>2. Mira</span>
            <span className="font-mono">$38k</span>
          </li>
          <li className="flex justify-between">
            <span>3. Nova</span>
            <span className="font-mono">$31k</span>
          </li>
        </ol>
      </div>
    </aside>
  );
}

function LeftSidebarFallback() {
  return (
    <aside className="flex h-full w-[240px] shrink-0 flex-col border-r border-rh-border bg-rh-bg-raised">
      <div className="p-3 text-xs text-rh-text-muted">Loading…</div>
    </aside>
  );
}

export function LeftSidebar() {
  return (
    <Suspense fallback={<LeftSidebarFallback />}>
      <LeftSidebarContent />
    </Suspense>
  );
}
