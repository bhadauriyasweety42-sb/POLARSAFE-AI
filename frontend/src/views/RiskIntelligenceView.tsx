import { useMission } from "../context/MissionContext";
import { PolarMap } from "../components/map/PolarMap";
import { Gauge, ShieldAlert, AlertTriangle, ShieldCheck, Activity, Info, Sliders } from "lucide-react";

export function RiskIntelligenceView() {
  const { risk, rerouteState, triggerDynamicReroute, resetRerouteSimulation } = useMission();
  const iceWeight = 35;
  const bergWeight = 30;
  const weatherWeight = 20;
  const currentWeight = 15;

  const isSevere = rerouteState.phase === "UPDATING_RISK" || rerouteState.phase === "TRAJECTORY_INTERCEPT";

  // Dynamic calculated composite score
  const compositeScore = Math.round(
    (risk.seaIceRisk * iceWeight +
      risk.icebergRisk * bergWeight +
      risk.weatherRisk * weatherWeight +
      risk.oceanCurrentRisk * currentWeight) /
      100
  );

  const riskFactors = [
    {
      name: "Sea-Ice Convergence Risk",
      value: risk.seaIceRisk,
      weight: iceWeight,
      color: risk.seaIceRisk > 70 ? "var(--danger)" : "var(--cyan)",
      limit: "PC4 Max: 75%",
      desc: "Pressure ridge compression and multi-year pack ice consolidation along transit corridor.",
    },
    {
      name: "Iceberg Proximity & Drift Intercept",
      value: risk.icebergRisk,
      weight: bergWeight,
      color: risk.icebergRisk > 70 ? "var(--danger)" : "var(--primary)",
      limit: "CPA Threshold: 10 km",
      desc: "Predicted trajectory interception with ICE-042 (Alpha-Frag) and unclassified tabular fragments.",
    },
    {
      name: "Severe Weather & Katabatic Gale",
      value: risk.weatherRisk,
      weight: weatherWeight,
      color: risk.weatherRisk > 70 ? "var(--danger)" : "#FFD600",
      limit: "Max Wind: 45 kn",
      desc: "Antarctic coastal storm surge, blizzard zero-visibility windows, and freezing spray icing.",
    },
    {
      name: "Ocean Current & Bathymetric Pinches",
      value: risk.oceanCurrentRisk,
      weight: currentWeight,
      color: "var(--cyan)",
      limit: "Shallow Limit: 40 m",
      desc: "Antarctic Circumpolar Current eddies driving fast-ice into narrow straits and shallow soundings.",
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
      {/* Title & Status */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Gauge size={20} color="var(--primary)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>MULTI-OBJECTIVE RISK INTELLIGENCE</h1>
            <span
              className="hud-badge"
              style={{
                background: isSevere ? "rgba(239, 68, 68, 0.2)" : "rgba(16, 185, 129, 0.15)",
                color: isSevere ? "#EF4444" : "#10B981",
              }}
            >
              IMO POLARIS COMPLIANT (DEMO)
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Probabilistic multi-factor risk assessment combining hydrodynamic constraints, SAR radar telemetry, and iceberg drift models.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={rerouteState.isActive ? resetRerouteSimulation : triggerDynamicReroute}
            className={rerouteState.isActive ? "btn-secondary" : "btn-primary"}
            style={{ fontSize: 11 }}
          >
            <Activity size={14} />
            <span>{rerouteState.isActive ? "Reset Risk Telemetry" : "Simulate Hazard Spike"}</span>
          </button>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <div
          className="hud-panel"
          style={{
            padding: "16px",
            borderLeft: `4px solid ${compositeScore > 60 ? "var(--danger)" : "var(--primary)"}`,
          }}
        >
          <div className="hud-label">OVERALL COMPOSITE RISK</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
            <span
              className="font-mono"
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: compositeScore > 60 ? "var(--danger)" : "var(--primary)",
              }}
            >
              {compositeScore}
            </span>
            <span style={{ fontSize: 13, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>/ 100</span>
            <span
              className="hud-badge"
              style={{
                marginLeft: "auto",
                background: compositeScore > 60 ? "rgba(239, 68, 68, 0.2)" : "rgba(16, 185, 129, 0.15)",
                color: compositeScore > 60 ? "#EF4444" : "#10B981",
              }}
            >
              {compositeScore > 60 ? "CRITICAL RISK" : "OPERATIONAL SAFE"}
            </span>
          </div>
        </div>

        <div className="hud-panel" style={{ padding: "16px" }}>
          <div className="hud-label">POLAR CODE RIO INDEX</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
            <span className="font-mono" style={{ fontSize: 32, fontWeight: 800, color: isSevere ? "var(--danger)" : "#10B981" }}>
              {isSevere ? "-14.2" : "+28.4"}
            </span>
            <span style={{ fontSize: 10, color: "var(--muted)" }}>
              {isSevere ? "NEGATIVE (TRANSIT PROHIBITED)" : "POSITIVE (SAFE TO PROCEED)"}
            </span>
          </div>
        </div>

        <div className="hud-panel" style={{ padding: "16px" }}>
          <div className="hud-label">HULL LIMIT MARGIN</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
            <span className="font-mono" style={{ fontSize: 32, fontWeight: 800, color: "var(--cyan)" }}>
              {isSevere ? "0%" : "3.0%"}
            </span>
            <span style={{ fontSize: 10, color: "var(--muted)" }}>PC4 ICE CLASS LIMIT: 75%</span>
          </div>
        </div>

        <div className="hud-panel" style={{ padding: "16px" }}>
          <div className="hud-label">NEXT RE-ASSESSMENT</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
            <span className="font-mono" style={{ fontSize: 24, fontWeight: 700, color: "#FFFFFF" }}>
              T+15 min
            </span>
            <span style={{ fontSize: 10, color: "var(--muted)" }}>NEXT SAR PASS: 12:45 UTC</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Risk Factors (Left) + Spatial Risk Map (Right) */}
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 14, minHeight: "480px" }}>
        {/* Risk Factor Breakdown */}
        <div
          className="hud-panel"
          style={{
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div className="hud-label">DYNAMIC RISK FACTOR CONTRIBUTIONS</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "var(--muted)" }}>
              <Sliders size={12} />
              <span>IMO MULTI-CRITERIA WEIGHTS</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {riskFactors.map((f) => (
              <div
                key={f.name}
                style={{
                  background: "rgba(30, 41, 59, 0.25)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: "12px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {f.value > 70 ? (
                      <AlertTriangle size={15} color="var(--danger)" />
                    ) : (
                      <ShieldCheck size={15} color="#10B981" />
                    )}
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 13, color: "#FFFFFF" }}>
                      {f.name}
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="hud-badge" style={{ fontSize: 9 }}>
                      WEIGHT: {f.weight}%
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: 16,
                        fontWeight: 800,
                        color: f.color,
                      }}
                    >
                      {f.value}/100
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 6, lineHeight: 1.35 }}>
                  {f.desc}
                </p>

                {/* Progress bar */}
                <div
                  style={{
                    width: "100%",
                    height: 6,
                    background: "rgba(15, 17, 21, 0.8)",
                    borderRadius: 3,
                    marginTop: 8,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${f.value}%`,
                      height: "100%",
                      background: f.color,
                      transition: "width 0.4s ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* AI Decision Summary */}
          <div
            style={{
              padding: "12px",
              background: "rgba(247, 147, 26, 0.08)",
              border: "1px solid rgba(247, 147, 26, 0.3)",
              borderRadius: 8,
              marginTop: "auto",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <Info size={14} color="var(--primary)" />
              <span className="hud-label" style={{ color: "var(--primary)" }}>
                AI RISK ENGINE RATIONALE
              </span>
            </div>
            <p style={{ fontSize: 11, color: "var(--foreground)", lineHeight: 1.4 }}>
              {risk.explanation}
            </p>
          </div>
        </div>

        {/* Spatial Risk Corridor Map */}
        <div
          className="hud-panel"
          style={{
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              padding: "12px 16px",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "rgba(11, 13, 17, 0.8)",
              zIndex: 10,
            }}
          >
            <div className="hud-label">SPATIAL RISK ZONES OVERVIEW</div>
            <span className="hud-badge" style={{ background: "rgba(239, 68, 68, 0.15)", color: "#EF4444" }}>
              <ShieldAlert size={10} style={{ display: "inline", marginRight: 4 }} />
              ACTIVE RISK OVERLAYS
            </span>
          </div>
          <div style={{ flex: 1, position: "relative" }}>
            <PolarMap />
          </div>
        </div>
      </div>
    </div>
  );
}
