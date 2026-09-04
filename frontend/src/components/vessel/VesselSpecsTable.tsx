import { useMission } from "../../context/MissionContext";
import { Sliders } from "lucide-react";

export function VesselSpecsTable() {
  const { vessel, allVessels, setVesselId } = useMission();

  const specs = [
    { label: "OVERALL LENGTH (LOA)", value: `${vessel.lengthM} m` },
    { label: "BEAM (WIDTH)", value: `${vessel.beamM} m` },
    { label: "MAX DRAFT", value: `${vessel.draftM} m` },
    { label: "DISPLACEMENT", value: `${vessel.displacementTons.toLocaleString()} t` },
    { label: "CRUISING SPEED", value: `${vessel.cruisingSpeedKnots} kn` },
    { label: "MAXIMUM SPEED", value: `${vessel.maxSpeedKnots} kn` },
    { label: "ICEBREAKING CAPABILITY", value: vessel.iceCapabilityMeters },
    { label: "FUEL CAPACITY", value: `${vessel.fuelCapacityTons} MT (MGO)` },
    { label: "ENDURANCE", value: `${vessel.enduranceDays} Days` },
    { label: "CREW COMPLEMENT", value: `${vessel.crewCapacity} Personnel` },
    { label: "SCIENTIFIC BERTHS", value: `${vessel.researchBerths} Researchers` },
    { label: "ALLOWABLE SEA-ICE", value: `${vessel.allowableIceConcentrationPct}% Concentration` },
  ];

  return (
    <div
      className="hud-panel"
      style={{
        padding: "16px",
        background: "rgba(15, 17, 21, 0.92)",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {/* Vessel Switcher Cards */}
      <div>
        <div className="hud-label" style={{ marginBottom: 8 }}>
          SELECT RESEARCH VESSEL (VESSEL-AWARE CONSTRAINT TESTING)
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {allVessels.map((v) => {
            const isSelected = v.id === vessel.id;
            return (
              <button
                key={v.id}
                onClick={() => setVesselId(v.id)}
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: isSelected
                    ? "linear-gradient(135deg, rgba(247, 147, 26, 0.18) 0%, rgba(15, 17, 21, 0.9) 100%)"
                    : "rgba(30, 41, 59, 0.3)",
                  border: isSelected ? "1px solid var(--primary)" : "1px solid var(--border)",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: 13,
                      fontWeight: 700,
                      color: isSelected ? "var(--primary)" : "#FFFFFF",
                    }}
                  >
                    {v.name}
                  </span>
                  <span className="hud-badge" style={{ fontSize: 8 }}>
                    {v.isDemo ? "DEMO" : "ACTIVE"}
                  </span>
                </div>
                <div className="hud-label" style={{ fontSize: 9, color: isSelected ? "var(--foreground)" : "var(--muted)", marginTop: 2 }}>
                  {v.iceClass}
                </div>
                <div className="font-mono" style={{ fontSize: 9, color: "var(--cyan)", marginTop: 4 }}>
                  Max Ice: {v.allowableIceConcentrationPct}%
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vessel Aware Explanation Alert */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "rgba(56, 189, 248, 0.08)",
          border: "1px solid rgba(56, 189, 248, 0.25)",
          borderRadius: 8,
          padding: "8px 12px",
          fontSize: 11,
          color: "#E2E8F0",
        }}
      >
        <Sliders size={15} color="var(--cyan)" style={{ flexShrink: 0 }} />
        <span>
          <strong>Vessel-Aware Decision Support:</strong> Changing vessels alters allowable ice concentration envelopes, adjusting route safety metrics dynamically.
        </span>
      </div>

      {/* Specifications Table */}
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span className="hud-label">TECHNICAL SPECIFICATION PROFILE</span>
          <span className="hud-badge" style={{ fontSize: 8, background: "rgba(30, 41, 59, 0.5)", color: "var(--muted)" }}>
            DEMO SPECIFICATION
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 14px", fontSize: 11, fontFamily: "var(--font-mono)" }}>
          {specs.map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "6px 8px",
                borderRadius: 4,
                background: "rgba(30, 41, 59, 0.2)",
                borderBottom: "1px solid rgba(30, 41, 59, 0.4)",
              }}
            >
              <span className="hud-label" style={{ fontSize: 9 }}>{item.label}:</span>
              <span style={{ color: "#FFFFFF", fontWeight: 600 }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
