import { useState } from "react";
import { useMission } from "../context/MissionContext";
import { VesselViewer3D } from "../components/vessel/VesselViewer3D";
import { VesselSpecsTable } from "../components/vessel/VesselSpecsTable";
import { AnatomyList, AnatomyInspector } from "../components/vessel/VesselAnatomy";
import { ANATOMY_POINTS, type AnatomyPoint } from "../components/vessel/vesselAnatomyConfig";
import { Ship, Shield, Fuel, Activity, Compass, Anchor } from "lucide-react";

export function VesselIntelligenceView() {
  const { vessel, activeVesselComponent, setActiveVesselComponent } = useMission();

  // Active anatomy point state for synchronized 3D focus and inspector
  const [selectedPoint, setSelectedPoint] = useState<AnatomyPoint>(() => {
    if (activeVesselComponent) {
      const match = ANATOMY_POINTS.find((p) => p.id === activeVesselComponent.id);
      if (match) return match;
    }
    return ANATOMY_POINTS[0];
  });

  const handleSelectPoint = (pt: AnatomyPoint) => {
    setSelectedPoint(pt);
    setActiveVesselComponent({
      id: pt.id,
      name: pt.title,
      system: pt.system,
      functionDescription: pt.shortDesc,
      operationalImportance: pt.importance,
      position3D: pt.position3D,
      status: "ACTIVE",
    });
  };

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
      {/* Title & Vessel Profile Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Ship size={20} color="var(--primary)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>POLAR VESSEL INTELLIGENCE & DIGITAL TWIN</h1>
            <span className="hud-badge" style={{ background: "rgba(247, 147, 26, 0.15)", color: "var(--primary)" }}>
              {vessel.iceClass} · {vessel.category.replace("_", " ")}
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Interactive 3D hull anatomy, structural ice load simulations, and Polar Code operational limits.
          </p>
        </div>

        <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10B981" }}>
          TELEMETRY STREAM NOMINAL (DEMO)
        </span>
      </div>

      {/* Top Telemetry Strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        <div className="hud-panel" style={{ padding: "12px 14px" }}>
          <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
            <Compass size={10} color="var(--cyan)" /> CURRENT POSITION
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
            {vessel.coordinates}
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>
            HDG {vessel.currentHeading}° · {vessel.currentSpeedKnots} kn
          </div>
        </div>

        <div className="hud-panel" style={{ padding: "12px 14px" }}>
          <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
            <Fuel size={10} color="var(--primary)" /> FUEL RESERVES
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)", marginTop: 4 }}>
            {vessel.fuelRemainingPct}% ({(vessel.fuelCapacityTons * (vessel.fuelRemainingPct / 100)).toFixed(0)} MT)
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>
            ENDURANCE: {vessel.enduranceDays} DAYS
          </div>
        </div>

        <div className="hud-panel" style={{ padding: "12px 14px" }}>
          <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
            <Shield size={10} color="#10B981" /> ICE CLASS LIMIT
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "#10B981", marginTop: 4 }}>
            {vessel.iceClass} ({vessel.allowableIceConcentrationPct}%)
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>
            {vessel.iceCapabilityMeters}
          </div>
        </div>

        <div className="hud-panel" style={{ padding: "12px 14px" }}>
          <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
            <Activity size={10} color="var(--cyan)" /> HULL ICE LOAD
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
            1.42 MPa (NOMINAL)
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>
            PEAK LIMIT: 4.80 MPa
          </div>
        </div>

        <div className="hud-panel" style={{ padding: "12px 14px" }}>
          <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
            <Anchor size={10} color="#FFD600" /> MISSION STATUS
          </div>
          <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "#FFD600", marginTop: 4 }}>
            {vessel.missionStatus}
          </div>
          <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>
            {vessel.researchBerths} SCIENTISTS ABOARD
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3-COLUMN DIGITAL TWIN INTERFACE:                                     */}
      {/* LEFT: Anatomy List | CENTER: 3D Vessel View | RIGHT: Component Info  */}
      {/* ==================================================================== */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "270px minmax(0, 1fr) 330px",
          gap: 14,
          minHeight: "560px",
          alignItems: "stretch",
        }}
      >
        {/* LEFT: Anatomy List (01 to 12 Numbered Components) */}
        <AnatomyList
          activePoint={selectedPoint}
          onSelectPoint={handleSelectPoint}
        />

        {/* CENTER: Large Vessel Visualization with View Controls & Ice Environment */}
        <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: "540px" }}>
          <VesselViewer3D
            selectedAnatomy={selectedPoint}
            onSelectAnatomy={handleSelectPoint}
          />
        </div>

        {/* RIGHT: Selected Component Detailed Information & Telemetry */}
        <AnatomyInspector
          point={selectedPoint}
          onFocusPoint={() => handleSelectPoint(selectedPoint)}
        />
      </div>

      {/* ==================================================================== */}
      {/* BOTTOM: Specifications Table & Polar Code Operational Limits         */}
      {/* ==================================================================== */}
      <div style={{ marginTop: 4 }}>
        <VesselSpecsTable />
      </div>
    </div>
  );
}
