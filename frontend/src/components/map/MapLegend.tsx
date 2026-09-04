export function MapLegend() {
  return (
    <div
      className="hud-panel"
      style={{
        padding: "8px 14px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontSize: 11,
        fontFamily: "var(--font-mono)",
        background: "rgba(255, 255, 255, 0.94)",
        border: "1px solid #94A3B8",
        boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)",
        flexWrap: "wrap",
        color: "#0F2942",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 14, height: 3, background: "#F7931A", borderRadius: 1 }} />
        <span style={{ color: "#C2410C", fontWeight: 700 }}>ROUTE C (AI RECOMMENDED)</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 14, height: 2.5, background: "#0284C7", borderRadius: 1 }} />
        <span style={{ color: "#0369A1", fontWeight: 600 }}>ROUTE B (ALTERNATIVE)</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 14, height: 2.5, background: "#DC2626", borderRadius: 1 }} />
        <span style={{ color: "#B91C1C", fontWeight: 600 }}>ROUTE A (HIGH RISK)</span>
      </div>

      <div style={{ width: 1, height: 14, background: "#CBD5E1" }} />

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#EA580C",
            boxShadow: "0 0 6px rgba(234, 88, 12, 0.6)",
          }}
        />
        <span style={{ color: "#0F2942", fontWeight: 600 }}>RV IndARC (DEMO)</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span
          style={{
            display: "inline-block",
            width: 0,
            height: 0,
            borderLeft: "5px solid transparent",
            borderRight: "5px solid transparent",
            borderBottom: "9px solid #DC2626",
          }}
        />
        <span style={{ color: "#0F2942", fontWeight: 600 }}>ICEBERG HAZARD</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 12, height: 8, background: "rgba(165, 222, 248, 0.7)", border: "1px solid #0284C7", borderRadius: 2 }} />
        <span style={{ color: "#334155" }}>SEA-ICE PACK</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 10, height: 10, border: "1.5px dashed #DC2626", borderRadius: "50%" }} />
        <span style={{ color: "#334155" }}>UNCERTAINTY CORRIDOR</span>
      </div>
    </div>
  );
}
