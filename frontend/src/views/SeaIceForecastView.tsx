import { useState } from "react";
import { useMission } from "../context/MissionContext";
import { PolarMap } from "../components/map/PolarMap";
import { Snowflake } from "lucide-react";

export function SeaIceForecastView() {
  const { timelineHour, setTimelineHour } = useMission();
  const [selectedCorridor, setSelectedCorridor] = useState("Gerlache Strait");

  const forecastData = [
    { hour: 0, label: "NOW", concentration: 72, trend: "STABLE", status: "OBSERVED", risk: 24 },
    { hour: 12, label: "+12H", concentration: 75, trend: "+3% RISING", status: "FORECAST", risk: 28 },
    { hour: 24, label: "+24H", concentration: 79, trend: "+4% RISING", status: "FORECAST", risk: 38 },
    { hour: 48, label: "+48H", concentration: 84, trend: "+5% COMPRESSING", status: "FORECAST", risk: 55 },
    { hour: 72, label: "+72H", concentration: 88, trend: "+4% HIGH PRESSURE", status: "FORECAST", risk: 72 },
  ];

  const corridors = [
    {
      name: "Gerlache Strait",
      currentConcentration: "68%",
      forecast72h: "82%",
      impact: "Moderate pinching in Neumayer Channel; Route C recommended bypass.",
      safeForPC4: true,
    },
    {
      name: "Bransfield Strait",
      currentConcentration: "74%",
      forecast72h: "89%",
      impact: "High ridging near King George Island; outer transit recommended.",
      safeForPC4: false,
    },
    {
      name: "Bismarck Strait",
      currentConcentration: "54%",
      forecast72h: "62%",
      impact: "Optimal open lead formation; high thermal flushing.",
      safeForPC4: true,
    },
    {
      name: "Marguerite Bay",
      currentConcentration: "88%",
      forecast72h: "94%",
      impact: "Heavy multi-year consolidated fast-ice; icebreaker escort required.",
      safeForPC4: false,
    },
  ];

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
      {/* Title & Badges */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Snowflake size={20} color="var(--cyan)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>SEA-ICE FORECAST INTELLIGENCE</h1>
            <span className="hud-badge" style={{ background: "rgba(56, 189, 248, 0.15)", color: "var(--cyan)" }}>
              AMSR2 + SENTINEL-1 MOSAIC
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Predictive multi-model ensemble forecast of Antarctic sea-ice concentration and compression pressure.
          </p>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10B981" }}>
            ● OBSERVED SATELLITE DATA
          </span>
          <span className="hud-badge" style={{ background: "rgba(247, 147, 26, 0.15)", color: "var(--primary)" }}>
            ● ENSEMBLE FORECAST
          </span>
          <span className="hud-badge" style={{ background: "rgba(148, 163, 184, 0.15)", color: "var(--muted)" }}>
            DEMO / SIMULATED
          </span>
        </div>
      </div>

      {/* 72h Timeline Forecast Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        {forecastData.map((item) => {
          const isSelected = timelineHour === item.hour;
          return (
            <button
              key={item.hour}
              onClick={() => setTimelineHour(item.hour)}
              className="hud-panel"
              style={{
                padding: "14px",
                textAlign: "left",
                cursor: "pointer",
                background: isSelected
                  ? "linear-gradient(135deg, rgba(247, 147, 26, 0.18) 0%, rgba(15, 17, 21, 0.95) 100%)"
                  : "rgba(15, 17, 21, 0.85)",
                border: isSelected ? "1px solid var(--primary)" : "1px solid var(--border)",
                boxShadow: isSelected ? "0 0 16px rgba(247, 147, 26, 0.2)" : undefined,
                transition: "all 0.15s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="hud-label" style={{ fontSize: 10, color: isSelected ? "var(--primary)" : "var(--muted)" }}>
                  {item.label}
                </span>
                <span
                  style={{
                    fontSize: 8,
                    fontFamily: "var(--font-mono)",
                    color: item.status === "OBSERVED" ? "#10B981" : "var(--cyan)",
                  }}
                >
                  {item.status}
                </span>
              </div>

              <div
                className="font-mono"
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: item.concentration > 80 ? "var(--danger)" : "#FFFFFF",
                  marginTop: 6,
                }}
              >
                {item.concentration}%
              </div>

              <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 2, fontFamily: "var(--font-mono)" }}>
                {item.trend}
              </div>

              {/* Mini Concentration Meter Bar */}
              <div
                style={{
                  width: "100%",
                  height: 4,
                  background: "rgba(30, 41, 59, 0.8)",
                  borderRadius: 2,
                  marginTop: 8,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${item.concentration}%`,
                    height: "100%",
                    background:
                      item.concentration > 80
                        ? "var(--danger)"
                        : item.concentration > 70
                        ? "var(--primary)"
                        : "var(--cyan)",
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Polar Map with Sea-Ice Overlays + Corridors Panel */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 14, minHeight: "480px" }}>
        {/* Polar Map */}
        <div className="hud-panel" style={{ position: "relative", overflow: "hidden" }}>
          <PolarMap />
        </div>

        {/* Affected Navigation Corridors */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Concentration Legend Guide */}
          <div className="hud-panel" style={{ padding: "14px" }}>
            <div className="hud-label" style={{ marginBottom: 8 }}>
              WMO SEA-ICE CONCENTRATION CLASSIFICATION
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 11, fontFamily: "var(--font-mono)" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#38BDF8" }}>Open Water (&lt;10%)</span>
                <span style={{ color: "var(--muted)" }}>Navigable for all hulls</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#38BDF8" }}>Open Pack Ice (40–60%)</span>
                <span style={{ color: "var(--muted)" }}>Wide leads visible</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--primary)" }}>Close Pack Ice (70–80%)</span>
                <span style={{ color: "var(--muted)" }}>Polar Class PC4 limit</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--danger)" }}>Very Close Pack (&gt;90%)</span>
                <span style={{ color: "#EF4444" }}>Pressure ridge hazard</span>
              </div>
            </div>
          </div>

          {/* Affected Navigation Corridors */}
          <div className="hud-panel" style={{ padding: "14px", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="hud-label" style={{ marginBottom: 4 }}>
              AFFECTED NAVIGATION CORRIDORS
            </div>
            {corridors.map((c) => (
              <div
                key={c.name}
                onClick={() => setSelectedCorridor(c.name)}
                style={{
                  padding: "10px",
                  borderRadius: 8,
                  background: selectedCorridor === c.name ? "rgba(56, 189, 248, 0.12)" : "rgba(30, 41, 59, 0.25)",
                  border: selectedCorridor === c.name ? "1px solid var(--cyan)" : "1px solid var(--border)",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 13, color: "#FFFFFF" }}>
                    {c.name}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: 11,
                      color: c.safeForPC4 ? "#10B981" : "#EF4444",
                      fontWeight: 600,
                    }}
                  >
                    {c.currentConcentration} → {c.forecast72h}
                  </span>
                </div>
                <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, lineHeight: 1.35 }}>
                  {c.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
