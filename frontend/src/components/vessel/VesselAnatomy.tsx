import { useState } from "react";
import { useMission } from "../../context/MissionContext";
import { ANATOMY_POINTS, type AnatomyPoint } from "./vesselAnatomyConfig";
import { Shield, Crosshair, Activity, Info } from "lucide-react";

// ============================================================================
// LEFT: ANATOMY LIST (01 TO 12 NUMBERED COMPONENTS)
// ============================================================================
export function AnatomyList({
  activePoint,
  onSelectPoint,
}: {
  activePoint: AnatomyPoint;
  onSelectPoint: (pt: AnatomyPoint) => void;
}) {
  return (
    <div
      className="hud-panel"
      style={{
        padding: "14px",
        background: "rgba(11, 13, 17, 0.94)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        height: "100%",
        maxHeight: "680px",
        overflowY: "auto",
        boxShadow: "0 8px 30px rgba(0, 0, 0, 0.6)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Shield size={15} color="var(--primary)" />
          <span style={{ fontSize: 12, fontFamily: "var(--font-heading)", fontWeight: 700, color: "#FFFFFF" }}>
            VESSEL ANATOMY
          </span>
        </div>
        <span
          className="hud-badge"
          style={{
            fontSize: 8,
            fontFamily: "var(--font-mono)",
            background: "rgba(247, 147, 26, 0.15)",
            color: "var(--primary)",
          }}
        >
          12 POINTS
        </span>
      </div>

      <div style={{ fontSize: 10, color: "var(--muted)" }}>
        Click any numbered subsystem below to trigger dedicated camera focus and technical telemetry:
      </div>

      {/* Numbered Anatomy List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {ANATOMY_POINTS.map((pt) => {
          const isSelected = activePoint.id === pt.id;
          return (
            <button
              key={pt.id}
              onClick={() => onSelectPoint(pt)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 10px",
                borderRadius: 6,
                background: isSelected
                  ? "linear-gradient(90deg, rgba(247, 147, 26, 0.22) 0%, rgba(247, 147, 26, 0.06) 100%)"
                  : "rgba(30, 41, 59, 0.25)",
                border: isSelected
                  ? "1px solid var(--primary)"
                  : "1px solid rgba(56, 189, 248, 0.15)",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s ease",
                boxShadow: isSelected ? "0 0 12px rgba(247, 147, 26, 0.25)" : "none",
              }}
            >
              {/* Number Badge */}
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 4,
                  background: isSelected ? "var(--primary)" : "rgba(15, 23, 42, 0.8)",
                  color: isSelected ? "#030304" : "var(--primary)",
                  border: isSelected ? "none" : "1px solid rgba(247, 147, 26, 0.4)",
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {pt.index}
              </div>

              {/* Title & Subsystem Tag */}
              <div style={{ display: "flex", flexDirection: "column", minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 700,
                    color: isSelected ? "#FFFFFF" : "var(--foreground)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {pt.title}
                </span>
                <span
                  style={{
                    fontSize: 8,
                    fontFamily: "var(--font-mono)",
                    color: isSelected ? "var(--primary)" : "var(--muted)",
                  }}
                >
                  {pt.system}
                </span>
              </div>

              {/* Status Indicator */}
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: isSelected ? "var(--primary)" : "#10B981",
                  boxShadow: isSelected ? "0 0 8px var(--primary)" : "0 0 4px #10B981",
                  flexShrink: 0,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// RIGHT: SELECTED COMPONENT INFORMATION
// ============================================================================
export function AnatomyInspector({
  point,
  onFocusPoint,
}: {
  point: AnatomyPoint;
  onFocusPoint: () => void;
}) {
  return (
    <div
      className="hud-panel fade-in"
      style={{
        padding: "16px",
        background: "rgba(11, 13, 17, 0.94)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        height: "100%",
        maxHeight: "680px",
        overflowY: "auto",
        boxShadow: "0 8px 30px rgba(0, 0, 0, 0.6)",
      }}
    >
      {/* Header with Subsystem Tag & Number */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              className="hud-badge"
              style={{
                fontSize: 8,
                background: "rgba(56, 189, 248, 0.15)",
                color: "var(--cyan)",
              }}
            >
              {point.system}
            </span>
            <span
              className="hud-badge"
              style={{
                fontSize: 8,
                background: "rgba(16, 185, 129, 0.15)",
                color: "#10B981",
              }}
            >
              NOMINAL (DEMO)
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: 6,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 18,
                fontWeight: 800,
                color: "var(--primary)",
              }}
            >
              {point.index}
            </span>
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: 16,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              {point.title}
            </span>
          </div>
        </div>

        <button
          onClick={onFocusPoint}
          title="Zoom camera directly to this component"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: "5px 9px",
            borderRadius: 6,
            background: "rgba(247, 147, 26, 0.18)",
            border: "1px solid var(--primary)",
            color: "var(--primary)",
            fontSize: 9,
            fontFamily: "var(--font-mono)",
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.15s ease",
            flexShrink: 0,
          }}
        >
          <Crosshair size={12} />
          <span>INSPECT</span>
        </button>
      </div>

      {/* Short Description */}
      <div
        style={{
          background: "rgba(30, 41, 59, 0.35)",
          border: "1px solid rgba(56, 189, 248, 0.2)",
          borderRadius: 6,
          padding: "10px 12px",
        }}
      >
        <div className="hud-label" style={{ fontSize: 8, display: "flex", alignItems: "center", gap: 4, color: "var(--cyan)" }}>
          <Info size={10} /> SHORT DESCRIPTION
        </div>
        <div style={{ fontSize: 12, color: "#E2E8F0", marginTop: 4, lineHeight: 1.4 }}>
          {point.shortDesc}
        </div>
      </div>

      {/* Operational Importance */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(247, 147, 26, 0.12) 0%, rgba(15, 23, 42, 0.4) 100%)",
          border: "1px solid rgba(247, 147, 26, 0.35)",
          borderRadius: 6,
          padding: "10px 12px",
        }}
      >
        <div className="hud-label" style={{ fontSize: 8, display: "flex", alignItems: "center", gap: 4, color: "var(--primary)" }}>
          <Activity size={10} /> OPERATIONAL IMPORTANCE
        </div>
        <div style={{ fontSize: 11, color: "#F8FAFC", marginTop: 4, lineHeight: 1.45 }}>
          {point.importance}
        </div>
      </div>

      {/* Technical Specifications & Telemetry */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div className="hud-label" style={{ fontSize: 8, color: "var(--muted)" }}>
          TECHNICAL SPECIFICATIONS
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          <div
            style={{
              background: "rgba(15, 23, 42, 0.6)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              padding: "6px 8px",
            }}
          >
            <div style={{ fontSize: 7, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
              {point.telemetry.label1}
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#FFFFFF", fontFamily: "var(--font-mono)", marginTop: 2 }}>
              {point.telemetry.val1}
            </div>
          </div>

          <div
            style={{
              background: "rgba(15, 23, 42, 0.6)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              padding: "6px 8px",
            }}
          >
            <div style={{ fontSize: 7, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
              {point.telemetry.label2}
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#FFFFFF", fontFamily: "var(--font-mono)", marginTop: 2 }}>
              {point.telemetry.val2}
            </div>
          </div>
        </div>

        {/* Certification */}
        <div
          style={{
            background: "rgba(15, 23, 42, 0.6)",
            border: "1px solid var(--border)",
            borderRadius: 4,
            padding: "6px 8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 7, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
            CERTIFICATION STANDARD:
          </div>
          <div style={{ fontSize: 9, fontWeight: 700, color: "var(--cyan)", fontFamily: "var(--font-mono)" }}>
            {point.telemetry.certification}
          </div>
        </div>
      </div>

      {/* 3D Model Anchor Coordinates */}
      <div
        style={{
          marginTop: "auto",
          paddingTop: 8,
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 8,
          fontFamily: "var(--font-mono)",
          color: "var(--muted)",
        }}
      >
        <span>3D MESH ANCHOR:</span>
        <span style={{ color: "var(--primary)" }}>
          [{point.position3D.map((n) => n.toFixed(1)).join(", ")}]
        </span>
      </div>
    </div>
  );
}

// Default export for backward-compatibility if used standalone
export function VesselAnatomy() {
  const { activeVesselComponent, setActiveVesselComponent } = useMission();
  const [activePt, setActivePt] = useState<AnatomyPoint>(() => {
    if (activeVesselComponent) {
      const match = ANATOMY_POINTS.find((p) => p.id === activeVesselComponent.id);
      if (match) return match;
    }
    return ANATOMY_POINTS[0];
  });

  return (
    <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 14 }}>
      <AnatomyList
        activePoint={activePt}
        onSelectPoint={(pt) => {
          setActivePt(pt);
          const comp = {
            id: pt.id,
            name: pt.title,
            system: pt.system,
            functionDescription: pt.shortDesc,
            operationalImportance: pt.importance,
            position3D: pt.position3D,
            status: "ACTIVE" as const,
          };
          setActiveVesselComponent(comp);
        }}
      />
      <AnatomyInspector
        point={activePt}
        onFocusPoint={() => {}}
      />
    </div>
  );
}
