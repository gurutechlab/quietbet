"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/casino", label: "Casino" },
  { href: "/sports", label: "Sports" },
  { href: "/events", label: "Events" },
] as const;

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-rh-border bg-rh-bg-raised px-4">
      <Link href="/" className="font-semibold tracking-tight text-rh-text">
        Rainbet <span className="text-rh-text-muted">+</span>{" "}
        <span className="text-rh-accent">Horizon</span>
      </Link>
      <nav className="flex items-center gap-1 rounded-lg bg-rh-bg-surface p-1">
        {tabs.map((t) => {
          const active =
            t.href === "/events"
              ? pathname.startsWith("/events")
              : pathname.startsWith(t.href);
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`rounded-md px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                active
                  ? "bg-rh-bg-muted text-rh-accent shadow-sm"
                  : "text-rh-text-muted hover:text-rh-text"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
      <div className="hidden w-[180px] text-right text-xs text-rh-text-muted sm:block">
        Demo mode
      </div>
    </header>
  );
}
