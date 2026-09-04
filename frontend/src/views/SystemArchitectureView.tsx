import { Cpu, Server, Satellite, ShieldCheck, Database, Laptop, ArrowDown } from "lucide-react";

export function SystemArchitectureView() {
  const tiers = [
    {
      level: "TIER 01",
      title: "Earth Observation & In-Situ Sensor Ingestion Layer",
      icon: Satellite,
      color: "var(--cyan)",
      components: [
        "Copernicus Sentinel-1 (C-SAR) Dual-Pol",
        "Sentinel-2 Multispectral Optical (MSI)",
        "JAXA AMSR2 3.125 km Microwave Radiometry",
        "ECMWF ERA5 / GFS Atmospheric Telemetry",
        "HYCOM High-Resolution Ocean Surface Currents",
        "Shipboard X-band Marine Radar & AIS Transponder",
      ],
    },
    {
      level: "TIER 02",
      title: "Hybrid Cloud / Shipboard Edge Computing Pipeline",
      icon: Server,
      color: "var(--primary)",
      components: [
        "Shipboard Ruggedized GPU Edge Server (NVIDIA Orin / RTX Polar Spec)",
        "Starlink Maritime & Iridium Certus Bidirectional Sync",
        "Offline-First Autonomous Operation Mode (Zero Cloud Dependency)",
        "Automated SAR Radiometric Calibration & Speckle Filtering",
      ],
    },
    {
      level: "TIER 03",
      title: "AI Perception & Ice Dynamics Physics Engine",
      icon: Cpu,
      color: "#FFD600",
      components: [
        "Lightweight Convolutional U-Net Sea-Ice Segmenter",
        "SAR CFAR Iceberg Target Detection & Classification",
        "Physics-Informed Neural Network (PINN) Drift Extrapolator",
        "Monte Carlo 500-Run Uncertainty Corridor Generator",
      ],
    },
    {
      level: "TIER 04",
      title: "Decision Support & Route Optimization Core",
      icon: Database,
      color: "#10B981",
      components: [
        "Hexagonal Polar Grid Multi-Objective A* Pathfinding",
        "IMO POLARIS Risk Index Outcome (RIO) Safety Enforcer",
        "Real-Time Hazard Intercept & Dynamic Rerouting Engine",
        "Pareto Frontier Evaluator (Fuel vs Time vs Risk)",
      ],
    },
    {
      level: "TIER 05",
      title: "Bridge Human-Machine Interface & ECDIS Broadcast",
      icon: Laptop,
      color: "#38BDF8",
      components: [
        "Antarctic Mission Control WebGL / React UI (PolarSafe AI)",
        "IEC 61174 Standard Marine ECDIS Route Overlay (Route C)",
        "3D Vessel Digital Twin Hull Stress & Resistance Viewer",
        "Watch Officer Alert Notification & Acoustic Alarms",
      ],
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
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Cpu size={20} color="var(--primary)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>SYSTEM ARCHITECTURE & INFRASTRUCTURE</h1>
            <span className="hud-badge" style={{ background: "rgba(247, 147, 26, 0.15)", color: "var(--primary)" }}>
              SIH26059 SPECIFICATION
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Edge-to-satellite hybrid architecture designed for harsh polar environments with offline autonomous survivability.
          </p>
        </div>

        <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10B981" }}>
          OFFLINE-SURVIVABLE ARCHITECTURE
        </span>
      </div>

      {/* Offline Survivability Alert */}
      <div
        className="hud-panel"
        style={{
          padding: "12px 16px",
          background: "rgba(16, 185, 129, 0.08)",
          borderLeft: "4px solid #10B981",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ShieldCheck size={18} color="#10B981" />
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF" }}>
              FAIL-SAFE OFF-GRID DEPLOYMENT READY
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>
              In the event of complete polar satellite blackout (solar storms, high-latitude attenuation), the local edge engine operates autonomously from cached radar and dead reckoning.
            </div>
          </div>
        </div>

        <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.2)", color: "#10B981" }}>
          100% LOCAL EDGE CAPABLE
        </span>
      </div>

      {/* System Tiers Vertical Flow */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {tiers.map((tier, idx) => {
          const Icon = tier.icon;
          return (
            <div key={tier.level} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                className="hud-panel"
                style={{
                  padding: "16px",
                  background: "rgba(15, 17, 21, 0.92)",
                  borderLeft: `4px solid ${tier.color}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Icon size={18} color={tier.color} />
                    <span className="hud-badge" style={{ fontSize: 9, color: tier.color }}>
                      {tier.level}
                    </span>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>{tier.title}</h3>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                  {tier.components.map((comp) => (
                    <div
                      key={comp}
                      style={{
                        background: "rgba(30, 41, 59, 0.3)",
                        border: "1px solid var(--border)",
                        borderRadius: 6,
                        padding: "8px 10px",
                        fontSize: 11,
                        color: "var(--foreground)",
                        fontFamily: "var(--font-mono)",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span style={{ width: 4, height: 4, borderRadius: "50%", background: tier.color }} />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {idx < tiers.length - 1 && (
                <div style={{ display: "flex", justifyContent: "center", padding: "2px 0" }}>
                  <ArrowDown size={14} color="var(--muted)" style={{ opacity: 0.5 }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
