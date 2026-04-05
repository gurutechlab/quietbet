import type { ChatMessage } from "@/lib/mocks/chatTypes";

export type { ChatMessage } from "@/lib/mocks/chatTypes";

export const initialChatMessages: ChatMessage[] = [
  {
    kind: "text",
    id: "m1",
    user: "Nova",
    text: "Fed contract looks rich at 65¢ — thoughts?",
    at: new Date(Date.now() - 120000).toISOString(),
  },
  {
    kind: "tip",
    id: "m2",
    user: "Kai",
    toUser: "Nova",
    amountUsd: 1,
    at: new Date(Date.now() - 90000).toISOString(),
  },
  {
    kind: "betShare",
    id: "m3",
    user: "Mira",
    slip: {
      id: "slip-1",
      vertical: "events",
      label: "Yes · Will the Fed raise rates in May?",
      stakeUsd: 25,
      entryCents: 65,
    },
    at: new Date(Date.now() - 60000).toISOString(),
  },
  {
    kind: "text",
    id: "m4",
    user: "Enzo",
    text: "Rocket on crash felt clean today — cashed 2.4x",
    at: new Date(Date.now() - 30000).toISOString(),
  },
];
