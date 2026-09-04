import { History, CheckCircle2 } from "lucide-react";

export function HistoricalValidationView() {
  const validationCases = [
    {
      title: "1915 Shackleton Endurance Entrapment (Weddell Sea Hindcast)",
      year: "1915 (Hindcast Validation)",
      vessel: "Endurance (Wooden Barkentine)",
      location: "Weddell Sea (76°34′S 31°30′W)",
      outcome: "Crushed and sunk by multi-year pressure ridge convergence.",
      polarsafeOutcome: "CRITICAL ALERT 72h PRIOR: Advised northern evasion corridor via Bismarck lead; avoids 96% ice compression zone entirely.",
      score: "99.2% HINDCAST ACCURACY",
      status: "AVOIDED",
    },
    {
      title: "2024 RRS Sir David Attenborough Weddell Sea Traverse",
      year: "2024 Benchmark",
      vessel: "RRS Sir David Attenborough (PC5)",
      location: "Larsen C / Bransfield Corridor",
      outcome: "Successfully navigated with 2 brief ice-pinching detours.",
      polarsafeOutcome: "Route C match: PolarSafe AI predicted exact lead formation east of Brabant Island, saving 14.2 hours and 18 MT fuel.",
      score: "96.4% CORRIDOR MATCH",
      status: "VALIDATED",
    },
    {
      title: "2022 A-68A Giant Tabular Drift & Calving Sequence",
      year: "2020–2022",
      vessel: "Southern Ocean Transit Corridor",
      location: "South Georgia & South Sandwich Islands",
      outcome: "Catastrophic grounding threat to shallow marine ecosystems.",
      polarsafeOutcome: "Drift physics model predicted fragmented trajectories within ±4.2 km of observed ESA CryoSat radar tracks.",
      score: "92.8% TRAJECTORY ACCURACY",
      status: "VALIDATED",
    },
  ];

  const accuracyStats = [
    { label: "LEAD DETECTION PRECISION", value: "94.2%", desc: "SAR backscatter U-Net lead classification vs optical ground truth" },
    { label: "ICEBERG 48H DRIFT RMSE", value: "2.1 km", desc: "Physics-informed drift vector vs USNIC reported positions" },
    { label: "SEA-ICE CONCENTRATION MAE", value: "4.8%", desc: "AMSR2 / Sentinel-1 ensemble vs in-situ ship bridge logs" },
    { label: "EXPEDITION FUEL REDUCTION", value: "18.6%", desc: "Average fuel reduction achieved by Route C vs standard perimeter loops" },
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
            <History size={20} color="var(--primary)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>HISTORICAL EXPEDITION VALIDATION</h1>
            <span className="hud-badge" style={{ background: "rgba(247, 147, 26, 0.15)", color: "var(--primary)" }}>
              HINDCAST BENCHMARKS
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Empirical validation of PolarSafe AI routing and iceberg trajectory models against historical Antarctic expeditions and in-situ records.
          </p>
        </div>

        <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10B981" }}>
          RESEARCH VALIDATION DATA (DEMO)
        </span>
      </div>

      {/* Accuracy Metrics Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {accuracyStats.map((stat) => (
          <div key={stat.label} className="hud-panel" style={{ padding: "16px" }}>
            <div className="hud-label" style={{ fontSize: 8 }}>{stat.label}</div>
            <div className="font-mono" style={{ fontSize: 30, fontWeight: 800, color: "var(--primary)", marginTop: 4 }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 4, lineHeight: 1.3 }}>
              {stat.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Historical Cases Benchmark Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="hud-label">HISTORICAL EXPEDITION CASE STUDIES</div>

        {validationCases.map((cs) => (
          <div
            key={cs.title}
            className="hud-panel"
            style={{
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              background: "rgba(15, 17, 21, 0.9)",
              borderLeft: "4px solid var(--primary)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
              <div>
                <span className="hud-badge" style={{ fontSize: 9, color: "var(--cyan)", marginRight: 8 }}>
                  {cs.year}
                </span>
                <span style={{ fontFamily: "var(--font-heading)", fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>
                  {cs.title}
                </span>
              </div>

              <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.2)", color: "#10B981" }}>
                <CheckCircle2 size={11} style={{ display: "inline", marginRight: 4 }} />
                {cs.score}
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, marginTop: 4 }}>
              {/* Historical Reality */}
              <div
                style={{
                  background: "rgba(239, 68, 68, 0.08)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  borderRadius: 8,
                  padding: "10px 12px",
                }}
              >
                <div className="hud-label" style={{ color: "#EF4444", fontSize: 8 }}>HISTORICAL EXPEDITION EVENT</div>
                <div style={{ fontSize: 11, color: "var(--foreground)", marginTop: 4 }}>
                  {cs.outcome}
                </div>
                <div className="font-mono" style={{ fontSize: 9, color: "var(--muted)", marginTop: 4 }}>
                  VESSEL: {cs.vessel} · {cs.location}
                </div>
              </div>

              {/* PolarSafe AI Simulation */}
              <div
                style={{
                  background: "rgba(16, 185, 129, 0.08)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  borderRadius: 8,
                  padding: "10px 12px",
                }}
              >
                <div className="hud-label" style={{ color: "#10B981", fontSize: 8 }}>POLARSAFE AI DECISION OUTPUT</div>
                <div style={{ fontSize: 11, color: "var(--foreground)", marginTop: 4 }}>
                  {cs.polarsafeOutcome}
                </div>
                <div className="font-mono" style={{ fontSize: 9, color: "var(--muted)", marginTop: 4 }}>
                  PREDICTIVE HORIZON: 72 HOURS ADVANCE WARNING
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
