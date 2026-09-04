import { useMission } from "../../context/MissionContext";
import { Wind, ThermometerSnowflake, Waves, Snowflake } from "lucide-react";

export function EnvironmentalCard() {
  const { environment, rerouteState } = useMission();

  const isSevere =
    rerouteState.phase === "UPDATING_RISK" ||
    rerouteState.phase === "TRAJECTORY_INTERCEPT";

  return (
    <div
      className="hud-panel"
      style={{
        padding: "14px",
        background: "rgba(15, 17, 21, 0.9)",
        border: isSevere ? "1px solid rgba(239, 68, 68, 0.4)" : "1px solid var(--border)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span className="hud-title" style={{ fontSize: 12 }}>
          ENVIRONMENTAL CONDITIONS
        </span>
        <span className="hud-badge" style={{ background: "rgba(56, 189, 248, 0.15)", color: "var(--cyan)", fontSize: 8 }}>
          DEMO / SIMULATED
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {/* Wind */}
        <div
          style={{
            background: "rgba(30, 41, 59, 0.35)",
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid var(--border)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Wind size={13} color="var(--primary)" />
            <span className="hud-label" style={{ fontSize: 8 }}>WIND</span>
          </div>
          <div className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
            {environment.windSpeedKn} kn {environment.windDirection.split(" ")[0]}
          </div>
          <div style={{ fontSize: 8, color: "var(--muted)", marginTop: 2 }}>
            SWELL {environment.waveHeightM}m
          </div>
        </div>

        {/* Temperature */}
        <div
          style={{
            background: "rgba(30, 41, 59, 0.35)",
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid var(--border)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <ThermometerSnowflake size={13} color="var(--cyan)" />
            <span className="hud-label" style={{ fontSize: 8 }}>AIR TEMP</span>
          </div>
          <div className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
            {environment.airTemperatureC}°C
          </div>
          <div style={{ fontSize: 8, color: "var(--muted)", marginTop: 2 }}>
            SEA {environment.waterTemperatureC}°C
          </div>
        </div>

        {/* Ocean Current */}
        <div
          style={{
            background: "rgba(30, 41, 59, 0.35)",
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid var(--border)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Waves size={13} color="var(--cyan)" />
            <span className="hud-label" style={{ fontSize: 8 }}>OCEAN CURRENT</span>
          </div>
          <div className="font-mono" style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>
            {environment.oceanCurrentSpeedKn} kn {environment.oceanCurrentDirection.split(" ")[0]}
          </div>
          <div style={{ fontSize: 8, color: "var(--muted)", marginTop: 2 }}>
            HYCOM 1/12°
          </div>
        </div>

        {/* Sea-Ice Concentration */}
        <div
          style={{
            background: "rgba(30, 41, 59, 0.35)",
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid var(--border)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Snowflake size={13} color={isSevere ? "var(--danger)" : "var(--primary)"} />
            <span className="hud-label" style={{ fontSize: 8 }}>SEA-ICE</span>
          </div>
          <div
            className="font-mono"
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: isSevere ? "var(--danger)" : "#FFFFFF",
              marginTop: 4,
            }}
          >
            {environment.seaIceConcentrationPct}%
          </div>
          <div style={{ fontSize: 8, color: isSevere ? "var(--danger)" : "var(--muted)", marginTop: 2 }}>
            {isSevere ? "SEVERE COMPRESSION" : "CONCENTRATION"}
          </div>
        </div>
      </div>
    </div>
  );
}
