/**
 * GeoComply integration seam (client SDK + server verification).
 * Phase 1: no network calls. Implement token verify + jurisdiction mapping later.
 */
export type GeoComplyVerification = {
  token: string;
  jurisdictionCode: string;
  passedAt: string;
};

export async function verifyGeoComplyToken(
  token: string,
): Promise<GeoComplyVerification | null> {
  void token;
  return null;
}
