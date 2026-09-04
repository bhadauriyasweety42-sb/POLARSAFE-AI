import { useMission } from "../../context/MissionContext";
import { Ship, Eye } from "lucide-react";

export function VesselSummaryCard() {
  const { vessel, setActivePage } = useMission();

  return (
    <div
      className="hud-panel"
      style={{
        padding: "14px",
        background: "rgba(15, 17, 21, 0.9)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Title & DEMO Tag */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <Ship size={15} color="var(--primary)" />
          <span className="hud-title" style={{ fontSize: 12 }}>
            RESEARCH VESSEL PROFILE
          </span>
        </div>
        <span
          className="hud-badge"
          style={{
            background: "rgba(247, 147, 26, 0.15)",
            color: "var(--primary)",
            border: "1px solid rgba(247, 147, 26, 0.3)",
            fontSize: 8,
          }}
        >
          DEMO VESSEL
        </span>
      </div>

      {/* Vessel Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(30, 41, 59, 0.3)",
          padding: "10px 12px",
          borderRadius: 8,
          border: "1px solid var(--border)",
        }}
      >
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>
            {vessel.name}
          </div>
          <div className="hud-label" style={{ fontSize: 9, color: "var(--cyan)", marginTop: 2 }}>
            {vessel.iceClass} · {vessel.callsign}
          </div>
        </div>

        <button
          onClick={() => setActivePage("VESSEL_INTELLIGENCE")}
          className="btn-secondary"
          style={{ padding: "4px 10px", fontSize: 9 }}
        >
          <Eye size={12} />
          <span>3D Twin</span>
        </button>
      </div>

      {/* Specifications Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 6,
          marginTop: 10,
          fontSize: 10,
          fontFamily: "var(--font-mono)",
        }}
      >
        <div style={{ background: "rgba(30, 41, 59, 0.2)", padding: "6px 8px", borderRadius: 6 }}>
          <div className="hud-label" style={{ fontSize: 8 }}>SPEED</div>
          <div style={{ color: "#FFFFFF", fontWeight: 600, marginTop: 2 }}>
            {vessel.currentSpeedKnots} kn / {vessel.maxSpeedKnots}
          </div>
        </div>

        <div style={{ background: "rgba(30, 41, 59, 0.2)", padding: "6px 8px", borderRadius: 6 }}>
          <div className="hud-label" style={{ fontSize: 8 }}>HEADING</div>
          <div style={{ color: "#FFFFFF", fontWeight: 600, marginTop: 2 }}>
            {vessel.currentHeading}° (SSW)
          </div>
        </div>

        <div style={{ background: "rgba(30, 41, 59, 0.2)", padding: "6px 8px", borderRadius: 6 }}>
          <div className="hud-label" style={{ fontSize: 8 }}>FUEL RESERVE</div>
          <div style={{ color: "#10B981", fontWeight: 600, marginTop: 2 }}>
            {vessel.fuelRemainingPct}% ({vessel.fuelCapacityTons} t)
          </div>
        </div>
      </div>

      {/* Mission Status Line */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 10,
          fontSize: 10,
          fontFamily: "var(--font-mono)",
          color: "var(--muted)",
          paddingTop: 8,
          borderTop: "1px solid rgba(30, 41, 59, 0.5)",
        }}
      >
        <span>MISSION STATUS:</span>
        <span style={{ color: "#10B981", fontWeight: 600 }}>● {vessel.missionStatus}</span>
      </div>
    </div>
  );
}
