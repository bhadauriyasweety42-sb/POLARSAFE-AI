import { useMission } from "../context/MissionContext";
import { PolarMap } from "../components/map/PolarMap";
import { DecisionLogDrawer } from "../components/panels/DynamicRerouteModal";
import { Route, CheckCircle2, AlertTriangle, Sparkles, Navigation, Fuel, Clock, Gauge } from "lucide-react";
import type { RouteOption } from "../types";

export function RouteOptimizerView() {
  const {
    routes,
    selectedRouteId,
    setSelectedRouteId,
    recommendedRoute,
    rerouteState,
    triggerDynamicReroute,
    resetRerouteSimulation,
  } = useMission();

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
      {/* Title & Actions */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Route size={20} color="var(--primary)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>AI MULTI-OBJECTIVE ROUTE OPTIMIZER</h1>
            <span className="hud-badge" style={{ background: "rgba(247, 147, 26, 0.15)", color: "var(--primary)" }}>
              ROUTE A / B / C PARETO OPTIMAL
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Simultaneous multi-objective trade-off balancing fuel economy, transit speed, sea-ice compression, and iceberg standoff distances.
          </p>
        </div>

        {/* Dynamic Rerouting Action */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={rerouteState.isActive ? resetRerouteSimulation : triggerDynamicReroute}
            className={rerouteState.isActive ? "btn-secondary" : "btn-primary"}
            style={{ fontSize: 11 }}
          >
            <Sparkles size={14} />
            <span>{rerouteState.isActive ? "Reset Simulation" : "Trigger Dynamic Rerouting Demo"}</span>
          </button>
        </div>
      </div>

      {/* Reroute Alert Banner if Active */}
      {rerouteState.isActive && (
        <div
          className="hud-panel"
          style={{
            padding: "12px 16px",
            background: "linear-gradient(90deg, rgba(239, 68, 68, 0.12) 0%, rgba(15, 17, 21, 0.9) 100%)",
            borderLeft: "4px solid var(--danger)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <AlertTriangle size={18} color="var(--danger)" />
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF" }}>
                ACTIVE REROUTING SIMULATION PHASE: {rerouteState.phase}
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>
                {rerouteState.logs[rerouteState.logs.length - 1]?.event || "Optimizing routes under dynamic Antarctic conditions..."}
              </div>
            </div>
          </div>

          <span className="hud-badge" style={{ background: "rgba(239, 68, 68, 0.2)", color: "#EF4444" }}>
            STEP {rerouteState.step} / 5
          </span>
        </div>
      )}

      {/* Routes Grid: Cards for Route A, Route B, Route C (and C-OPT if rerouted) */}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${routes.length}, 1fr)`, gap: 12 }}>
        {routes.map((rt: RouteOption) => {
          const isSelected = selectedRouteId === rt.id;
          const isRec = rt.status === "RECOMMENDED";
          const isDanger = rt.status === "REJECTED / HIGH RISK" || rt.status === "SUPERSEDED";

          return (
            <div
              key={rt.id}
              onClick={() => setSelectedRouteId(rt.id)}
              className="hud-panel"
              style={{
                padding: "16px",
                cursor: "pointer",
                background: isSelected
                  ? isRec
                    ? "linear-gradient(135deg, rgba(247, 147, 26, 0.18) 0%, rgba(15, 17, 21, 0.95) 100%)"
                    : "linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(15, 17, 21, 0.95) 100%)"
                  : "rgba(15, 17, 21, 0.85)",
                border: isSelected
                  ? `1.5px solid ${rt.color}`
                  : "1px solid var(--border)",
                boxShadow: isRec ? "0 0 24px rgba(247, 147, 26, 0.18)" : undefined,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                position: "relative",
              }}
            >
              {/* Badge Header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  className="hud-badge"
                  style={{
                    background: isRec
                      ? "rgba(247, 147, 26, 0.2)"
                      : isDanger
                      ? "rgba(239, 68, 68, 0.2)"
                      : "rgba(56, 189, 248, 0.2)",
                    color: rt.color,
                    fontWeight: 700,
                  }}
                >
                  {rt.label}
                </span>

                {isSelected && (
                  <span style={{ display: "flex", alignItems: "center", gap: 4, color: rt.color, fontSize: 10, fontWeight: 700 }}>
                    <CheckCircle2 size={12} /> ACTIVE SELECTION
                  </span>
                )}
              </div>

              {/* Title */}
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 800, color: "#FFFFFF" }}>{rt.name}</h3>
                <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, lineHeight: 1.35 }}>
                  {rt.description}
                </p>
              </div>

              {/* Key Metrics Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
                <div style={{ background: "rgba(30, 41, 59, 0.3)", padding: "8px 10px", borderRadius: 8 }}>
                  <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
                    <Navigation size={10} /> DISTANCE
                  </div>
                  <div className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                    {rt.distanceKm.toLocaleString()} km
                  </div>
                </div>

                <div style={{ background: "rgba(30, 41, 59, 0.3)", padding: "8px 10px", borderRadius: 8 }}>
                  <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
                    <Clock size={10} /> ESTIMATED ETA
                  </div>
                  <div className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                    {rt.etaDays} Days
                  </div>
                </div>

                <div style={{ background: "rgba(30, 41, 59, 0.3)", padding: "8px 10px", borderRadius: 8 }}>
                  <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
                    <Fuel size={10} /> FUEL CONSUMPTION
                  </div>
                  <div className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
                    {rt.fuelTons} MT
                  </div>
                </div>

                <div style={{ background: "rgba(30, 41, 59, 0.3)", padding: "8px 10px", borderRadius: 8 }}>
                  <div className="hud-label" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 8 }}>
                    <Gauge size={10} /> RISK SCORE
                  </div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: rt.riskScore > 70 ? "var(--danger)" : rt.riskScore > 40 ? "var(--cyan)" : "#10B981",
                      marginTop: 2,
                    }}
                  >
                    {rt.riskScore} / 100
                  </div>
                </div>
              </div>

              {/* Progress Bars for Detailed Factor Exposures */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 10, fontFamily: "var(--font-mono)" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)", marginBottom: 2 }}>
                    <span>PACK ICE EXPOSURE:</span>
                    <span>{rt.iceExposurePct}%</span>
                  </div>
                  <div style={{ width: "100%", height: 3, background: "rgba(30,41,59,0.6)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ width: `${rt.iceExposurePct}%`, height: "100%", background: "var(--cyan)" }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)", marginBottom: 2 }}>
                    <span>ICEBERG HAZARD SCORE:</span>
                    <span>{rt.icebergHazardScore}/100</span>
                  </div>
                  <div style={{ width: "100%", height: 3, background: "rgba(30,41,59,0.6)", borderRadius: 2, overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${rt.icebergHazardScore}%`,
                        height: "100%",
                        background: rt.icebergHazardScore > 60 ? "var(--danger)" : "var(--primary)",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Select Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedRouteId(rt.id);
                }}
                className={isSelected ? "btn-primary" : "btn-secondary"}
                style={{ width: "100%", marginTop: "auto", fontSize: 11, padding: "8px" }}
              >
                {isSelected ? "Engaged Route in ECDIS" : "Select This Route"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Split Map View & Comparative Analysis Table */}
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 14, minHeight: "440px" }}>
        {/* Polar Map with Routes Visual */}
        <div className="hud-panel" style={{ position: "relative", overflow: "hidden", minHeight: "440px" }}>
          <PolarMap />
        </div>

        {/* AI Pareto Trade-Off Analysis */}
        <div
          className="hud-panel"
          style={{
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div className="hud-label">PARETO OPTIMALITY MATRIX</div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11, textAlign: "left" }}>
            <thead>
              <tr className="hud-label" style={{ borderBottom: "1px solid var(--border)" }}>
                <th style={{ padding: "8px 4px" }}>METRIC</th>
                {routes.map((rt) => (
                  <th
                    key={rt.id}
                    style={{
                      padding: "8px 4px",
                      color: rt.status === "RECOMMENDED" ? "var(--primary)" : rt.code === "A" ? "#EF4444" : "var(--cyan)",
                    }}
                  >
                    ROUTE {rt.code}{rt.status === "RECOMMENDED" ? " ★" : ""}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{ fontFamily: "var(--font-mono)" }}>
              <tr style={{ borderBottom: "1px solid rgba(30,41,59,0.4)" }}>
                <td style={{ padding: "8px 4px", color: "var(--muted)" }}>Transit Distance</td>
                {routes.map((rt) => (
                  <td key={rt.id} style={{ padding: "8px 4px", color: rt.status === "RECOMMENDED" ? "var(--primary)" : "var(--foreground)", fontWeight: rt.status === "RECOMMENDED" ? 700 : 400 }}>
                    {rt.distanceKm.toLocaleString()} km
                  </td>
                ))}
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(30,41,59,0.4)" }}>
                <td style={{ padding: "8px 4px", color: "var(--muted)" }}>Transit Duration</td>
                {routes.map((rt) => (
                  <td key={rt.id} style={{ padding: "8px 4px", color: rt.status === "RECOMMENDED" ? "var(--primary)" : "var(--foreground)", fontWeight: rt.status === "RECOMMENDED" ? 700 : 400 }}>
                    {rt.etaDays} Days
                  </td>
                ))}
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(30,41,59,0.4)" }}>
                <td style={{ padding: "8px 4px", color: "var(--muted)" }}>Fuel Burn (MT)</td>
                {routes.map((rt) => (
                  <td key={rt.id} style={{ padding: "8px 4px", color: rt.status === "RECOMMENDED" ? "var(--primary)" : "var(--foreground)", fontWeight: rt.status === "RECOMMENDED" ? 700 : 400 }}>
                    {rt.fuelTons} MT
                  </td>
                ))}
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(30,41,59,0.4)" }}>
                <td style={{ padding: "8px 4px", color: "var(--muted)" }}>Risk Score</td>
                {routes.map((rt) => (
                  <td key={rt.id} style={{
                    padding: "8px 4px",
                    color: rt.riskScore >= 70 ? "var(--danger)" : rt.riskScore >= 40 ? "#F59E0B" : "#10B981",
                    fontWeight: rt.status === "RECOMMENDED" ? 700 : 400,
                  }}>
                    {rt.riskScore}/100
                  </td>
                ))}
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(30,41,59,0.4)" }}>
                <td style={{ padding: "8px 4px", color: "var(--muted)" }}>Iceberg Intercept</td>
                {routes.map((rt) => (
                  <td key={rt.id} style={{
                    padding: "8px 4px",
                    color: rt.riskScore >= 60 ? "var(--danger)" : rt.status === "RECOMMENDED" ? "#10B981" : "var(--foreground)",
                  }}>
                    {rt.riskScore >= 60 ? "CRITICAL" : rt.status === "RECOMMENDED" ? "Safely Diverted" : "Minimal"}
                  </td>
                ))}
              </tr>
              <tr>
                <td style={{ padding: "8px 4px", color: "var(--muted)" }}>Polar Code RIO</td>
                {routes.map((rt) => (
                  <td key={rt.id} style={{
                    padding: "8px 4px",
                    color: rt.riskScore >= 40 ? "#EF4444" : rt.status === "RECOMMENDED" ? "#10B981" : "var(--cyan)",
                    fontWeight: rt.status === "RECOMMENDED" ? 700 : 400,
                  }}>
                    {rt.riskScore >= 40 ? "-12 (Violation)" : rt.status === "RECOMMENDED" ? "+28 (Optimal)" : "+18 (Safe)"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>

          {/* AI Decision Card */}
          <div
            style={{
              marginTop: "auto",
              padding: "12px",
              background: "rgba(247, 147, 26, 0.08)",
              border: "1px solid rgba(247, 147, 26, 0.3)",
              borderRadius: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <Sparkles size={14} color="var(--primary)" />
              <span className="hud-label" style={{ color: "var(--primary)" }}>
                WHY POLARSAFE AI RECOMMENDS {recommendedRoute.name.toUpperCase().split("—")[0].trim()}
              </span>
            </div>
            <p style={{ fontSize: 11, color: "var(--foreground)", lineHeight: 1.4 }}>
              {recommendedRoute.description}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, fontSize: 10, color: "var(--muted)", flexWrap: "wrap" }}>
              <span style={{ color: "#10B981" }}>✓ Risk: {recommendedRoute.riskScore}/100 ({recommendedRoute.riskLevel})</span>
              <span>·</span>
              <span style={{ color: "#10B981" }}>✓ Fuel: {recommendedRoute.fuelTons} MT</span>
              <span>·</span>
              <span style={{ color: "#10B981" }}>✓ IMO Polar Code Compliant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Autonomous Decision Log */}
      <DecisionLogDrawer />
    </div>
  );
}

