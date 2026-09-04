import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type {
  ActivePage,
  EnvironmentalTelemetry,
  IcebergEntity,
  ResearchStation,
  RiskAssessment,
  RouteOption,
  VesselComponent,
  VesselData,
  RerouteSimulationState,
} from "../types";
import { MOCK_VESSELS } from "../services/mockVesselService";
import { MOCK_ICEBERGS } from "../services/mockIcebergService";
import { INITIAL_ENVIRONMENT, SEVERE_ENVIRONMENT } from "../services/mockWeatherService";
import { INITIAL_RISK, SEVERE_RISK } from "../services/mockRiskService";
import { INITIAL_ROUTES } from "../services/mockRouteService";
import { MOCK_STATIONS } from "../services/mockNavigationService";
import {
  apiService,
  CONTRACT_MOCK_ENVIRONMENT,
  CONTRACT_MOCK_RISK,
  CONTRACT_MOCK_ROUTES,
  CONTRACT_MOCK_SIMULATE,
  getApiBaseUrl,
} from "../services/apiService";
import {
  adaptBackendEnvironment,
  adaptBackendRisk,
  adaptBackendRoutes,
  adaptBackendSimulate,
  type BackendSimulateResponse,
} from "../services/apiAdapter";

export interface LayerVisibility {
  seaIce: boolean;
  icebergs: boolean;
  trajectories: boolean;
  uncertainty: boolean;
  riskZones: boolean;
  weather: boolean;
  oceanCurrents: boolean;
  routes: boolean;
  stations: boolean;
}

interface MissionContextType {
  activePage: ActivePage;
  setActivePage: (p: ActivePage) => void;
  vessel: VesselData;
  setVesselId: (id: string) => void;
  allVessels: VesselData[];
  routes: RouteOption[];
  selectedRouteId: string;
  setSelectedRouteId: (id: string) => void;
  recommendedRoute: RouteOption;
  environment: EnvironmentalTelemetry;
  risk: RiskAssessment;
  icebergs: IcebergEntity[];
  selectedIceberg: IcebergEntity | null;
  setSelectedIceberg: (ib: IcebergEntity | null) => void;
  nextHazard: IcebergEntity;
  stations: ResearchStation[];
  timelineHour: number;
  setTimelineHour: (h: number) => void;
  layers: LayerVisibility;
  toggleLayer: (k: keyof LayerVisibility) => void;
  is3DMapMode: boolean;
  setIs3DMapMode: (v: boolean) => void;
  rerouteState: RerouteSimulationState;
  triggerDynamicReroute: () => Promise<void>;
  resetRerouteSimulation: () => void;
  vesselCameraPreset: "FRONT" | "SIDE" | "TOP" | "REAR";
  setVesselCameraPreset: (preset: "FRONT" | "SIDE" | "TOP" | "REAR") => void;
  activeVesselComponent: VesselComponent | null;
  setActiveVesselComponent: (comp: VesselComponent | null) => void;
  // Backend API Integration States & Handlers
  apiMode: "BACKEND_API" | "MOCK_FALLBACK";
  apiStatus: "CONNECTED" | "FALLBACK_DEMO" | "LOADING" | "ERROR";
  apiError: string | null;
  apiBaseUrl: string;
  refreshBackendData: () => Promise<void>;
  activateContractMock: () => void;
}

const MissionContext = createContext<MissionContextType | null>(null);

export function MissionProvider({ children }: { children: ReactNode }) {
  const [activePage, setActivePage] = useState<ActivePage>("OVERVIEW");
  const [vesselId, setVesselIdState] = useState<string>("vessel-indarc");
  const [selectedIceberg, setSelectedIceberg] = useState<IcebergEntity | null>(MOCK_ICEBERGS[0]);
  const [timelineHour, setTimelineHour] = useState<number>(0);
  const [is3DMapMode, setIs3DMapMode] = useState<boolean>(false);
  const [vesselCameraPreset, setVesselCameraPreset] = useState<"FRONT" | "SIDE" | "TOP" | "REAR">("SIDE");

  // API Integration States
  const [apiMode, setApiMode] = useState<"BACKEND_API" | "MOCK_FALLBACK">("MOCK_FALLBACK");
  const [apiStatus, setApiStatus] = useState<"CONNECTED" | "FALLBACK_DEMO" | "LOADING" | "ERROR">("FALLBACK_DEMO");
  const [apiError, setApiError] = useState<string | null>(null);
  const apiBaseUrl = useMemo(() => getApiBaseUrl(), []);

  // Initial Routes initialized via Backend DTO contract (where Route B is recommended by default!)
  const initialAdaptedRoutes = useMemo(() => {
    return adaptBackendRoutes(CONTRACT_MOCK_ROUTES, INITIAL_ROUTES);
  }, []);

  const [routes, setRoutes] = useState<RouteOption[]>(initialAdaptedRoutes.routes);
  const [selectedRouteId, setSelectedRouteId] = useState<string>(initialAdaptedRoutes.recommendedRouteId);

  // Initial Environment & Risk adapted from contract fixtures
  const [baseEnvironment, setBaseEnvironment] = useState<EnvironmentalTelemetry>(() =>
    adaptBackendEnvironment(CONTRACT_MOCK_ENVIRONMENT, INITIAL_ENVIRONMENT)
  );
  const [baseRisk, setBaseRisk] = useState<RiskAssessment>(() =>
    adaptBackendRisk(CONTRACT_MOCK_RISK, INITIAL_RISK)
  );

  const [layers, setLayers] = useState<LayerVisibility>({
    seaIce: true,
    icebergs: true,
    trajectories: true,
    uncertainty: true,
    riskZones: true,
    weather: true,
    oceanCurrents: true,
    routes: true,
    stations: true,
  });

  const [rerouteState, setRerouteState] = useState<RerouteSimulationState>({
    isActive: false,
    step: 0,
    phase: "IDLE",
    logs: [
      { time: "10:15 UTC", event: "Baseline Antarctic SAR radar mosaic ingested.", severity: "INFO" },
      { time: "10:20 UTC", event: "Route B confirmed as optimal navigation corridor.", severity: "SUCCESS" },
    ],
    previousRoute: null,
    newRoute: null,
  });

  // Dynamically resolve the recommended route from the routes list
  const recommendedRoute = useMemo(() => {
    return routes.find((r) => r.status === "RECOMMENDED") || routes[0];
  }, [routes]);

  // Fetch Live Backend Data from GET /environment, GET /risk, GET /routes
  const refreshBackendData = useCallback(async () => {
    setApiStatus("LOADING");
    try {
      const [envData, riskData, routesData] = await Promise.all([
        apiService.getEnvironment(),
        apiService.getRisk(),
        apiService.getRoutes(),
      ]);

      setBaseEnvironment((prev) => adaptBackendEnvironment(envData, prev));
      setBaseRisk((prev) => adaptBackendRisk(riskData, prev));

      const { routes: mappedRoutes, recommendedRouteId } = adaptBackendRoutes(routesData, INITIAL_ROUTES);
      setRoutes(mappedRoutes);
      setSelectedRouteId(recommendedRouteId);

      setApiMode("BACKEND_API");
      setApiStatus("CONNECTED");
      setApiError(null);
    } catch (err: any) {
      console.warn("Backend API unavailable at", getApiBaseUrl(), "— falling back to contract-compliant demo mode:", err?.message);
      setApiMode("MOCK_FALLBACK");
      setApiStatus("FALLBACK_DEMO");
      setApiError(err?.message || "Connection to backend API failed");

      // Ensure contract mock data is applied
      const { routes: mappedRoutes, recommendedRouteId } = adaptBackendRoutes(CONTRACT_MOCK_ROUTES, INITIAL_ROUTES);
      setRoutes(mappedRoutes);
      setSelectedRouteId(recommendedRouteId);
      setBaseEnvironment((prev) => adaptBackendEnvironment(CONTRACT_MOCK_ENVIRONMENT, prev));
      setBaseRisk((prev) => adaptBackendRisk(CONTRACT_MOCK_RISK, prev));
    }
  }, []);

  // Attempt live connection on mount
  useEffect(() => {
    refreshBackendData();
  }, [refreshBackendData]);

  // Explicitly activate contract mock mode for local review
  const activateContractMock = useCallback(() => {
    const { routes: mappedRoutes, recommendedRouteId } = adaptBackendRoutes(CONTRACT_MOCK_ROUTES, INITIAL_ROUTES);
    setRoutes(mappedRoutes);
    setSelectedRouteId(recommendedRouteId);
    setBaseEnvironment(adaptBackendEnvironment(CONTRACT_MOCK_ENVIRONMENT, INITIAL_ENVIRONMENT));
    setBaseRisk(adaptBackendRisk(CONTRACT_MOCK_RISK, INITIAL_RISK));
    setApiMode("MOCK_FALLBACK");
    setApiStatus("FALLBACK_DEMO");
    setApiError(null);
    setRerouteState({
      isActive: false,
      step: 0,
      phase: "IDLE",
      logs: [
        { time: "10:15 UTC", event: "Contract-compliant mock data active (GET /routes: Route B recommended).", severity: "INFO" },
      ],
      previousRoute: null,
      newRoute: null,
    });
  }, []);

  const allVessels = MOCK_VESSELS;
  const baseVessel = useMemo(
    () => allVessels.find((v) => v.id === vesselId) || allVessels[0],
    [vesselId, allVessels]
  );

  // Dynamic vessel telemetry reflecting timeline progression
  const vessel = useMemo(() => {
    const coordsByHour: Record<number, { coord: string; lat: string; lon: string; fuelBurn: number }> = {
      0: { coord: "64°49′S 63°30′W", lat: "64°49.2′S", lon: "63°30.8′W", fuelBurn: 0 },
      12: { coord: "65°12′S 64°02′W", lat: "65°12.1′S", lon: "64°02.4′W", fuelBurn: 3 },
      24: { coord: "65°45′S 64°48′W", lat: "65°45.6′S", lon: "64°48.1′W", fuelBurn: 7 },
      48: { coord: "66°30′S 66°15′W", lat: "66°30.3′S", lon: "66°15.5′W", fuelBurn: 14 },
      72: { coord: "67°15′S 67°45′W", lat: "67°15.8′S", lon: "67°45.2′W", fuelBurn: 22 },
    };
    const tData = coordsByHour[timelineHour] || coordsByHour[0];
    return {
      ...baseVessel,
      coordinates: tData.coord,
      latitude: tData.lat,
      longitude: tData.lon,
      fuelRemainingPct: Math.max(15, baseVessel.fuelRemainingPct - tData.fuelBurn),
    };
  }, [baseVessel, timelineHour]);

  const [activeVesselComponent, setActiveVesselComponent] = useState<VesselComponent | null>(
    baseVessel.components[0] || null
  );

  const setVesselId = (id: string) => {
    setVesselIdState(id);
    const newVessel = allVessels.find((v) => v.id === id);
    if (newVessel && newVessel.components.length > 0) {
      setActiveVesselComponent(newVessel.components[0]);
    }
  };

  // Dynamic icebergs advancing along their predicted drift vectors as timeline advances
  const icebergs = useMemo(() => {
    return MOCK_ICEBERGS.map((ib) => {
      const pts = ib.trajectoryPoints;
      let targetPt = { x: ib.position.x, y: ib.position.y };
      if (pts && pts.length > 0) {
        let idx = 0;
        if (timelineHour === 12) idx = Math.min(1, pts.length - 1);
        else if (timelineHour === 24) idx = Math.min(2, pts.length - 1);
        else if (timelineHour === 48) idx = Math.min(3, pts.length - 1);
        else if (timelineHour >= 72) idx = Math.min(4, pts.length - 1);
        targetPt = pts[idx] || pts[0];
      }

      const uncertaintyScale = 1 + (timelineHour / 72) * 0.9;
      const interceptHours = ib.predictedInterceptHours
        ? Math.max(0, ib.predictedInterceptHours - timelineHour)
        : null;

      return {
        ...ib,
        position: {
          ...ib.position,
          x: targetPt.x,
          y: targetPt.y,
        },
        uncertaintyRadiusKm: Math.round(ib.uncertaintyRadiusKm * uncertaintyScale * 10) / 10,
        predictedInterceptHours: interceptHours,
        status: (interceptHours !== null && interceptHours <= 12 ? "CRITICAL INTERCEPT" : ib.status) as any,
      };
    });
  }, [timelineHour]);

  const activeSelectedIceberg = useMemo(() => {
    if (!selectedIceberg) return icebergs[0];
    return icebergs.find((ib) => ib.id === selectedIceberg.id) || icebergs[0];
  }, [selectedIceberg, icebergs]);

  const nextHazard = useMemo(() => {
    return icebergs.find((ib) => ib.id === "ICE-042") || icebergs[0];
  }, [icebergs]);

  const environment = useMemo(() => {
    if (rerouteState.phase === "UPDATING_RISK" || rerouteState.phase === "TRAJECTORY_INTERCEPT") {
      return SEVERE_ENVIRONMENT;
    }
    if (timelineHour >= 48) {
      return {
        ...baseEnvironment,
        windSpeedKn: 38,
        airTemperatureC: -18.4,
        seaIceConcentrationPct: 84,
        waveHeightM: 4.6,
      };
    }
    return baseEnvironment;
  }, [rerouteState.phase, timelineHour, baseEnvironment]);

  const risk = useMemo(() => {
    if (rerouteState.phase === "UPDATING_RISK" || rerouteState.phase === "TRAJECTORY_INTERCEPT") {
      return SEVERE_RISK;
    }
    if (rerouteState.phase === "REROUTED") {
      return {
        ...baseRisk,
        overallScore: 25,
        overallLevel: "LOW" as const,
        explanation: "Dynamic simulation completed: Switched to Route C. Navigation risk reduced to 25/100.",
      };
    }
    if (timelineHour >= 48) {
      return {
        ...baseRisk,
        overallScore: 42,
        overallLevel: "MEDIUM" as const,
        seaIceRisk: 52,
        weatherRisk: 48,
      };
    }
    return baseRisk;
  }, [rerouteState.phase, timelineHour, baseRisk]);

  const toggleLayer = (k: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  // Interactive Dynamic Rerouting Engine (Consuming POST /simulate)
  const triggerDynamicReroute = async () => {
    const currentRec = routes.find((r) => r.status === "RECOMMENDED") || routes[1] || routes[0];

    setRerouteState({
      isActive: true,
      step: 1,
      phase: "DETECTING",
      logs: [
        { time: "10:24 UTC", event: `High-resolution radar mosaic ingested for ${currentRec.name.split("—")[0].trim()} corridor.`, severity: "INFO" },
      ],
      previousRoute: currentRec,
      newRoute: null,
    });

    let simResponse: BackendSimulateResponse = CONTRACT_MOCK_SIMULATE;
    try {
      // Execute POST /simulate on backend API
      simResponse = await apiService.postSimulate({
        previous_route: currentRec.code === "B" ? "Route B" : currentRec.name,
        new_route: "Route C",
      });
    } catch {
      // Gracefully fall back to teammate's contract mock simulation fixture
      simResponse = CONTRACT_MOCK_SIMULATE;
    }

    // Step 2: Risk map updated
    setTimeout(() => {
      setRerouteState((prev) => ({
        ...prev,
        step: 2,
        phase: "UPDATING_RISK",
        logs: [
          ...prev.logs,
          { time: "10:24 UTC", event: "Severe 38 kn blizzard & multi-year pack ice compression observed along outer perimeter.", severity: "WARN" },
        ],
      }));
    }, 1000);

    // Step 3: Iceberg trajectory updated
    setTimeout(() => {
      setRerouteState((prev) => ({
        ...prev,
        step: 3,
        phase: "TRAJECTORY_INTERCEPT",
        logs: [
          ...prev.logs,
          { time: "10:25 UTC", event: `Iceberg ICE-042 drift vector accelerates towards ${simResponse.previous_route} corridor.`, severity: "ALERT" },
        ],
      }));
    }, 2000);

    // Step 4: Route risk recalculated & optimizer runs
    setTimeout(() => {
      setRerouteState((prev) => ({
        ...prev,
        step: 4,
        phase: "RECALCULATING",
        logs: [
          ...prev.logs,
          { time: "10:26 UTC", event: `${simResponse.previous_route} hazard score breached critical limit (${simResponse.previous_risk} → ${simResponse.new_risk}/100). Executing dynamic reroute...`, severity: "ALERT" },
        ],
      }));
    }, 3000);

    // Step 5: New safe route generated (Route B -> Route C)
    setTimeout(() => {
      const { routes: simRoutes, recommendedRouteId, previousRoute, newRoute } = adaptBackendSimulate(simResponse, routes);
      setRoutes(simRoutes);
      setSelectedRouteId(recommendedRouteId);
      setRerouteState((prev) => ({
        ...prev,
        step: 5,
        phase: "REROUTED",
        logs: [
          ...prev.logs,
          { time: "10:27 UTC", event: `AI Route Optimizer converged: ${simResponse.new_route} now RECOMMENDED (Risk: 25 vs ${simResponse.previous_route} spiked to ${simResponse.new_risk}).`, severity: "SUCCESS" },
        ],
        previousRoute,
        newRoute,
      }));
    }, 4200);
  };

  const resetRerouteSimulation = () => {
    const { routes: baselineRoutes, recommendedRouteId } = adaptBackendRoutes(CONTRACT_MOCK_ROUTES, INITIAL_ROUTES);
    setRoutes(baselineRoutes);
    setSelectedRouteId(recommendedRouteId);
    setRerouteState({
      isActive: false,
      step: 0,
      phase: "IDLE",
      logs: [
        { time: "10:15 UTC", event: "System restored to baseline operational status.", severity: "INFO" },
        { time: "10:20 UTC", event: "Route B confirmed as optimal navigation corridor.", severity: "SUCCESS" },
      ],
      previousRoute: null,
      newRoute: null,
    });
  };

  return (
    <MissionContext.Provider
      value={{
        activePage,
        setActivePage,
        vessel,
        setVesselId,
        allVessels,
        routes,
        selectedRouteId,
        setSelectedRouteId,
        recommendedRoute,
        environment,
        risk,
        icebergs,
        selectedIceberg: activeSelectedIceberg,
        setSelectedIceberg,
        nextHazard,
        stations: MOCK_STATIONS,
        timelineHour,
        setTimelineHour,
        layers,
        toggleLayer,
        is3DMapMode,
        setIs3DMapMode,
        rerouteState,
        triggerDynamicReroute,
        resetRerouteSimulation,
        vesselCameraPreset,
        setVesselCameraPreset,
        activeVesselComponent,
        setActiveVesselComponent,
        apiMode,
        apiStatus,
        apiError,
        apiBaseUrl,
        refreshBackendData,
        activateContractMock,
      }}
    >
      {children}
    </MissionContext.Provider>
  );
}

export function useMission() {
  const ctx = useContext(MissionContext);
  if (!ctx) throw new Error("useMission must be used within a MissionProvider");
  return ctx;
}
