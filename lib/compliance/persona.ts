/**
 * Persona (or similar) IDV seam — webhooks + inquiry status.
 * Phase 1: stub types only.
 */
export type PersonaInquiryStatus = "pending" | "completed" | "failed";

export type PersonaWebhookPayload = {
  inquiryId: string;
  status: PersonaInquiryStatus;
  userId: string;
};

export function parsePersonaWebhook(
  body: unknown,
): PersonaWebhookPayload | null {
  void body;
  return null;
}
