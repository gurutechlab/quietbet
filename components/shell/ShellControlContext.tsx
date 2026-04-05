"use client";

import { createContext, useContext } from "react";

type ShellControl = {
  openMenu: () => void;
  openChat: () => void;
};

const ShellControlContext = createContext<ShellControl | null>(null);

export function ShellControlProvider({
  value,
  children,
}: {
  value: ShellControl;
  children: React.ReactNode;
}) {
  return (
    <ShellControlContext.Provider value={value}>
      {children}
    </ShellControlContext.Provider>
  );
}

export function useShellControl(): ShellControl {
  const ctx = useContext(ShellControlContext);
  if (!ctx) {
    return { openMenu: () => {}, openChat: () => {} };
  }
  return ctx;
}
