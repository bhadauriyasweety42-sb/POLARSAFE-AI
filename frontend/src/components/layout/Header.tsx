import { useEffect, useState, type ReactNode } from "react";
import { useMission } from "../../context/MissionContext";
import {
  Compass,
  Radio,
  Clock,
  Bell,
  User,
  Activity,
  Layers,
} from "lucide-react";

export function Header() {
  const { vessel, rerouteState, setActivePage, apiMode, apiStatus } = useMission();
  const [utcTime, setUtcTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().slice(17, 25) + " UTC");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const hasAlert = rerouteState.phase === "UPDATING_RISK" || rerouteState.phase === "TRAJECTORY_INTERCEPT";

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        background: "rgba(11, 13, 17, 0.94)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(16px)",
        zIndex: 40,
        gap: 16,
      }}
    >
      {/* Brand & Mission Statement */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 260 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "var(--grad-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#030304",
            fontWeight: 800,
            boxShadow: "0 0 14px rgba(247, 147, 26, 0.4)",
          }}
        >
          <Compass size={18} strokeWidth={2.5} />
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 800,
                fontSize: 15,
                letterSpacing: "0.08em",
                color: "var(--foreground)",
              }}
            >
              POLARSAFE<span style={{ color: "var(--primary)" }}>.AI</span>
            </span>
            <span
              className="hud-badge"
              style={{
                background: "rgba(247, 147, 26, 0.15)",
                color: "var(--primary)",
                border: "1px solid rgba(247, 147, 26, 0.3)",
                fontSize: 9,
              }}
            >
              SIH 2026 · SIH26059
            </span>
          </div>
          <div className="hud-label" style={{ fontSize: 9, marginTop: 1, letterSpacing: "0.12em" }}>
            ANTARCTIC NAVIGATION INTELLIGENCE
          </div>
        </div>
      </div>

      {/* Center Operational Telemetry Strip */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          background: "rgba(15, 17, 21, 0.6)",
          padding: "6px 18px",
          borderRadius: 9999,
          border: "1px solid rgba(30, 41, 59, 0.7)",
        }}
      >
        <HeaderItem
          icon={<Compass size={13} color="var(--cyan)" />}
          label="REGION"
          value="ANTARCTICA (SECTOR 10-A)"
        />
        <div style={{ width: 1, height: 18, background: "var(--border)" }} />
        <HeaderItem
          icon={<Activity size={13} color="var(--primary)" />}
          label="VESSEL"
          value={`${vessel.name} (${vessel.isDemo ? "DEMO" : "ACTIVE"})`}
          highlight
        />
        <div style={{ width: 1, height: 18, background: "var(--border)" }} />
        <HeaderItem
          icon={<Radio size={13} color="#10B981" />}
          label="MISSION"
          value="RESEARCH EXPEDITION"
        />
        <div style={{ width: 1, height: 18, background: "var(--border)" }} />
        <HeaderItem
          icon={<span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10B981", boxShadow: "0 0 8px #10B981", display: "inline-block" }} />}
          label="STATUS"
          value="LIVE (DEMO)"
          color="#10B981"
        />
        <div style={{ width: 1, height: 18, background: "var(--border)" }} />
        <HeaderItem
          icon={<Layers size={13} color={apiMode === "BACKEND_API" ? "#10B981" : "var(--muted)"} />}
          label="DATA FEED"
          value={apiMode === "BACKEND_API" ? "LIVE BACKEND API" : apiStatus === "LOADING" ? "CONNECTING..." : "MOCK / DEMO DATA"}
          color={apiMode === "BACKEND_API" ? "#10B981" : undefined}
        />
      </div>

      {/* Right Telemetry & User Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* UTC Clock */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(30, 41, 59, 0.35)",
            padding: "5px 12px",
            borderRadius: 6,
            border: "1px solid var(--border)",
          }}
        >
          <Clock size={13} color="var(--primary)" />
          <span className="font-mono" style={{ fontSize: 12, color: "var(--foreground)", fontWeight: 600 }}>
            {utcTime || "12:00:00 UTC"}
          </span>
        </div>

        {/* Hazard Alert Notification Button */}
        <button
          onClick={() => setActivePage("ROUTE_OPTIMIZER")}
          title="Active Hazard Telemetry"
          style={{
            position: "relative",
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: hasAlert ? "rgba(239, 68, 68, 0.2)" : "rgba(30, 41, 59, 0.4)",
            border: `1px solid ${hasAlert ? "var(--danger)" : "var(--border)"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: hasAlert ? "var(--danger)" : "var(--muted)",
            transition: "all 0.2s ease",
          }}
        >
          <Bell size={15} />
          {hasAlert && (
            <span
              style={{
                position: "absolute",
                top: -2,
                right: -2,
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: "var(--danger)",
                boxShadow: "0 0 8px var(--danger)",
              }}
            />
          )}
        </button>

        {/* User / Watch Officer Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "4px 10px 4px 6px",
            borderRadius: 9999,
            background: "rgba(30, 41, 59, 0.4)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: "var(--surface)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--primary)",
              border: "1px solid rgba(247, 147, 26, 0.4)",
            }}
          >
            <User size={14} />
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.1 }}>NAV-CMD</div>
            <div className="hud-label" style={{ fontSize: 8 }}>DEMO OPERATOR</div>
          </div>
        </div>
      </div>
    </header>
  );
}

function HeaderItem({
  icon,
  label,
  value,
  color,
  highlight,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  color?: string;
  highlight?: boolean;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      {icon}
      <div>
        <div className="hud-label" style={{ fontSize: 8, lineHeight: 1 }}>{label}</div>
        <div
          className="font-mono"
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: color ? color : highlight ? "var(--primary)" : "var(--foreground)",
            marginTop: 2,
            whiteSpace: "nowrap",
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}
