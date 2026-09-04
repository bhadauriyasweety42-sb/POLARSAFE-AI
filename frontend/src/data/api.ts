import type {
  EnvironmentResponse,
  RiskResponse,
  RoutesResponse,
  SimulationResponse,
  VesselTelemetry,
} from "../types";

export const initialEnvironmentData: EnvironmentResponse = {
  sea_ice: { risk: 35, concentration: 72 },
  iceberg: { risk: 20, count: 12 },
  weather: { risk: 15, wind_speed: 18, temperature: -12 },
  ocean: { risk: 10, current_speed: 0.8 },
};

export const initialRiskData: RiskResponse = {
  sea_ice_risk: 35,
  iceberg_risk: 20,
  weather_risk: 15,
  ocean_risk: 10,
  overall_risk: 22,
};

export const initialRoutesData: RoutesResponse = {
  recommended_route: "Route B",
  routes: [
    {
      name: "Route A",
      risk: 42,
      fuel: 120,
      eta_hours: 18,
      label: "SAFEST",
      status: "SAFE",
      description: "Wide perimeter bypass around Antarctic Peninsula shelf ice.",
    },
    {
      name: "Route B",
      risk: 18,
      fuel: 105,
      eta_hours: 17,
      label: "BALANCED",
      status: "RECOMMENDED",
      description: "Direct passage through Bransfield corridor with optimal sea-ice conditions.",
    },
    {
      name: "Route C",
      risk: 25,
      fuel: 110,
      eta_hours: 19,
      label: "FASTEST",
      status: "ALTERNATIVE",
      description: "Inshore passage along eastern Gerlache Strait channel.",
    },
  ],
};

export const simulatedEnvironmentData: EnvironmentResponse = {
  sea_ice: { risk: 84, concentration: 94 },
  iceberg: { risk: 45, count: 19 },
  weather: { risk: 38, wind_speed: 34, temperature: -24 },
  ocean: { risk: 28, current_speed: 1.6 },
};

export const simulatedRiskData: RiskResponse = {
  sea_ice_risk: 84,
  iceberg_risk: 45,
  weather_risk: 38,
  ocean_risk: 28,
  overall_risk: 76,
};

export const simulatedRoutesData: RoutesResponse = {
  recommended_route: "Route C",
  routes: [
    {
      name: "Route A",
      risk: 48,
      fuel: 122,
      eta_hours: 18,
      label: "SAFEST",
      status: "SAFE",
      description: "Extended perimeter bypass, maintaining safe clearance from severe ridging.",
    },
    {
      name: "Route B",
      risk: 76,
      fuel: 135,
      eta_hours: 24,
      label: "BALANCED",
      status: "HIGH RISK",
      description: "Intense multi-year ice compression and pressure ridges along the corridor.",
    },
    {
      name: "Route C",
      risk: 25,
      fuel: 110,
      eta_hours: 19,
      label: "FASTEST",
      status: "RECOMMENDED",
      description: "Protected coastal lee corridor avoiding the sea-ice convergence zone.",
    },
  ],
};

export const simulationResult: SimulationResponse = {
  previous_route: "Route B",
  new_route: "Route C",
  previous_risk: 18,
  new_risk: 76,
  reason:
    "Sea-ice conditions intensified and the previous route corridor became significantly higher risk.",
};

export const vesselTelemetry: VesselTelemetry = {
  id: "RV-01",
  name: "RV POLARIS I",
  coordinates: "64°49′S 63°30′W",
  latitude: "64°49′S",
  longitude: "63°30′W",
  heading: 184,
  speedKnots: 12.4,
  status: "OPERATIONAL",
  destination: "ROTHERA RESEARCH STATION",
  destCoordinates: "67°34′S 68°08′W",
};

export async function executeSimulation(): Promise<SimulationResponse> {
  return new Promise((resolve) => setTimeout(() => resolve(simulationResult), 1600));
}
