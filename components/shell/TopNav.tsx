"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FastbetLogo } from "@/components/shell/FastbetLogo";

const tabs = [
  { href: "/casino", label: "Casino" },
  { href: "/sports", label: "Sports" },
  { href: "/events", label: "Events" },
] as const;

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 shrink-0 border-b border-rh-border bg-rh-bg-raised/95 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-4">
        <FastbetLogo />

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-rh-bg-surface text-rh-text ring-1 ring-rh-border"
            aria-label="Promotions"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-rh-text-muted">
              <path
                d="M12 8v13M12 8a4 4 0 100-8 4 4 0 000 8zM4 12h4l2 8h4l2-8h4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <span className="text-sm font-medium text-rh-text-muted">Login</span>
          <button
            type="button"
            className="rounded-lg bg-fb-blue-cta px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-fb-blue-cta/25"
          >
            Register
          </button>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <span className="font-mono text-sm text-fb-neon">$0.36</span>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-fb-neon/20 text-fb-neon ring-1 ring-fb-neon/40"
            aria-label="Add funds"
          >
            +
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-rh-border/80 bg-rh-bg-base/80 px-3 py-2 sm:block">
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-1 rounded-xl bg-rh-bg-surface p-1 ring-1 ring-rh-border">
          {tabs.map((t) => {
            const active =
              t.href === "/events"
                ? pathname.startsWith("/events")
                : pathname.startsWith(t.href);
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`rounded-lg px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  active
                    ? "bg-fb-purple/25 text-fb-neon ring-1 ring-fb-purple/40"
                    : "text-rh-text-muted hover:text-rh-text"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
