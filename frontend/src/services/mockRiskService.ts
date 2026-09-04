import type { RiskAssessment } from "../types";

export const INITIAL_RISK: RiskAssessment = {
  overallScore: 18,
  overallLevel: "LOW",
  seaIceRisk: 24,
  icebergRisk: 16,
  weatherRisk: 14,
  oceanCurrentRisk: 12,
  vesselConstraintRisk: 15,
  explanation:
    "Composite risk along Route C is LOW (18/100). Current 72% sea-ice concentration is well within RV IndARC's Polar Class PC4 limit (75%). Iceberg ICE-042 drift path remains 28 km clear of active corridor.",
  lastCalculated: "2026-09-04 12:00:14 UTC",
};

export const SEVERE_RISK: RiskAssessment = {
  overallScore: 82,
  overallLevel: "HIGH",
  seaIceRisk: 86,
  icebergRisk: 92,
  weatherRisk: 58,
  oceanCurrentRisk: 44,
  vesselConstraintRisk: 80,
  explanation:
    "Composite risk along original Route C spiked to CRITICAL/HIGH (82/100). Severe pack ice compression (91%) exceeds safe PC4 operating envelopes. Iceberg ICE-042 projected intercept window in ~36h.",
  lastCalculated: "2026-09-04 12:26:02 UTC",
};

export const RECALCULATED_RISK: RiskAssessment = {
  overallScore: 22,
  overallLevel: "LOW",
  seaIceRisk: 28,
  icebergRisk: 18,
  weatherRisk: 20,
  oceanCurrentRisk: 15,
  vesselConstraintRisk: 19,
  explanation:
    "Route C-Opt restores navigation safety (22/100 LOW). Dynamic diversion bypasses ICE-042's 8.5km uncertainty corridor and transits open water lead in Bismarck Strait.",
  lastCalculated: "2026-09-04 12:27:18 UTC",
};

export const mockRiskService = {
  getRiskAssessment: async (state: "INITIAL" | "SEVERE" | "REROUTED" = "INITIAL"): Promise<RiskAssessment> => {
    if (state === "SEVERE") return { ...SEVERE_RISK };
    if (state === "REROUTED") return { ...RECALCULATED_RISK };
    return { ...INITIAL_RISK };
  },
};
