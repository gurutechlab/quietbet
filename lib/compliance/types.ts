export type WagerVertical = "casino" | "sports" | "events";

export type ComplianceUserContext = {
  userId: string;
  emailVerified: boolean;
  idVerified: boolean;
  jurisdictionCode: string | null;
};

export type ComplianceResult =
  | { ok: true }
  | {
      ok: false;
      code:
        | "geo_blocked"
        | "kyc_required"
        | "responsible_gaming_hold"
        | "unknown";
      message: string;
    };

export interface ComplianceGate {
  assertCanWager(
    user: ComplianceUserContext,
    vertical: WagerVertical,
    stakeUsd: number,
  ): Promise<ComplianceResult>;
}
