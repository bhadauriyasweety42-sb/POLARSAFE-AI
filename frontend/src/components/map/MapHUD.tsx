import React, { useState } from "react";
import { useMission } from "../../context/MissionContext";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Crosshair,
  Layers,
  Box,
  CheckSquare,
  Square,
} from "lucide-react";

export function MapHUD({
  zoom,
  onZoomIn,
  onZoomOut,
  onReset,
  onCenterVessel,
}: {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onCenterVessel: () => void;
}) {
  const { is3DMapMode, setIs3DMapMode, layers, toggleLayer, vessel } = useMission();
  const [showLayerMenu, setShowLayerMenu] = useState(false);

  return (
    <>
      {/* Top-Left Control Cluster */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 14,
          zIndex: 25,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {/* Navigation & Zoom Bar */}
        <div
          className="hud-panel"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: 4,
            background: "rgba(255, 255, 255, 0.94)",
            border: "1px solid #94A3B8",
            boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)",
          }}
        >
          <button
            onClick={onZoomIn}
            title="Zoom In"
            style={hudBtnStyle}
          >
            <ZoomIn size={15} color="#0F2942" />
          </button>
          <button
            onClick={onZoomOut}
            title="Zoom Out"
            style={hudBtnStyle}
          >
            <ZoomOut size={15} color="#0F2942" />
          </button>
          <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "#334155", fontWeight: 700, padding: "0 4px" }}>
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={onReset}
            title="Reset Map View"
            style={hudBtnStyle}
          >
            <RotateCcw size={14} color="#0F2942" />
          </button>
          <div style={{ width: 1, height: 16, background: "#CBD5E1" }} />
          <button
            onClick={onCenterVessel}
            title="Center on RV IndARC"
            style={{
              ...hudBtnStyle,
              color: "#EA580C",
            }}
          >
            <Crosshair size={15} color="#EA580C" />
          </button>
          <button
            onClick={() => setIs3DMapMode(!is3DMapMode)}
            title="Toggle Polar Perspective 2D/3D"
            style={{
              ...hudBtnStyle,
              background: is3DMapMode ? "rgba(234, 88, 12, 0.15)" : "transparent",
              color: is3DMapMode ? "#EA580C" : "#0F2942",
            }}
          >
            <Box size={15} color={is3DMapMode ? "#EA580C" : "#0F2942"} />
            <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", fontWeight: 700, marginLeft: 2, color: is3DMapMode ? "#EA580C" : "#0F2942" }}>
              {is3DMapMode ? "3D" : "2D"}
            </span>
          </button>
          <div style={{ width: 1, height: 16, background: "#CBD5E1" }} />
          <button
            onClick={() => setShowLayerMenu(!showLayerMenu)}
            title="Layer Settings"
            style={{
              ...hudBtnStyle,
              background: showLayerMenu ? "rgba(2, 132, 199, 0.15)" : "transparent",
              color: showLayerMenu ? "#0284C7" : "#0F2942",
            }}
          >
            <Layers size={15} color={showLayerMenu ? "#0284C7" : "#0F2942"} />
            <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", fontWeight: 700, marginLeft: 2, color: showLayerMenu ? "#0284C7" : "#0F2942" }}>
              LAYERS
            </span>
          </button>
        </div>

        {/* Floating Layer Visibility Dropdown */}
        {showLayerMenu && (
          <div
            className="hud-panel fade-in"
            style={{
              padding: "12px 14px",
              width: 230,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              background: "rgba(255, 255, 255, 0.96)",
              border: "1px solid #94A3B8",
              boxShadow: "0 8px 24px rgba(15, 23, 42, 0.16)",
            }}
          >
            <div className="hud-label" style={{ marginBottom: 4, color: "#0284C7", fontWeight: 700 }}>
              GEOSPATIAL LAYERS
            </div>
            <LayerToggle
              label="Sea-Ice Forecast"
              active={layers.seaIce}
              onClick={() => toggleLayer("seaIce")}
            />
            <LayerToggle
              label="Iceberg Markers"
              active={layers.icebergs}
              onClick={() => toggleLayer("icebergs")}
            />
            <LayerToggle
              label="Predicted Trajectories"
              active={layers.trajectories}
              onClick={() => toggleLayer("trajectories")}
            />
            <LayerToggle
              label="Uncertainty Corridors"
              active={layers.uncertainty}
              onClick={() => toggleLayer("uncertainty")}
            />
            <LayerToggle
              label="Risk Heatmap Zones"
              active={layers.riskZones}
              onClick={() => toggleLayer("riskZones")}
            />
            <LayerToggle
              label="Weather Wind Vectors"
              active={layers.weather}
              onClick={() => toggleLayer("weather")}
            />
            <LayerToggle
              label="Ocean Current Flows"
              active={layers.oceanCurrents}
              onClick={() => toggleLayer("oceanCurrents")}
            />
            <LayerToggle
              label="Navigation Routes (A/B/C)"
              active={layers.routes}
              onClick={() => toggleLayer("routes")}
            />
            <LayerToggle
              label="Research Stations"
              active={layers.stations}
              onClick={() => toggleLayer("stations")}
            />
          </div>
        )}
      </div>

      {/* Top-Right Compass / Polar Orientation Widget */}
      <div
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          zIndex: 25,
        }}
      >
        <div
          className="hud-panel"
          style={{
            width: 76,
            height: 76,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            background: "radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(240, 246, 252, 0.9) 100%)",
            border: "1px solid #94A3B8",
            boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)",
          }}
        >
          {/* Outer Compass Cardinal Marks */}
          <span style={{ position: "absolute", top: 4, fontSize: 8, fontFamily: "var(--font-mono)", fontWeight: 700, color: "#EA580C" }}>N</span>
          <span style={{ position: "absolute", bottom: 4, fontSize: 8, fontFamily: "var(--font-mono)", color: "#64748B", fontWeight: 600 }}>S</span>
          <span style={{ position: "absolute", left: 6, fontSize: 8, fontFamily: "var(--font-mono)", color: "#64748B", fontWeight: 600 }}>W</span>
          <span style={{ position: "absolute", right: 6, fontSize: 8, fontFamily: "var(--font-mono)", color: "#64748B", fontWeight: 600 }}>E</span>

          {/* Polar Radar Rings inside Compass */}
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "1px dashed rgba(2, 132, 199, 0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Vessel Heading Needle */}
            <div
              style={{
                width: 2,
                height: 32,
                background: "linear-gradient(180deg, #EA580C 0%, transparent 100%)",
                transform: `rotate(${vessel.currentHeading}deg)`,
                transformOrigin: "center",
                boxShadow: "0 0 6px #EA580C",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#EA580C",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              bottom: -16,
              fontSize: 8,
              fontFamily: "var(--font-mono)",
              color: "#C2410C",
              fontWeight: 700,
              background: "rgba(255, 255, 255, 0.94)",
              padding: "1px 5px",
              borderRadius: 4,
              border: "1px solid #94A3B8",
              boxShadow: "0 2px 6px rgba(15, 23, 42, 0.08)",
            }}
          >
            HDG {vessel.currentHeading}°
          </div>
        </div>
      </div>

      {/* Bottom-Left Coordinates & Scale Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 14,
          left: 14,
          zIndex: 25,
        }}
      >
        <div
          className="hud-panel"
          style={{
            padding: "6px 12px",
            fontSize: 10,
            fontFamily: "var(--font-mono)",
            background: "rgba(255, 255, 255, 0.94)",
            border: "1px solid #94A3B8",
            boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)",
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#0F2942",
          }}
        >
          <div>
            <span className="hud-label" style={{ fontSize: 8, color: "#64748B" }}>POSITION: </span>
            <span style={{ color: "#0F2942", fontWeight: 700 }}>{vessel.coordinates}</span>
          </div>
          <div style={{ width: 1, height: 12, background: "#CBD5E1" }} />
          <div>
            <span className="hud-label" style={{ fontSize: 8, color: "#64748B" }}>PROJECTION: </span>
            <span style={{ color: "#0284C7", fontWeight: 600 }}>POLAR STEREOGRAPHIC (WGS-84)</span>
          </div>
          <div style={{ width: 1, height: 12, background: "#CBD5E1" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span className="hud-label" style={{ fontSize: 8, color: "#64748B" }}>SCALE: </span>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 48, height: 3, borderBottom: "2px solid #0F2942", borderLeft: "2px solid #0F2942", borderRight: "2px solid #0F2942" }} />
              <span style={{ fontSize: 8, color: "#64748B", marginTop: 1, fontWeight: 600 }}>50 KM</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function LayerToggle({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        cursor: "pointer",
        fontSize: 11,
        fontFamily: "var(--font-mono)",
        color: active ? "#0F2942" : "#64748B",
        userSelect: "none",
        padding: "3px 4px",
        borderRadius: 4,
        background: active ? "rgba(2, 132, 199, 0.08)" : "transparent",
        transition: "all 0.15s ease",
      }}
    >
      <span style={{ fontWeight: active ? 700 : 500 }}>{label}</span>
      {active ? (
        <CheckSquare size={14} color="#0284C7" />
      ) : (
        <Square size={14} color="#94A3B8" />
      )}
    </div>
  );
}

const hudBtnStyle: React.CSSProperties = {
  width: 30,
  height: 30,
  borderRadius: 6,
  background: "transparent",
  border: "none",
  color: "#0F2942",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  transition: "all 0.15s ease",
};
