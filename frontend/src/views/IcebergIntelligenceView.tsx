import { useMission } from "../context/MissionContext";
import { PolarMap } from "../components/map/PolarMap";
import { TriangleAlert } from "lucide-react";
import type { IcebergEntity } from "../types";

export function IcebergIntelligenceView() {
  const { icebergs, selectedIceberg, setSelectedIceberg } = useMission();

  return (
    <div
      style={{
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        minHeight: "100%",
      }}
    >
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <TriangleAlert size={20} color="var(--primary)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>ICEBERG INTELLIGENCE & TRACKING</h1>
            <span className="hud-badge" style={{ background: "rgba(247, 147, 26, 0.15)", color: "var(--primary)" }}>
              {icebergs.length} RADAR TARGETS
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Real-time multi-spectral SAR tracking, automated drift extrapolation, and uncertainty corridor modeling.
          </p>
        </div>

        <span className="hud-badge" style={{ background: "rgba(56, 189, 248, 0.15)", color: "var(--cyan)" }}>
          DEMO / SIMULATED TELEMETRY
        </span>
      </div>

      {/* Main Grid: Iceberg Table & Map (Top/Middle) + Detail Inspector */}
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 14, minHeight: "520px" }}>
        {/* Left: Iceberg Tracking Table */}
        <div
          className="hud-panel"
          style={{
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            overflowY: "auto",
          }}
        >
          <div className="hud-label">TRACKED ICEBERGS & BERGY FIELDS</div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, textAlign: "left" }}>
              <thead>
                <tr className="hud-label" style={{ borderBottom: "1px solid var(--border)" }}>
                  <th style={{ padding: "8px 6px" }}>ID / NAME</th>
                  <th style={{ padding: "8px 6px" }}>CLASS</th>
                  <th style={{ padding: "8px 6px" }}>SIZE</th>
                  <th style={{ padding: "8px 6px" }}>DRIFT</th>
                  <th style={{ padding: "8px 6px" }}>RISK LEVEL</th>
                  <th style={{ padding: "8px 6px" }}>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {icebergs.map((ib: IcebergEntity) => {
                  const isSelected = selectedIceberg?.id === ib.id;
                  const isCritical = ib.riskLevel === "CRITICAL";
                  const isHigh = ib.riskLevel === "HIGH";

                  return (
                    <tr
                      key={ib.id}
                      onClick={() => setSelectedIceberg(ib)}
                      style={{
                        background: isSelected
                          ? "rgba(247, 147, 26, 0.15)"
                          : "transparent",
                        borderBottom: "1px solid rgba(30, 41, 59, 0.4)",
                        cursor: "pointer",
                        transition: "background 0.15s ease",
                      }}
                    >
                      <td style={{ padding: "10px 6px", fontFamily: "var(--font-mono)", fontWeight: 700, color: "#FFFFFF" }}>
                        {ib.id}
                      </td>
                      <td style={{ padding: "10px 6px", fontSize: 11, color: "var(--muted)" }}>
                        {ib.classification}
                      </td>
                      <td style={{ padding: "10px 6px", fontFamily: "var(--font-mono)" }}>
                        {ib.sizeKm}
                      </td>
                      <td style={{ padding: "10px 6px", fontFamily: "var(--font-mono)", color: "var(--cyan)" }}>
                        {ib.driftSpeedKnots} kn @ {ib.driftHeading}°
                      </td>
                      <td style={{ padding: "10px 6px" }}>
                        <span
                          className="hud-badge"
                          style={{
                            background: isCritical
                              ? "rgba(239, 68, 68, 0.2)"
                              : isHigh
                              ? "rgba(247, 147, 26, 0.2)"
                              : "rgba(56, 189, 248, 0.15)",
                            color: isCritical
                              ? "#EF4444"
                              : isHigh
                              ? "var(--primary)"
                              : "var(--cyan)",
                            fontSize: 9,
                          }}
                        >
                          {ib.riskLevel}
                        </span>
                      </td>
                      <td style={{ padding: "10px 6px", fontSize: 10, fontFamily: "var(--font-mono)" }}>
                        {ib.status}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Selected Iceberg Intelligence Dossier */}
        {selectedIceberg ? (
          <div
            className="hud-panel"
            style={{
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              background: "rgba(15, 17, 21, 0.95)",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div className="hud-label" style={{ fontSize: 9, color: "var(--primary)" }}>
                  ICEBERG INTELLIGENCE DOSSIER
                </div>
                <div style={{ fontFamily: "var(--font-heading)", fontSize: 18, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                  {selectedIceberg.name}
                </div>
              </div>

              <span
                className="hud-badge"
                style={{
                  background: selectedIceberg.riskLevel === "CRITICAL" ? "rgba(239, 68, 68, 0.2)" : "rgba(247, 147, 26, 0.2)",
                  color: selectedIceberg.riskLevel === "CRITICAL" ? "#EF4444" : "var(--primary)",
                }}
              >
                {selectedIceberg.riskLevel} HAZARD
              </span>
            </div>

            {/* Geometry & Drift Metrics Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
              <div style={{ background: "rgba(30, 41, 59, 0.3)", padding: "8px 10px", borderRadius: 8 }}>
                <div className="hud-label" style={{ fontSize: 8 }}>CURRENT POSITION</div>
                <div className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                  {selectedIceberg.position.lat}
                </div>
                <div className="font-mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                  {selectedIceberg.position.lon}
                </div>
              </div>

              <div style={{ background: "rgba(30, 41, 59, 0.3)", padding: "8px 10px", borderRadius: 8 }}>
                <div className="hud-label" style={{ fontSize: 8 }}>DIMENSIONS</div>
                <div className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                  {selectedIceberg.sizeKm}
                </div>
                <div style={{ fontSize: 9, color: "var(--muted)" }}>
                  {selectedIceberg.classification}
                </div>
              </div>

              <div style={{ background: "rgba(30, 41, 59, 0.3)", padding: "8px 10px", borderRadius: 8 }}>
                <div className="hud-label" style={{ fontSize: 8 }}>DRIFT VELOCITY</div>
                <div className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--cyan)", marginTop: 2 }}>
                  {selectedIceberg.driftSpeedKnots} kn
                </div>
                <div style={{ fontSize: 9, color: "var(--muted)" }}>
                  HEADING {selectedIceberg.driftHeading}°
                </div>
              </div>
            </div>

            {/* Uncertainty Corridor & Route Interaction */}
            <div
              style={{
                background: "rgba(239, 68, 68, 0.08)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                borderRadius: 8,
                padding: "12px",
              }}
            >
              <div className="hud-label" style={{ color: "#EF4444", marginBottom: 6 }}>
                PREDICTED ROUTE INTERACTION ANALYSIS
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 11, fontFamily: "var(--font-mono)" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>UNCERTAINTY CORRIDOR ENVELOPE:</span>
                  <span style={{ color: "#FFFFFF", fontWeight: 700 }}>±{selectedIceberg.uncertaintyRadiusKm} km 95% CI</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>CLOSEST POINT OF APPROACH (CPA):</span>
                  <span style={{ color: "#EF4444", fontWeight: 700 }}>{selectedIceberg.closestApproachKm} km from Route C</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>PREDICTED INTERCEPT WINDOW:</span>
                  <span style={{ color: "var(--primary)", fontWeight: 700 }}>
                    {selectedIceberg.predictedInterceptHours ? `T+${selectedIceberg.predictedInterceptHours} Hours` : "NO INTERCEPT"}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--muted)" }}>RADAR REFLECTIVITY SIGNATURE:</span>
                  <span style={{ color: "var(--cyan)" }}>{selectedIceberg.radarReflectivity}</span>
                </div>
              </div>
            </div>

            {/* Small In-Dossier Map Preview */}
            <div
              style={{
                flex: 1,
                minHeight: "160px",
                position: "relative",
                borderRadius: 8,
                overflow: "hidden",
                border: "1px solid var(--border)",
              }}
            >
              <PolarMap />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
