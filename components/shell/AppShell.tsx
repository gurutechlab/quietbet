"use client";

import { useCallback, useMemo, useState } from "react";
import { TopNav } from "@/components/shell/TopNav";
import { LeftSidebar } from "@/components/shell/LeftSidebar";
import { RightChat } from "@/components/shell/RightChat";
import { WinsTicker } from "@/components/WinsTicker";
import { BottomNav } from "@/components/shell/BottomNav";
import { ShellControlProvider } from "@/components/shell/ShellControlContext";

type Props = {
  children: React.ReactNode;
};

export function AppShell({ children }: Props) {
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);

  const openMenu = useCallback(() => {
    setRightOpen(false);
    setLeftOpen(true);
  }, []);

  const openChat = useCallback(() => {
    setLeftOpen(false);
    setRightOpen(true);
  }, []);

  const shellControl = useMemo(
    () => ({ openMenu, openChat }),
    [openMenu, openChat],
  );

  return (
    <ShellControlProvider value={shellControl}>
      <div className="flex h-[100dvh] flex-col overflow-hidden">
        <TopNav />
        <div className="hidden lg:block">
          <WinsTicker />
        </div>
        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <div className="hidden h-full lg:block">
            <LeftSidebar />
          </div>

          {leftOpen ? (
            <div className="fixed inset-0 z-40 flex lg:hidden">
              <button
                type="button"
                aria-label="Close menu"
                className="min-w-0 flex-1 bg-black/70"
                onClick={() => setLeftOpen(false)}
              />
              <div className="h-full w-[min(280px,85vw)] shadow-2xl shadow-black/50">
                <LeftSidebar />
              </div>
            </div>
          ) : null}

          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <main className="min-h-0 flex-1 overflow-y-auto bg-rh-bg-base pb-nav-mobile lg:pb-0 lg:p-6 p-4">
              {children}
            </main>
          </div>

          <div className="hidden h-full lg:block">
            <RightChat />
          </div>

          {rightOpen ? (
            <div className="fixed inset-0 z-40 flex justify-end lg:hidden">
              <button
                type="button"
                aria-label="Close chat"
                className="min-w-0 flex-1 bg-black/70"
                onClick={() => setRightOpen(false)}
              />
              <div className="h-full w-[min(320px,100vw)] border-l border-rh-border shadow-2xl">
                <RightChat />
              </div>
            </div>
          ) : null}
        </div>
        <BottomNav />
      </div>
    </ShellControlProvider>
  );
}
