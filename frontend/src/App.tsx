import { MissionProvider, useMission } from "./context/MissionContext";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";
import { OverviewView } from "./views/OverviewView";
import { NavigationMapView } from "./views/NavigationMapView";
import { SeaIceForecastView } from "./views/SeaIceForecastView";
import { IcebergIntelligenceView } from "./views/IcebergIntelligenceView";
import { RiskIntelligenceView } from "./views/RiskIntelligenceView";
import { RouteOptimizerView } from "./views/RouteOptimizerView";
import { VesselIntelligenceView } from "./views/VesselIntelligenceView";
import { LiveOperationsView } from "./views/LiveOperationsView";
import { HistoricalValidationView } from "./views/HistoricalValidationView";
import { DataSourcesView } from "./views/DataSourcesView";
import { MethodologyView } from "./views/MethodologyView";
import { SystemArchitectureView } from "./views/SystemArchitectureView";
import "./index.css";

function Shell() {
  const { activePage } = useMission();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: "56px 1fr",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        background: "#030304",
      }}
    >
      <Header />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "240px 1fr",
          height: "calc(100vh - 56px)",
          overflow: "hidden",
        }}
      >
        <Sidebar />
        <main
          style={{
            overflowY: "auto",
            overflowX: "hidden",
            height: "100%",
            background: "radial-gradient(ellipse at 50% 0%, #06111C 0%, #030304 80%)",
          }}
        >
          {activePage === "OVERVIEW" && <OverviewView />}
          {activePage === "NAVIGATION_MAP" && <NavigationMapView />}
          {activePage === "SEA_ICE_FORECAST" && <SeaIceForecastView />}
          {activePage === "ICEBERG_INTELLIGENCE" && <IcebergIntelligenceView />}
          {activePage === "RISK_INTELLIGENCE" && <RiskIntelligenceView />}
          {activePage === "ROUTE_OPTIMIZER" && <RouteOptimizerView />}
          {activePage === "VESSEL_INTELLIGENCE" && <VesselIntelligenceView />}
          {activePage === "LIVE_OPERATIONS" && <LiveOperationsView />}
          {activePage === "HISTORICAL_VALIDATION" && <HistoricalValidationView />}
          {activePage === "DATA_SOURCES" && <DataSourcesView />}
          {activePage === "METHODOLOGY" && <MethodologyView />}
          {activePage === "SYSTEM_ARCHITECTURE" && <SystemArchitectureView />}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MissionProvider>
      <Shell />
    </MissionProvider>
  );
}
