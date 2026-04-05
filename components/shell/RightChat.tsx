"use client";

import { useMemo, useState } from "react";
import { BetSlipCard } from "@/components/shell/BetSlipCard";
import { initialChatMessages } from "@/lib/mocks/chat";
import type { ChatMessage } from "@/lib/mocks/chatTypes";
import type { BetSlipPreview } from "@/lib/mocks/chatTypes";

const TIP_PRESETS = [0.1, 0.25, 0.5, 1, 2, 5] as const;

function MessageRow({ m }: { m: ChatMessage }) {
  const time = new Date(m.at).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (m.kind === "text") {
    return (
      <div className="rounded-lg border border-rh-border/60 bg-rh-bg-surface px-3 py-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-rh-accent">{m.user}</span>
          <span className="text-[10px] text-rh-text-muted">{time}</span>
        </div>
        <p className="mt-1 text-sm text-rh-text">{m.text}</p>
      </div>
    );
  }

  if (m.kind === "tip") {
    return (
      <div className="rounded-lg border border-rh-accent/30 bg-rh-bg-surface px-3 py-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-rh-chart">{m.user}</span>
          <span className="text-[10px] text-rh-text-muted">{time}</span>
        </div>
        <p className="mt-1 text-sm text-rh-text">
          tipped{" "}
          <span className="font-mono text-rh-accent">
            {m.amountUsd.toLocaleString(undefined, { style: "currency", currency: "USD" })}
          </span>{" "}
          to <span className="font-medium">{m.toUser}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2 rounded-lg border border-rh-border bg-rh-bg-surface px-3 py-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-rh-accent">{m.user}</span>
        <span className="text-[10px] text-rh-text-muted">{time}</span>
      </div>
      <p className="text-xs text-rh-text-muted">Shared a bet</p>
      <BetSlipCard slip={m.slip} onOpen={() => {}} />
    </div>
  );
}

let idCounter = 100;

export function RightChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [text, setText] = useState("");
  const [tipTo, setTipTo] = useState("Nova");
  const [selectedTip, setSelectedTip] = useState<number>(1);

  const canSend = text.trim().length > 0;

  const shareSlip = useMemo<BetSlipPreview>(
    () => ({
      id: `slip-local-${idCounter}`,
      vertical: "events",
      label: "Yes · Will the Fed raise rates in May?",
      stakeUsd: 10,
      entryCents: 65,
    }),
    [],
  );

  function pushMessage(m: ChatMessage) {
    setMessages((prev) => [...prev, m]);
  }

  function sendText() {
    if (!canSend) return;
    pushMessage({
      kind: "text",
      id: `m-${++idCounter}`,
      user: "You",
      text: text.trim(),
      at: new Date().toISOString(),
    });
    setText("");
  }

  function sendTip() {
    if (selectedTip < 0.1 || selectedTip > 5) return;
    pushMessage({
      kind: "tip",
      id: `m-${++idCounter}`,
      user: "You",
      toUser: tipTo.trim() || "Nova",
      amountUsd: selectedTip,
      at: new Date().toISOString(),
    });
  }

  function shareBet() {
    pushMessage({
      kind: "betShare",
      id: `m-${++idCounter}`,
      user: "You",
      slip: { ...shareSlip, id: `slip-${idCounter}` },
      at: new Date().toISOString(),
    });
  }

  return (
    <aside className="flex h-full w-[320px] shrink-0 flex-col border-l border-rh-border bg-rh-bg-raised">
      <div className="border-b border-rh-border px-3 py-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-rh-text-muted">
          Fastbet · Global chat
        </p>
        <p className="text-[11px] text-rh-text-muted">Mock real-time · tips $0.10–$5.00</p>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {messages.map((m) => (
          <MessageRow key={m.id} m={m} />
        ))}
      </div>
      <div className="border-t border-rh-border p-3 space-y-3">
        <div className="flex flex-wrap gap-1">
          {TIP_PRESETS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setSelectedTip(amt)}
              className={`rounded-md border px-2 py-1 font-mono text-[11px] ${
                selectedTip === amt
                  ? "border-rh-accent bg-rh-bg-muted text-rh-accent"
                  : "border-rh-border text-rh-text-muted hover:text-rh-text"
              }`}
            >
              ${amt.toFixed(2)}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={tipTo}
            onChange={(e) => setTipTo(e.target.value)}
            placeholder="Tip to @user"
            className="flex-1 rounded-md border border-rh-border bg-rh-bg-surface px-2 py-1.5 text-xs text-rh-text placeholder:text-rh-text-muted"
          />
          <button
            type="button"
            onClick={sendTip}
            className="rounded-md bg-rh-accent/20 px-3 py-1.5 text-xs font-semibold text-rh-accent hover:bg-rh-accent/30"
          >
            Tip
          </button>
        </div>
        <button
          type="button"
          onClick={shareBet}
          className="w-full rounded-md border border-rh-chart/40 bg-rh-bg-surface py-2 text-xs font-semibold text-rh-chart hover:bg-rh-bg-muted"
        >
          Share my bet
        </button>
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendText()}
            placeholder="Message…"
            className="flex-1 rounded-md border border-rh-border bg-rh-bg-surface px-2 py-2 text-sm text-rh-text placeholder:text-rh-text-muted"
          />
          <button
            type="button"
            disabled={!canSend}
            onClick={sendText}
            className="rounded-md bg-rh-accent px-3 py-2 text-sm font-semibold text-rh-bg-base disabled:opacity-40"
          >
            Send
          </button>
        </div>
      </div>
    </aside>
  );
}
