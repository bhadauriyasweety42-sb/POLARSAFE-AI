import { Workflow, Cpu, Brain, Layers, Navigation, ShieldCheck, Compass } from "lucide-react";

export function MethodologyView() {
  const pillars = [
    {
      step: "01",
      title: "SAR Preprocessing & Dual-Polarization Decomposition",
      category: "EARTH OBSERVATION",
      desc: "Raw Sentinel-1 C-band Synthetic Aperture Radar (SAR) Level-1 GRD products undergo Lee speckle filtering, terrain correction, and dual-polarization (HH/HV) ratio calculation to differentiate open leads from deformed multi-year pack ice.",
      math: "σ°_ratio = 10 · log10(σ°_HH / σ°_HV) + β_cal",
      icon: Layers,
    },
    {
      step: "02",
      title: "Deep Learning Sea-Ice Segmentation (U-Net Architecture)",
      category: "COMPUTER VISION",
      desc: "A custom lightweight convolutional U-Net with ResNet-34 backbone segments SAR backscatter into WMO ice concentration classes (Open Water, Grey-White, First-Year Thin/Medium/Thick, and Multi-Year Pack).",
      math: "L_total = L_Dice(y, ŷ) + λ · L_Focal(y, ŷ)",
      icon: Brain,
    },
    {
      step: "03",
      title: "Physics-Informed Iceberg Drift & Kinematic Modeling",
      category: "DYNAMICAL SYSTEMS",
      desc: "Iceberg drift vectors are computed integrating air drag (wind force on sail area), water drag (current force on keel depth), Coriolis acceleration, and sea surface slope tilt.",
      math: "m · (dv/dt + f × v) = F_air + F_water + F_wave + F_tilt",
      icon: Cpu,
    },
    {
      step: "04",
      title: "Uncertainty Corridor & Probability Envelope Modeling",
      category: "PROBABILISTIC REASONING",
      desc: "Because polar weather and ocean current models exhibit ensemble divergence, a Monte Carlo perturbation engine runs 500 drift trajectories, generating 95% confidence corridor ellipses around each iceberg.",
      math: "P(collision | t) = ∬_A N(x(t), Σ(t)) dx dy",
      icon: Compass,
    },
    {
      step: "05",
      title: "Pareto-Optimal Multi-Objective Route Planning (A* Search)",
      category: "DECISION SUPPORT",
      desc: "Pathfinding through dynamic ice uses a customized Multi-Objective A* on a hexagonal polar grid. Cost functions simultaneously minimize transit distance, fuel burn, and IMO Polar Code Risk Index Outcome (RIO).",
      math: "f(n) = w1 · Distance(n) + w2 · Fuel(n) + w3 · (100 - RIO(n))",
      icon: Navigation,
    },
    {
      step: "06",
      title: "Digital Twin Hull-Ice Resistance & Impact Prediction",
      category: "NAVAL ARCHITECTURE",
      desc: "Vessel-specific Polar Class ice resistance is estimated using Lindqvist empirical formulation calibrated with real-time ship strain gauge telemetry and engine power limits.",
      math: "R_ice = R_crush + R_bend + R_submerge(h_ice, σ_flex, B, T)",
      icon: ShieldCheck,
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
            <Workflow size={20} color="var(--primary)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>SCIENTIFIC METHODOLOGY & ALGORITHMS</h1>
            <span className="hud-badge" style={{ background: "rgba(247, 147, 26, 0.15)", color: "var(--primary)" }}>
              SIH26059 SPECIFICATION
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Physics-guided AI algorithms, IMO POLARIS regulatory logic, and satellite SAR computer vision pipelines.
          </p>
        </div>

        <span className="hud-badge" style={{ background: "rgba(56, 189, 248, 0.15)", color: "var(--cyan)" }}>
          PEER-REVIEWED SCIENTIFIC FOUNDATION
        </span>
      </div>

      {/* Methodology Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.step}
              className="hud-panel"
              style={{
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                background: "rgba(15, 17, 21, 0.92)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      fontWeight: 800,
                      color: "var(--primary)",
                      background: "rgba(247, 147, 26, 0.15)",
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    STEP {p.step}
                  </span>
                  <span className="hud-badge" style={{ fontSize: 9, color: "var(--cyan)" }}>
                    {p.category}
                  </span>
                </div>

                <Icon size={18} color="var(--primary)" />
              </div>

              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>{p.title}</h3>
              <p style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.45 }}>{p.desc}</p>

              {/* Formula Box */}
              <div
                style={{
                  marginTop: "auto",
                  padding: "8px 12px",
                  background: "rgba(30, 41, 59, 0.35)",
                  border: "1px solid var(--border)",
                  borderRadius: 6,
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "#FFD600",
                }}
              >
                {p.math}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
