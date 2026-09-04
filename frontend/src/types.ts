// =============================================================================
// POLARSAFE AI — Unified Type Definitions
// =============================================================================

// ---------------------------------------------------------------------------
// Legacy types (kept for backward compat with old components)
// ---------------------------------------------------------------------------

export type ActiveView =
  | "COMMAND CENTER"
  | "ROUTE PLANNER"
  | "VESSEL INTELLIGENCE"
  | "ENVIRONMENT"
  | "ICEBERG INTELLIGENCE"
  | "SEA-ICE FORECAST"
  | "HISTORY"
  | "VESSEL TWIN"
  | "VESSEL INTERIOR"
  | "DYNAMIC REROUTING"
  | "VESSEL COMPARISON";

export type RouteLabel = "SAFEST" | "BALANCED" | "FASTEST";
export type RouteStatus = "RECOMMENDED" | "SAFE" | "ALTERNATIVE" | "HIGH RISK";

export interface RouteItem {
  name: string;
  risk: number;
  fuel: number;
  eta_hours: number;
  label: RouteLabel;
  status: RouteStatus;
  description: string;
}

export interface EnvironmentResponse {
  sea_ice: { risk: number; concentration: number };
  iceberg: { risk: number; count: number };
  weather: { risk: number; wind_speed: number; temperature: number };
  ocean: { risk: number; current_speed: number };
}

export interface RiskResponse {
  sea_ice_risk: number;
  iceberg_risk: number;
  weather_risk: number;
  ocean_risk: number;
  overall_risk: number;
}

export interface RoutesResponse {
  recommended_route: string;
  routes: RouteItem[];
}

export interface SimulationResponse {
  previous_route: string;
  new_route: string;
  previous_risk: number;
  new_risk: number;
  reason: string;
}

export type VesselCategory =
  | "ICEBREAKER"
  | "RESEARCH"
  | "RESUPPLY"
  | "HEAVYLIFT"
  | "EXPEDITION"
  | "YACHT"
  | "SUPPORT";

export type SpecConfidence = "REFERENCE" | "REPRESENTATIVE" | "SIMULATED DEMO DATA";

export type CameraPreset =
  | "EXTERIOR"
  | "BRIDGE"
  | "PORT SIDE"
  | "STARBOARD"
  | "STERN"
  | "BOW"
  | "TOP DECK"
  | "UNDERWAY";

export type TwinMode = "EXTERIOR" | "CUTAWAY" | "DECK";

export type TourSpace =
  | "EXTERIOR"
  | "BRIDGE"
  | "SCIENCE LAB"
  | "ENGINEERING"
  | "CARGO DECK"
  | "HELIDECK"
  | "MESS"
  | "CABINS"
  | "SCIENCE OPERATIONS"
  | "CONTROL ROOM";

export interface VesselProfile {
  id: string;
  callsign: string;
  name: string;
  category: VesselCategory;
  classLabel: string;
  mission: string;
  iceClass: string;
  references: string[];
  specNote: SpecConfidence;
  lengthM?: number;
  beamM?: number;
  draftM?: number;
  displacementT?: number;
  economicSpeedKn?: number;
  maxSpeedKn?: string;
  icebreaking?: string;
  rangeNm?: string;
  enduranceDays?: number;
  passengers?: number;
  crew?: number;
  cargoT?: number;
  capabilities: Record<string, number>;
  spaces: TourSpace[];
  status: string;
  speedKn: number;
  heading: number;
  depthM: string;
  fuelPct: number;
  iceLoad: string;
  engine: string;
}

export interface VesselTelemetry {
  id: string;
  name: string;
  coordinates: string;
  latitude: string;
  longitude: string;
  heading: number;
  speedKnots: number;
  status: "OPERATIONAL" | "STANDBY" | "EMERGENCY";
  destination: string;
  destCoordinates: string;
}

// ---------------------------------------------------------------------------
// New PolarSafe AI Types
// ---------------------------------------------------------------------------

export type ActivePage =
  | "OVERVIEW"
  | "NAVIGATION_MAP"
  | "SEA_ICE_FORECAST"
  | "ICEBERG_INTELLIGENCE"
  | "RISK_INTELLIGENCE"
  | "ROUTE_OPTIMIZER"
  | "VESSEL_INTELLIGENCE"
  | "LIVE_OPERATIONS"
  | "HISTORICAL_VALIDATION"
  | "DATA_SOURCES"
  | "METHODOLOGY"
  | "SYSTEM_ARCHITECTURE";

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface RouteOption {
  id: string;
  name: string;
  code: "A" | "B" | "C" | "C_OPT";
  status: "RECOMMENDED" | "ALTERNATIVE" | "REJECTED / HIGH RISK" | "SUPERSEDED";
  label: string;
  distanceKm: number;
  etaDays: number;
  fuelTons: number;
  riskScore: number;
  riskLevel: RiskLevel;
  iceExposurePct: number;
  icebergHazardScore: number;
  weatherExposureScore: number;
  description: string;
  color: string;
  pathD: string;
  isSimulated?: boolean;
}

export interface IcebergEntity {
  id: string;
  name: string;
  classification: "A-23A FRAGMENT" | "TABULAR GIANT" | "PINNACLED" | "BERGY BIT" | "GROWLER FIELD" | "CALVED DOME";
  position: { lat: string; lon: string; x: number; y: number };
  sizeKm: string;
  driftSpeedKnots: number;
  driftHeading: number;
  riskLevel: RiskLevel;
  predictedInterceptHours: number | null;
  closestApproachKm: number;
  status: "TRACKED" | "CRITICAL INTERCEPT" | "MONITORED" | "DRIFTING AWAY";
  uncertaintyRadiusKm: number;
  trajectoryPoints: { x: number; y: number }[];
  radarReflectivity: string;
}

export interface ResearchStation {
  id: string;
  name: string;
  country: string;
  coordinates: string;
  x: number;
  y: number;
  type: "PERMANENT" | "SUMMER ONLY";
}

export interface EnvironmentalTelemetry {
  windSpeedKn: number;
  windDirection: string;
  airTemperatureC: number;
  waterTemperatureC: number;
  oceanCurrentSpeedKn: number;
  oceanCurrentDirection: string;
  seaIceConcentrationPct: number;
  waveHeightM: number;
  visibilityKm: number;
  barometricPressureHpa: number;
  observationTime: string;
  isSimulated: boolean;
}

export interface RiskAssessment {
  overallScore: number;
  overallLevel: RiskLevel;
  seaIceRisk: number;
  icebergRisk: number;
  weatherRisk: number;
  oceanCurrentRisk: number;
  vesselConstraintRisk: number;
  explanation: string;
  lastCalculated: string;
}

export interface VesselComponent {
  id: string;
  name: string;
  system: "HULL" | "PROPULSION" | "NAVIGATION" | "RESEARCH" | "LOGISTICS";
  functionDescription: string;
  operationalImportance: string;
  position3D: [number, number, number];
  status: "NOMINAL" | "ACTIVE" | "OPTIMAL";
}

export interface VesselData {
  id: string;
  name: string;
  callsign: string;
  category: "POLAR_RESEARCH" | "HEAVY_ICEBREAKER" | "EXPEDITION_SURVEY";
  iceClass: string;
  maxSpeedKnots: number;
  cruisingSpeedKnots: number;
  currentSpeedKnots: number;
  currentHeading: number;
  fuelCapacityTons: number;
  fuelRemainingPct: number;
  coordinates: string;
  latitude: string;
  longitude: string;
  lengthM: number;
  beamM: number;
  draftM: number;
  displacementTons: number;
  iceCapabilityMeters: string;
  enduranceDays: number;
  crewCapacity: number;
  researchBerths: number;
  missionStatus: "EXPEDITION ACTIVE" | "TRANSITING" | "SURVEYING";
  allowableIceConcentrationPct: number;
  components: VesselComponent[];
  isDemo: boolean;
}

export interface RerouteSimulationState {
  isActive: boolean;
  step: number;
  phase: "IDLE" | "DETECTING" | "UPDATING_RISK" | "TRAJECTORY_INTERCEPT" | "RECALCULATING" | "REROUTED";
  logs: { time: string; event: string; severity: "INFO" | "WARN" | "ALERT" | "SUCCESS" }[];
  previousRoute: RouteOption | null;
  newRoute: RouteOption | null;
}

export interface DataSourceItem {
  id: string;
  category: "SATELLITE DATA" | "SEA-ICE DATA" | "ICEBERG DATA" | "WEATHER DATA" | "OCEAN DATA" | "VESSEL DATA";
  name: string;
  provider: string;
  sensorType: string;
  updateCadence: string;
  spatialResolution: string;
  missionUsage: string;
  status: "ACTIVE FEED" | "SIMULATED FEED" | "ONLINE";
}
