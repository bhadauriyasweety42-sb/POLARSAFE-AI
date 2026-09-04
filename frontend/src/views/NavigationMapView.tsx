import { useState } from "react";
import { PolarMap } from "../components/map/PolarMap";
import { AiIntelligencePanel } from "../components/panels/AiIntelligencePanel";
import { NextHazardCard } from "../components/panels/NextHazardCard";
import { useMission } from "../context/MissionContext";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function NavigationMapView() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { routes, selectedRouteId, setSelectedRouteId, vessel } = useMission();

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        display: "flex",
      }}
    >
      {/* Central Full Operational Polar Map */}
      <div style={{ flex: 1, position: "relative", height: "100%" }}>
        <PolarMap fullScreen />

        {/* Floating Top Route Selector Pills */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 25,
            display: "flex",
            gap: 8,
            background: "rgba(11, 13, 17, 0.9)",
            padding: "5px 10px",
            borderRadius: 9999,
            border: "1px solid var(--border)",
          }}
        >
          {routes.map((rt) => {
            const isSelected = selectedRouteId === rt.id;
            const isRec = rt.status === "RECOMMENDED";
            return (
              <button
                key={rt.id}
                onClick={() => setSelectedRouteId(rt.id)}
                style={{
                  padding: "5px 14px",
                  borderRadius: 9999,
                  background: isSelected
                    ? isRec
                      ? "var(--grad-primary)"
                      : "rgba(56, 189, 248, 0.25)"
                    : "transparent",
                  color: isSelected ? (isRec ? "#030304" : "var(--cyan)") : "var(--muted)",
                  border: isSelected ? "none" : "1px solid transparent",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  fontWeight: isSelected ? 700 : 500,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>{rt.name.split("—")[0].trim()}</span>
                <span
                  style={{
                    fontSize: 9,
                    opacity: 0.8,
                  }}
                >
                  ({rt.riskScore} RISK)
                </span>
              </button>
            );
          })}
        </div>

        {/* Toggle Rail Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            position: "absolute",
            top: "50%",
            right: sidebarOpen ? 348 : 10,
            transform: "translateY(-50%)",
            zIndex: 35,
            width: 26,
            height: 48,
            borderRadius: "6px 0 0 6px",
            background: "rgba(11, 13, 17, 0.9)",
            border: "1px solid var(--border)",
            borderRight: "none",
            color: "var(--muted)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "right 0.25s ease",
          }}
          title={sidebarOpen ? "Hide Intelligence Panel" : "Show Intelligence Panel"}
        >
          {sidebarOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Dockable Right Intelligence Panel */}
      {sidebarOpen && (
        <aside
          className="fade-in"
          style={{
            width: 340,
            height: "100%",
            background: "rgba(8, 10, 14, 0.96)",
            borderLeft: "1px solid var(--border)",
            padding: "16px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            zIndex: 30,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="hud-title" style={{ fontSize: 13 }}>
              OPERATIONAL CONSOLE
            </span>
            <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10B981" }}>
              LIVE TRACKING
            </span>
          </div>

          <AiIntelligencePanel />
          <NextHazardCard />

          {/* Quick Vessel Telemetry Box */}
          <div
            className="hud-panel"
            style={{
              padding: "12px",
              background: "rgba(15, 17, 21, 0.8)",
              fontSize: 11,
              fontFamily: "var(--font-mono)",
            }}
          >
            <div className="hud-label" style={{ marginBottom: 6 }}>VESSEL TELEMETRY</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: "var(--muted)" }}>COORDINATES:</span>
              <span style={{ color: "#FFFFFF" }}>{vessel.coordinates}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: "var(--muted)" }}>HEADING / SPEED:</span>
              <span style={{ color: "#FFFFFF" }}>{vessel.currentHeading}° / {vessel.currentSpeedKnots} kn</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--muted)" }}>ALLOWABLE ICE:</span>
              <span style={{ color: "var(--cyan)" }}>{vessel.allowableIceConcentrationPct}% (PC4)</span>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
