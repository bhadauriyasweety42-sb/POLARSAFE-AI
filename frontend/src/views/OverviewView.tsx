import { PolarMap } from "../components/map/PolarMap";
import { AiIntelligencePanel } from "../components/panels/AiIntelligencePanel";
import { NextHazardCard } from "../components/panels/NextHazardCard";
import { EnvironmentalCard } from "../components/panels/EnvironmentalCard";
import { VesselSummaryCard } from "../components/panels/VesselSummaryCard";
import { DynamicRerouteBar } from "../components/panels/DynamicRerouteModal";
import { useMission } from "../context/MissionContext";
import { Compass, Navigation, Wifi, WifiOff, RefreshCw, ServerCrash } from "lucide-react";

export function OverviewView() {
  const { setActivePage, apiStatus, apiMode, apiError, apiBaseUrl, refreshBackendData } = useMission();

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
      {/* Hero Header Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 4,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "-0.01em",
                color: "var(--foreground)",
              }}
            >
              ANTARCTIC NAVIGATION INTELLIGENCE
            </h1>
            <span
              className="hud-badge"
              style={{
                background: "rgba(247, 147, 26, 0.15)",
                color: "var(--primary)",
                border: "1px solid rgba(247, 147, 26, 0.4)",
              }}
            >
              DECISION SUPPORT MVP
            </span>
          </div>
          <p
            style={{
              fontSize: 13,
              color: "var(--muted)",
              marginTop: 4,
              maxWidth: 720,
              lineHeight: 1.4,
            }}
          >
            Predictive sea-ice, iceberg trajectory, and multi-objective route-risk decision support for Antarctic research missions.
          </p>
        </div>

        {/* Quick View Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={() => setActivePage("NAVIGATION_MAP")}
            className="btn-secondary"
            style={{ fontSize: 11 }}
          >
            <Compass size={14} />
            <span>Full-Screen Operational Map</span>
          </button>
          <button
            onClick={() => setActivePage("ROUTE_OPTIMIZER")}
            className="btn-primary"
            style={{ fontSize: 11 }}
          >
            <Navigation size={14} />
            <span>Route Optimizer (A / B / C)</span>
          </button>
        </div>
      </div>

      {/* Backend API Connection Status Banner */}
      <div
        className="hud-panel"
        style={{
          padding: "8px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          background: apiStatus === "CONNECTED"
            ? "linear-gradient(90deg, rgba(16, 185, 129, 0.08) 0%, rgba(15, 17, 21, 0.9) 100%)"
            : apiStatus === "ERROR"
            ? "linear-gradient(90deg, rgba(239, 68, 68, 0.08) 0%, rgba(15, 17, 21, 0.9) 100%)"
            : "rgba(15, 17, 21, 0.85)",
          borderColor: apiStatus === "CONNECTED"
            ? "rgba(16, 185, 129, 0.3)"
            : apiStatus === "ERROR"
            ? "rgba(239, 68, 68, 0.3)"
            : "var(--border)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Status Icon */}
          {apiStatus === "CONNECTED" ? (
            <Wifi size={14} color="#10B981" />
          ) : apiStatus === "LOADING" ? (
            <RefreshCw size={14} color="var(--cyan)" className="radar-sweep" />
          ) : apiStatus === "ERROR" ? (
            <ServerCrash size={14} color="var(--danger)" />
          ) : (
            <WifiOff size={14} color="var(--muted)" />
          )}

          {/* Status Text */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                fontWeight: 700,
                color: apiStatus === "CONNECTED" ? "#10B981" : apiStatus === "ERROR" ? "var(--danger)" : "var(--primary)",
              }}
            >
              {apiStatus === "CONNECTED"
                ? "BACKEND API CONNECTED"
                : apiStatus === "LOADING"
                ? "CONNECTING TO BACKEND..."
                : apiStatus === "ERROR"
                ? "BACKEND UNAVAILABLE"
                : "DEMO MODE ACTIVE"}
            </span>
            <span style={{ width: 1, height: 14, background: "var(--border)" }} />
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--muted)" }}>
              {apiMode === "BACKEND_API"
                ? `DATA SOURCE: ${apiBaseUrl}`
                : apiStatus === "ERROR" && apiError
                ? `FALLBACK: ${apiError.slice(0, 60)}`
                : "DATA SOURCE: CONTRACT-COMPLIANT MOCK (GET /environment · GET /risk · GET /routes)"}
            </span>
          </div>
        </div>

        {/* Action */}
        <button
          onClick={refreshBackendData}
          title="Retry backend API connection"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontSize: 9,
            fontFamily: "var(--font-mono)",
            color: "var(--muted)",
            background: "rgba(30, 41, 59, 0.4)",
            border: "1px solid var(--border)",
            borderRadius: 5,
            padding: "3px 8px",
            cursor: "pointer",
            transition: "all 0.15s ease",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.borderColor = "var(--primary)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}
        >
          <RefreshCw size={9} />
          <span>Reconnect</span>
        </button>
      </div>

      {/* Dynamic Rerouting Demo Bar */}
      <DynamicRerouteBar />

      {/* Main Grid: Hero Map (Left/Center) + Right Intelligence Rail */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) 340px",
          gap: 14,
          minHeight: "560px",
        }}
      >
        {/* Hero Map Container */}
        <div
          className="hud-panel"
          style={{
            position: "relative",
            minHeight: "560px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <PolarMap />
        </div>

        {/* Right Intelligence Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {/* AI Recommended Route Intelligence Panel */}
          <AiIntelligencePanel />

          {/* Next Hazard Card (ICE-042) */}
          <NextHazardCard />

          {/* Environmental Telemetry Card */}
          <EnvironmentalCard />

          {/* Research Vessel Profile Card */}
          <VesselSummaryCard />
        </div>
      </div>
    </div>
  );
}
