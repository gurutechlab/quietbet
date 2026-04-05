"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShellControl } from "@/components/shell/ShellControlContext";

function MenuGlyph({ active }: { active?: boolean }) {
  return (
    <span className={`flex flex-col gap-0.5 ${active ? "text-fb-neon" : "text-zinc-400"}`}>
      <span className="h-0.5 w-4 rounded-full bg-current" />
      <span className="h-0.5 w-4 rounded-full bg-current" />
      <span className="h-0.5 w-4 rounded-full bg-current" />
    </span>
  );
}

function CasinoGlyph({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className={active ? "text-fb-neon" : "text-zinc-400"}>
      <rect x="3" y="5" width="8" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="13" y="5" width="8" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function SportsGlyph({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className={active ? "text-fb-neon" : "text-zinc-400"}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 3c2 3 2 15 0 18M3 12h18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ChatGlyph({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className={active ? "text-fb-neon" : "text-zinc-400"}>
      <path
        d="M6 18l-2 2V6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H9l-3 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchGlyph({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className={active ? "text-fb-neon" : "text-zinc-400"}>
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const { openMenu, openChat } = useShellControl();

  const casinoActive = pathname.startsWith("/casino");
  const sportsActive = pathname.startsWith("/sports");
  const searchActive = pathname.startsWith("/search");

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-rh-border bg-[#070b14]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pt-1">
        <button
          type="button"
          onClick={openMenu}
          className="flex min-w-[56px] flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium text-zinc-500"
        >
          <MenuGlyph />
          Menu
        </button>

        <Link
          href="/casino"
          className={`flex min-w-[56px] flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium ${
            casinoActive ? "text-fb-neon" : "text-zinc-500"
          }`}
        >
          <CasinoGlyph active={casinoActive} />
          Casino
        </Link>

        <Link
          href="/sports"
          className={`flex min-w-[56px] flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium ${
            sportsActive ? "text-fb-neon" : "text-zinc-500"
          }`}
        >
          <SportsGlyph active={sportsActive} />
          Sports
        </Link>

        <button
          type="button"
          onClick={openChat}
          className="flex min-w-[56px] flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium text-zinc-500"
        >
          <ChatGlyph />
          Chat
        </button>

        <Link
          href="/search"
          className={`flex min-w-[56px] flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium ${
            searchActive ? "text-fb-neon" : "text-zinc-500"
          }`}
        >
          <SearchGlyph active={searchActive} />
          Search
        </Link>
      </div>
    </nav>
  );
}
