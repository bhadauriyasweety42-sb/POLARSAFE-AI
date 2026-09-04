import { useMission } from "../../context/MissionContext";
import {
  BrainCircuit,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

export function AiIntelligencePanel() {
  const { recommendedRoute, rerouteState, setActivePage } = useMission();

  const isRerouted = rerouteState.phase === "REROUTED";

  return (
    <div
      className="hud-panel hud-panel-orange"
      style={{
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        background: "rgba(15, 17, 21, 0.92)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <BrainCircuit size={18} color="var(--primary)" />
          <span className="hud-title" style={{ fontSize: 13, color: "var(--foreground)" }}>
            AI NAVIGATION INTELLIGENCE
          </span>
        </div>
        <span
          className="hud-badge"
          style={{
            background: "rgba(247, 147, 26, 0.2)",
            color: "var(--primary)",
            border: "1px solid rgba(247, 147, 26, 0.4)",
          }}
        >
          {isRerouted ? "DYNAMIC REROUTE" : "RECOMMENDED"}
        </span>
      </div>

      {/* Recommended Route Badge & Name */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(247, 147, 26, 0.12) 0%, rgba(234, 88, 12, 0.08) 100%)",
          border: "1px solid rgba(247, 147, 26, 0.35)",
          borderRadius: 10,
          padding: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div className="hud-label" style={{ fontSize: 9, color: "var(--primary)" }}>
              RECOMMENDED PASSAGE
            </div>
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: 16,
                fontWeight: 700,
                color: "#FFFFFF",
                marginTop: 2,
              }}
            >
              {recommendedRoute.name}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              background: "rgba(16, 185, 129, 0.2)",
              padding: "4px 8px",
              borderRadius: 6,
              border: "1px solid rgba(16, 185, 129, 0.4)",
            }}
          >
            <ShieldCheck size={13} color="#10B981" />
            <span className="font-mono" style={{ fontSize: 10, fontWeight: 700, color: "#10B981" }}>
              RISK: LOW ({recommendedRoute.riskScore}/100)
            </span>
          </div>
        </div>

        {/* Primary Metrics Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 8,
            marginTop: 12,
            paddingTop: 10,
            borderTop: "1px solid rgba(247, 147, 26, 0.2)",
          }}
        >
          <div>
            <div className="hud-label" style={{ fontSize: 8 }}>EST. DISTANCE</div>
            <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
              {recommendedRoute.distanceKm.toLocaleString()} KM
            </div>
            <div style={{ fontSize: 8, color: "var(--muted)", marginTop: 1 }}>DEMO</div>
          </div>

          <div>
            <div className="hud-label" style={{ fontSize: 8 }}>TRANSIT ETA</div>
            <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)", marginTop: 2 }}>
              {recommendedRoute.etaDays} DAYS
            </div>
            <div style={{ fontSize: 8, color: "var(--muted)", marginTop: 1 }}>DEMO</div>
          </div>

          <div>
            <div className="hud-label" style={{ fontSize: 8 }}>EST. FUEL</div>
            <div className="font-mono" style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF", marginTop: 2 }}>
              {recommendedRoute.fuelTons} MT
            </div>
            <div style={{ fontSize: 8, color: "var(--muted)", marginTop: 1 }}>DEMO</div>
          </div>
        </div>
      </div>

      {/* WHY THIS ROUTE Section */}
      <div>
        <div className="hud-label" style={{ marginBottom: 6, color: "var(--foreground)" }}>
          WHY THIS ROUTE? (EXPLAINABLE REASONING)
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 11 }}>
          <ReasonItem text="Lower predicted hazard exposure along Gerlache passage" />
          <ReasonItem text={isRerouted ? "Safely bypasses ICE-042's 8.5km accelerated drift corridor" : "Avoids projected iceberg intersection corridor with ICE-042"} />
          <ReasonItem text="Maintains vessel operating constraints for Polar Class PC4" />
          <ReasonItem text="Acceptable travel time with 24h weather safety margin" />
          <ReasonItem text="Reduced multi-year pack ice compression risk by 68%" />
        </div>
      </div>

      {/* Action to Full Route Optimizer */}
      <button
        onClick={() => setActivePage("ROUTE_OPTIMIZER")}
        className="btn-secondary"
        style={{ width: "100%", justifyContent: "center", marginTop: 2 }}
      >
        <span>Compare All 3 Alternative Routes</span>
        <ChevronRight size={13} />
      </button>

      {/* Scientific Disclaimer Badge */}
      <div
        style={{
          fontSize: 9,
          color: "var(--muted)",
          fontFamily: "var(--font-mono)",
          textAlign: "center",
          opacity: 0.75,
        }}
      >
        SIMULATED DEMO DATA · POLARSAFE AI PROTOTYPE
      </div>
    </div>
  );
}

function ReasonItem({ text }: { text: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 8, color: "#E2E8F0", lineHeight: 1.35 }}>
      <CheckCircle2 size={13} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
      <span>{text}</span>
    </div>
  );
}
