import { useMission } from "../../context/MissionContext";
import { TriangleAlert, ArrowUpRight, Clock } from "lucide-react";

export function NextHazardCard() {
  const { nextHazard, setSelectedIceberg, setActivePage } = useMission();

  return (
    <div
      className="hud-panel"
      style={{
        padding: "14px",
        background: "rgba(15, 17, 21, 0.9)",
        border: "1px solid rgba(239, 68, 68, 0.4)",
        boxShadow: "0 0 16px rgba(239, 68, 68, 0.12)",
      }}
    >
      {/* Title & Risk Tag */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <TriangleAlert size={15} color="#EF4444" />
          <span className="hud-title" style={{ fontSize: 12, color: "#EF4444" }}>
            NEXT HAZARD
          </span>
        </div>
        <span
          className="hud-badge"
          style={{
            background: "rgba(239, 68, 68, 0.18)",
            color: "#EF4444",
            border: "1px solid rgba(239, 68, 68, 0.4)",
          }}
        >
          {nextHazard.riskLevel} RISK
        </span>
      </div>

      {/* Main Entity Readout */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 10,
          background: "rgba(30, 41, 59, 0.3)",
          padding: "10px 12px",
          borderRadius: 8,
          border: "1px solid var(--border)",
        }}
      >
        <div>
          <div className="font-mono" style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF" }}>
            {nextHazard.id}
          </div>
          <div className="hud-label" style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>
            {nextHazard.classification} · {nextHazard.sizeKm}
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div className="font-mono" style={{ fontSize: 15, fontWeight: 700, color: "#EF4444" }}>
            ~320 KM AHEAD
          </div>
          <div className="hud-label" style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>
            RANGE TO CORRIDOR
          </div>
        </div>
      </div>

      {/* Telemetry Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          marginTop: 10,
          fontSize: 11,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Clock size={12} color="var(--primary)" />
          <div>
            <div className="hud-label" style={{ fontSize: 8 }}>PREDICTED INTERSECTION</div>
            <div className="font-mono" style={{ color: "#FFFFFF", fontWeight: 600 }}>
              ~36h ({nextHazard.closestApproachKm} km CPA)
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <ArrowUpRight size={12} color="var(--cyan)" />
          <div>
            <div className="hud-label" style={{ fontSize: 8 }}>TRAJECTORY & DRIFT</div>
            <div className="font-mono" style={{ color: "#FFFFFF", fontWeight: 600 }}>
              {nextHazard.driftSpeedKnots} kn @ {nextHazard.driftHeading}° SW
            </div>
          </div>
        </div>
      </div>

      {/* Inspection Link */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
        <button
          onClick={() => {
            setSelectedIceberg(nextHazard);
            setActivePage("ICEBERG_INTELLIGENCE");
          }}
          style={{
            background: "none",
            border: "none",
            color: "var(--primary)",
            fontSize: 10,
            fontFamily: "var(--font-mono)",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          View Trajectory & Uncertainty Envelope →
        </button>
      </div>
    </div>
  );
}
