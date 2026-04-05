import type { ComplianceGate } from "@/lib/compliance/types";

/** Phase 1: always allows; replace with real checks before real money. */
export const stubComplianceGate: ComplianceGate = {
  async assertCanWager() {
    return { ok: true };
  },
};
