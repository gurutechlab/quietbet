"use client";

import { useState } from "react";
import { TopNav } from "@/components/shell/TopNav";
import { LeftSidebar } from "@/components/shell/LeftSidebar";
import { RightChat } from "@/components/shell/RightChat";
import { WinsTicker } from "@/components/WinsTicker";

type Props = {
  children: React.ReactNode;
};

export function AppShell({ children }: Props) {
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden">
      <TopNav />
      <WinsTicker />
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Desktop left */}
        <div className="hidden h-full lg:block">
          <LeftSidebar />
        </div>

        {/* Mobile left drawer */}
        {leftOpen ? (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <button
              type="button"
              aria-label="Close menu"
              className="min-w-0 flex-1 bg-black/60"
              onClick={() => setLeftOpen(false)}
            />
            <div className="h-full w-[min(280px,85vw)] shadow-xl">
              <LeftSidebar />
            </div>
          </div>
        ) : null}

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex border-b border-rh-border bg-rh-bg-raised px-2 py-2 lg:hidden">
            <button
              type="button"
              onClick={() => {
                setRightOpen(false);
                setLeftOpen(true);
              }}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-rh-text-muted hover:bg-rh-bg-surface hover:text-rh-text"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => {
                setLeftOpen(false);
                setRightOpen(true);
              }}
              className="ml-auto rounded-md px-3 py-1.5 text-xs font-medium text-rh-text-muted hover:bg-rh-bg-surface hover:text-rh-text"
            >
              Chat
            </button>
          </div>
          <main className="min-h-0 flex-1 overflow-y-auto bg-rh-bg-base p-4 lg:p-6">
            {children}
          </main>
        </div>

        {/* Desktop right */}
        <div className="hidden h-full lg:block">
          <RightChat />
        </div>

        {/* Mobile right drawer */}
        {rightOpen ? (
          <div className="fixed inset-0 z-40 flex justify-end lg:hidden">
            <button
              type="button"
              aria-label="Close chat"
              className="min-w-0 flex-1 bg-black/60"
              onClick={() => setRightOpen(false)}
            />
            <div className="h-full w-[min(320px,100vw)] border-l border-rh-border shadow-xl">
              <RightChat />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
