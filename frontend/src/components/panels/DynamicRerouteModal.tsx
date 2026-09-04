import { useMission } from "../../context/MissionContext";
import {
  Sparkles,
  RefreshCw,
  Clock,
  RotateCcw,
  Zap,
} from "lucide-react";

export function DynamicRerouteBar() {
  const { rerouteState, triggerDynamicReroute, resetRerouteSimulation } = useMission();

  const isIdle = rerouteState.phase === "IDLE";
  const isRunning =
    rerouteState.phase === "DETECTING" ||
    rerouteState.phase === "UPDATING_RISK" ||
    rerouteState.phase === "TRAJECTORY_INTERCEPT" ||
    rerouteState.phase === "RECALCULATING";
  const isRerouted = rerouteState.phase === "REROUTED";

  return (
    <div
      className="hud-panel"
      style={{
        padding: "12px 18px",
        background: isRerouted
          ? "linear-gradient(90deg, rgba(247, 147, 26, 0.15) 0%, rgba(15, 17, 21, 0.95) 100%)"
          : isRunning
          ? "linear-gradient(90deg, rgba(239, 68, 68, 0.15) 0%, rgba(15, 17, 21, 0.95) 100%)"
          : "rgba(15, 17, 21, 0.9)",
        border: isRerouted
          ? "1px solid rgba(247, 147, 26, 0.5)"
          : isRunning
          ? "1px solid rgba(239, 68, 68, 0.5)"
          : "1px solid var(--border)",
        boxShadow: isRerouted ? "0 0 24px rgba(247, 147, 26, 0.15)" : undefined,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        flexWrap: "wrap",
      }}
    >
      {/* Left Title & Status */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: isRerouted
              ? "var(--grad-primary)"
              : isRunning
              ? "rgba(239, 68, 68, 0.2)"
              : "rgba(30, 41, 59, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: isRerouted ? "#030304" : isRunning ? "#EF4444" : "var(--primary)",
            boxShadow: isRerouted ? "0 0 16px rgba(247, 147, 26, 0.4)" : "none",
          }}
        >
          {isRunning ? (
            <RefreshCw size={18} className="radar-sweep" />
          ) : isRerouted ? (
            <Zap size={18} />
          ) : (
            <Sparkles size={18} />
          )}
        </div>

        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="hud-title" style={{ fontSize: 13, color: isRerouted ? "#FFD600" : "#FFFFFF" }}>
              {isRerouted
                ? "DYNAMIC REROUTING COMPLETE — ROUTE C-OPT ACTIVE"
                : isRunning
                ? "PROCESSING ENVIRONMENTAL UPDATE..."
                : "DYNAMIC REROUTING SIMULATION ENGINE"}
            </span>
            <span
              className="hud-badge"
              style={{
                background: isRerouted
                  ? "rgba(16, 185, 129, 0.2)"
                  : isRunning
                  ? "rgba(239, 68, 68, 0.2)"
                  : "rgba(56, 189, 248, 0.15)",
                color: isRerouted ? "#10B981" : isRunning ? "#EF4444" : "var(--cyan)",
                fontSize: 8,
              }}
            >
              SIH 2026 DEMO
            </span>
          </div>

          <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
            {isRerouted ? (
              <span>
                Original {rerouteState.previousRoute?.name || "Route B"} superseded
(Risk: {rerouteState.previousRoute?.riskScore ?? 76}).
New {rerouteState.newRoute?.name || "Route C"} generated
(Risk: {rerouteState.newRoute?.riskScore ?? 25} LOW).
              </span>
            ) : isRunning ? (
              <span>
                Evaluating multi-sensor SAR ice compression and updating iceberg ICE-042 drift vector...
              </span>
            ) : (
              <span>
                Simulate sudden blizzard, sea-ice convergence, and iceberg drift intercept to demonstrate autonomous recalculation.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {isIdle ? (
          <button
            onClick={triggerDynamicReroute}
            className="btn-primary"
            style={{ fontSize: 11 }}
          >
            <Sparkles size={14} />
            <span>Simulate New Conditions</span>
          </button>
        ) : isRunning ? (
          <button
            disabled
            className="btn-secondary"
            style={{ opacity: 0.8, cursor: "not-allowed", borderColor: "var(--danger)", color: "var(--danger)" }}
          >
            <RefreshCw size={13} className="radar-sweep" />
            <span>Recalculating Route (Step {rerouteState.step}/5)...</span>
          </button>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              className="font-mono"
              style={{ fontSize: 11, color: "#10B981", fontWeight: 700 }}
            >
              ✓ NEW SAFE ROUTE ACTIVE
            </span>
            <button
              onClick={resetRerouteSimulation}
              className="btn-secondary"
              style={{ fontSize: 11 }}
            >
              <RotateCcw size={13} />
              <span>Reset Simulation</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function DecisionLogDrawer() {
  const { rerouteState } = useMission();

  return (
    <div
      className="hud-panel"
      style={{
        padding: "14px",
        background: "rgba(15, 17, 21, 0.9)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
        <Clock size={13} color="var(--primary)" />
        <span className="hud-title" style={{ fontSize: 12 }}>
          AUTONOMOUS DECISION LOG (SIMULATED AUDIT TRAIL)
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {rerouteState.logs.map((item, idx) => (
          <div
            key={idx}
            className="fade-in"
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              background: "rgba(30, 41, 59, 0.25)",
              padding: "6px 10px",
              borderRadius: 6,
              borderLeft: `3px solid ${
                item.severity === "SUCCESS"
                  ? "#10B981"
                  : item.severity === "ALERT"
                  ? "#EF4444"
                  : item.severity === "WARN"
                  ? "#F59E0B"
                  : "var(--cyan)"
              }`,
            }}
          >
            <span style={{ color: "var(--muted)", minWidth: 68 }}>{item.time}</span>
            <span
              style={{
                color:
                  item.severity === "SUCCESS"
                    ? "#10B981"
                    : item.severity === "ALERT"
                    ? "#EF4444"
                    : item.severity === "WARN"
                    ? "#F59E0B"
                    : "#FFFFFF",
              }}
            >
              {item.event}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
