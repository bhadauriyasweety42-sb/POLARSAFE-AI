import React from "react";
import { useMission } from "../../context/MissionContext";
import type { ActivePage } from "../../types";
import {
  LayoutDashboard,
  Map,
  Snowflake,
  TriangleAlert,
  Gauge,
  Route,
  Ship,
  Radio,
  History,
  Database,
  Workflow,
  Cpu,
  ShieldCheck,
  Wifi,
  WifiOff,
  RefreshCw,
} from "lucide-react";

interface NavItem {
  id: ActivePage;
  label: string;
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  badge?: string;
  isAlert?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: "OVERVIEW", label: "Overview", icon: LayoutDashboard },
  { id: "NAVIGATION_MAP", label: "Navigation Map", icon: Map, badge: "HERO" },
  { id: "SEA_ICE_FORECAST", label: "Sea-Ice Forecast", icon: Snowflake },
  { id: "ICEBERG_INTELLIGENCE", label: "Iceberg Intelligence", icon: TriangleAlert, badge: "12 TRACKED" },
  { id: "RISK_INTELLIGENCE", label: "Risk Intelligence", icon: Gauge },
  { id: "ROUTE_OPTIMIZER", label: "Route Optimizer", icon: Route },
  { id: "VESSEL_INTELLIGENCE", label: "Vessel Intelligence", icon: Ship, badge: "3D TWIN" },
  { id: "LIVE_OPERATIONS", label: "Live Operations", icon: Radio },
  { id: "HISTORICAL_VALIDATION", label: "Historical Validation", icon: History },
  { id: "DATA_SOURCES", label: "Data & Sources", icon: Database },
  { id: "METHODOLOGY", label: "Methodology", icon: Workflow },
  { id: "SYSTEM_ARCHITECTURE", label: "System Architecture", icon: Cpu },
];

export function Sidebar() {
  const { activePage, setActivePage, rerouteState, apiStatus, apiMode, refreshBackendData } = useMission();

  return (
    <aside
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#080A0E",
        borderRight: "1px solid var(--border)",
        padding: "14px 10px",
        overflowY: "auto",
        zIndex: 30,
      }}
    >
      {/* Navigation Links */}
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <div
          className="hud-label"
          style={{
            padding: "4px 10px 8px",
            fontSize: 9,
            letterSpacing: "0.18em",
            color: "var(--muted)",
          }}
        >
          MISSION CONSOLE
        </div>

        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          const Icon = item.icon;
          const isRerouteAlert =
            item.id === "ROUTE_OPTIMIZER" &&
            (rerouteState.phase === "UPDATING_RISK" || rerouteState.phase === "TRAJECTORY_INTERCEPT");

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 10px",
                borderRadius: 8,
                background: isActive
                  ? "rgba(247, 147, 26, 0.12)"
                  : isRerouteAlert
                  ? "rgba(239, 68, 68, 0.12)"
                  : "transparent",
                border: isActive
                  ? "1px solid rgba(247, 147, 26, 0.4)"
                  : isRerouteAlert
                  ? "1px solid rgba(239, 68, 68, 0.4)"
                  : "1px solid transparent",
                color: isActive
                  ? "var(--primary)"
                  : isRerouteAlert
                  ? "var(--danger)"
                  : "var(--muted)",
                cursor: "pointer",
                transition: "all 0.15s ease",
                textAlign: "left",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                  e.currentTarget.style.color = "var(--foreground)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = isRerouteAlert ? "rgba(239, 68, 68, 0.12)" : "transparent";
                  e.currentTarget.style.color = isRerouteAlert ? "var(--danger)" : "var(--muted)";
                }
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Icon
                  size={16}
                  color={
                    isActive
                      ? "var(--primary)"
                      : isRerouteAlert
                      ? "var(--danger)"
                      : "var(--muted)"
                  }
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: "0.02em",
                    color: isActive ? "var(--foreground)" : undefined,
                  }}
                >
                  {item.label}
                </span>
              </div>

              {item.badge && (
                <span
                  className="hud-badge"
                  style={{
                    background: isActive ? "rgba(247, 147, 26, 0.2)" : "rgba(30, 41, 59, 0.6)",
                    color: isActive ? "var(--primary)" : "var(--muted)",
                    fontSize: 8,
                    padding: "2px 6px",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Backend API Status Widget */}
      <div
        style={{
          marginTop: 16,
          padding: "12px",
          background: "rgba(15, 17, 21, 0.8)",
          borderRadius: 10,
          border: apiStatus === "CONNECTED"
            ? "1px solid rgba(16, 185, 129, 0.4)"
            : apiStatus === "LOADING"
            ? "1px solid rgba(56, 189, 248, 0.3)"
            : "1px solid var(--border)",
        }}
      >
        {/* API Status Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {apiStatus === "CONNECTED" ? (
              <Wifi size={12} color="#10B981" />
            ) : apiStatus === "LOADING" ? (
              <RefreshCw size={12} color="var(--cyan)" className="radar-sweep" />
            ) : (
              <WifiOff size={12} color="var(--muted)" />
            )}
            <span className="hud-label" style={{ fontSize: 9, color: "var(--foreground)" }}>
              BACKEND API
            </span>
          </div>
          <span
            style={{
              fontSize: 8,
              fontFamily: "var(--font-mono)",
              fontWeight: 700,
              color: apiStatus === "CONNECTED"
                ? "#10B981"
                : apiStatus === "LOADING"
                ? "var(--cyan)"
                : "var(--muted)",
            }}
          >
            {apiStatus === "CONNECTED" ? "LIVE" : apiStatus === "LOADING" ? "SYNC..." : "DEMO"}
          </span>
        </div>

        {/* Mode Label */}
        <div
          style={{
            fontSize: 9,
            fontFamily: "var(--font-mono)",
            color: apiMode === "BACKEND_API" ? "#10B981" : "var(--primary)",
            marginBottom: 6,
            padding: "3px 6px",
            background: apiMode === "BACKEND_API"
              ? "rgba(16, 185, 129, 0.1)"
              : "rgba(247, 147, 26, 0.1)",
            borderRadius: 4,
            textAlign: "center",
          }}
        >
          {apiMode === "BACKEND_API" ? "● LIVE API DATA" : "● CONTRACT MOCK DATA"}
        </div>

        {/* System Status Indicators */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 9, fontFamily: "var(--font-mono)", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#10B981", boxShadow: "0 0 5px #10B981", flexShrink: 0 }} />
            <span style={{ color: "var(--muted)" }}>Navigation Mode Active</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#10B981", boxShadow: "0 0 5px #10B981", flexShrink: 0 }} />
            <span style={{ color: "var(--muted)" }}>Route Optimizer Online</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <ShieldCheck size={9} color="#10B981" />
            <span style={{ color: "var(--muted)" }}>IMO Polar Code (2021)</span>
          </div>
        </div>

        {/* Reconnect Button */}
        <button
          onClick={refreshBackendData}
          style={{
            width: "100%",
            fontSize: 9,
            fontFamily: "var(--font-mono)",
            color: "var(--muted)",
            background: "rgba(30, 41, 59, 0.4)",
            border: "1px solid var(--border)",
            borderRadius: 5,
            padding: "4px 8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            transition: "all 0.15s ease",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "var(--foreground)"; e.currentTarget.style.borderColor = "var(--primary)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}
        >
          <RefreshCw size={9} />
          <span>Refresh Backend</span>
        </button>

        <div
          style={{
            marginTop: 8,
            paddingTop: 6,
            borderTop: "1px solid rgba(30, 41, 59, 0.6)",
            fontSize: 8,
            color: "var(--muted)",
            fontFamily: "var(--font-mono)",
            textAlign: "center",
          }}
        >
          POLARSAFE AI v0.1 · SIH26059
          <div style={{ opacity: 0.6, marginTop: 2 }}>FOR RESEARCH USE ONLY</div>
        </div>
      </div>
    </aside>
  );
}
