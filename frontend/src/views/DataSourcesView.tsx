import { useState } from "react";
import { MOCK_DATA_SOURCES } from "../services/mockDataSourceService";
import { Database } from "lucide-react";
import type { DataSourceItem } from "../types";

export function DataSourcesView() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const categories = ["ALL", "SATELLITE DATA", "SEA-ICE DATA", "ICEBERG DATA", "WEATHER DATA", "OCEAN DATA"];

  const filteredSources = activeCategory === "ALL"
    ? MOCK_DATA_SOURCES
    : MOCK_DATA_SOURCES.filter((s: DataSourceItem) => s.category === activeCategory);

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
            <Database size={20} color="var(--cyan)" />
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>EARTH OBSERVATION & DATA SOURCES</h1>
            <span className="hud-badge" style={{ background: "rgba(56, 189, 248, 0.15)", color: "var(--cyan)" }}>
              {MOCK_DATA_SOURCES.length} INGESTION PIPELINES
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
            Multi-constellation synthetic aperture radar (SAR), radiometry, and oceanographic hindcast data feeds.
          </p>
        </div>

        <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10B981" }}>
          ALL CHANNELS OPERATIONAL (DEMO)
        </span>
      </div>

      {/* Filter Category Chips */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {categories.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "6px 14px",
                borderRadius: 9999,
                background: isSelected ? "var(--grad-primary)" : "rgba(30, 41, 59, 0.35)",
                color: isSelected ? "#030304" : "var(--muted)",
                border: isSelected ? "none" : "1px solid var(--border)",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                fontWeight: isSelected ? 700 : 500,
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Ingestion Data Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {filteredSources.map((source: DataSourceItem) => (
          <div
            key={source.id}
            className="hud-panel"
            style={{
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              background: "rgba(15, 17, 21, 0.9)",
              borderLeft: "3px solid var(--cyan)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span className="hud-badge" style={{ fontSize: 9, color: "var(--cyan)" }}>
                {source.category}
              </span>
              <span className="hud-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10B981" }}>
                ● {source.status}
              </span>
            </div>

            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>{source.name}</h3>
              <div style={{ fontSize: 11, color: "var(--primary)", fontFamily: "var(--font-mono)", marginTop: 2 }}>
                PROVIDER: {source.provider}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, background: "rgba(30, 41, 59, 0.25)", padding: "10px", borderRadius: 8 }}>
              <div>
                <div className="hud-label" style={{ fontSize: 8 }}>SENSOR TYPE</div>
                <div style={{ fontSize: 11, color: "var(--foreground)", marginTop: 2 }}>
                  {source.sensorType}
                </div>
              </div>
              <div>
                <div className="hud-label" style={{ fontSize: 8 }}>UPDATE CADENCE</div>
                <div className="font-mono" style={{ fontSize: 11, color: "var(--cyan)", marginTop: 2 }}>
                  {source.updateCadence}
                </div>
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <div className="hud-label" style={{ fontSize: 8 }}>SPATIAL RESOLUTION</div>
                <div className="font-mono" style={{ fontSize: 11, color: "#FFFFFF", marginTop: 2 }}>
                  {source.spatialResolution}
                </div>
              </div>
            </div>

            <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.4 }}>
              <span style={{ color: "var(--foreground)", fontWeight: 600 }}>Mission Role: </span>
              {source.missionUsage}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
