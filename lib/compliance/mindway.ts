/**
 * Mindway AI (responsible gaming) seam.
 * Phase 1: document-only; plug behavioral signals + vendor API later.
 */
export type TiltSignal = {
  userId: string;
  reason: "loss_chase" | "velocity" | "cross_vertical_spike";
  score: number;
  observedAt: string;
};

export async function analyzeUserForTilt(
  userId: string,
): Promise<TiltSignal | null> {
  void userId;
  return null;
}
