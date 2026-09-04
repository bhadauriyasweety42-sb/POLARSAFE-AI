import type {
  EnvironmentalTelemetry,
  RiskAssessment,
  RiskLevel,
  RouteOption,
} from "../types";

// =============================================================================
// BACKEND API CONTRACT DTOS (Teammate's exact API specification)
// =============================================================================

export interface BackendEnvironmentResponse {
  sea_ice: {
    risk: number;
    concentration: number;
  };
  iceberg: {
    risk: number;
    count: number;
  };
  weather: {
    risk: number;
    wind_speed: number;
    temperature: number;
  };
  ocean: {
    risk: number;
    current_speed: number;
  };
}

export interface BackendRiskResponse {
  sea_ice_risk: number;
  iceberg_risk: number;
  weather_risk: number;
  ocean_risk: number;
  overall_risk: number;
}

export interface BackendRouteItem {
  name: string;
  risk: number;
  fuel: number;
  eta_hours: number;
}

export interface BackendRoutesResponse {
  recommended_route: string;
  routes: BackendRouteItem[];
}

export interface BackendSimulateResponse {
  previous_route: string;
  new_route: string;
  previous_risk: number;
  new_risk: number;
}

// =============================================================================
// ADAPTER FUNCTIONS (Mapping Backend DTOs -> Existing Frontend Domain Types)
// =============================================================================

/**
 * Maps GET /environment DTO into EnvironmentalTelemetry
 */
export function adaptBackendEnvironment(
  dto: BackendEnvironmentResponse | null | undefined,
  fallback: EnvironmentalTelemetry
): EnvironmentalTelemetry {
  if (!dto || typeof dto !== "object") {
    return fallback;
  }

  const seaIceConc = dto.sea_ice?.concentration ?? fallback.seaIceConcentrationPct;
  const windSpeed = dto.weather?.wind_speed ?? fallback.windSpeedKn;
  const temp = dto.weather?.temperature ?? fallback.airTemperatureC;
  const currSpeed = dto.ocean?.current_speed ?? fallback.oceanCurrentSpeedKn;

  return {
    ...fallback,
    seaIceConcentrationPct: seaIceConc,
    windSpeedKn: windSpeed,
    airTemperatureC: temp,
    oceanCurrentSpeedKn: currSpeed,
    isSimulated: false,
    observationTime: new Date().toISOString().slice(11, 19) + " UTC (API LIVE)",
  };
}

/**
 * Maps GET /risk DTO into RiskAssessment
 */
export function adaptBackendRisk(
  dto: BackendRiskResponse | null | undefined,
  fallback: RiskAssessment
): RiskAssessment {
  if (!dto || typeof dto !== "object" || typeof dto.overall_risk !== "number") {
    return fallback;
  }

  const overall = dto.overall_risk;
  const level: RiskLevel =
    overall >= 70 ? "CRITICAL" : overall >= 45 ? "HIGH" : overall >= 25 ? "MEDIUM" : "LOW";

  return {
    ...fallback,
    overallScore: overall,
    overallLevel: level,
    seaIceRisk: dto.sea_ice_risk ?? fallback.seaIceRisk,
    icebergRisk: dto.iceberg_risk ?? fallback.icebergRisk,
    weatherRisk: dto.weather_risk ?? fallback.weatherRisk,
    oceanCurrentRisk: dto.ocean_risk ?? fallback.oceanCurrentRisk,
    vesselConstraintRisk: Math.round(((dto.sea_ice_risk ?? 35) + (dto.iceberg_risk ?? 20)) / 2),
    explanation: `Backend API Composite Risk: ${overall}/100 (${level}). Sea-ice risk index: ${dto.sea_ice_risk}%, iceberg collision risk: ${dto.iceberg_risk}%, storm surge risk: ${dto.weather_risk}%, oceanic current risk: ${dto.ocean_risk}%.`,
    lastCalculated: new Date().toISOString().slice(0, 19).replace("T", " ") + " UTC",
  };
}

/**
 * Maps GET /routes DTO into RouteOption[]
 * Dynamically marks the backend's recommended_route as RECOMMENDED (e.g. Route B)
 */
export function adaptBackendRoutes(
  dto: BackendRoutesResponse | null | undefined,
  fallbackRoutes: RouteOption[]
): { routes: RouteOption[]; recommendedRouteId: string } {
  if (!dto || !Array.isArray(dto.routes) || dto.routes.length === 0) {
    const rec = fallbackRoutes.find((r) => r.status === "RECOMMENDED") || fallbackRoutes[0];
    return { routes: fallbackRoutes, recommendedRouteId: rec.id };
  }

  const recTarget = (dto.recommended_route || "").toLowerCase().trim();

  // Geometric path templates to preserve extraordinary Antarctic map rendering
  const routeTemplates: Record<string, { code: "A" | "B" | "C"; pathD: string; distanceKm: number; desc: string }> = {
    "route a": {
      code: "A",
      pathD: "M 380 140 C 370 230, 390 320, 350 430 L 360 550",
      distanceKm: 1620,
      desc: "Inshore direct transit channel. Shortest physical distance but highest pack ice pinching and iceberg hazard.",
    },
    "route b": {
      code: "B",
      pathD: "M 380 140 C 240 200, 200 360, 260 480 L 360 550",
      distanceKm: 2180,
      desc: "Outer oceanic perimeter detour into open Bellingshausen waters. Lowest ice encounter probability.",
    },
    "route c": {
      code: "C",
      pathD: "M 380 140 C 420 220, 440 330, 390 440 L 360 550",
      distanceKm: 1850,
      desc: "Deep-water Leads through central Gerlache passage balancing speed, ice protection, and fuel consumption.",
    },
  };

  let recommendedRouteId = "route-b";

  const mappedRoutes: RouteOption[] = dto.routes.map((backendRoute) => {
    const rawName = (backendRoute.name || "").trim();
    const key = rawName.toLowerCase();
    const isCodeA = key.includes("route a") || key === "a";
    const isCodeC = key.includes("route c") || key === "c";
    const code: "A" | "B" | "C" = isCodeA ? "A" : isCodeC ? "C" : "B";
    const templateKey = `route ${code.toLowerCase()}`;
    const template = routeTemplates[templateKey];

    // Check if this route is the recommended one from backend
    const isRecommended =
      key === recTarget ||
      rawName.toLowerCase() === recTarget ||
      recTarget.includes(code.toLowerCase());

    const id = `route-${code.toLowerCase()}`;
    if (isRecommended) {
      recommendedRouteId = id;
    }

    const riskScore = backendRoute.risk ?? (isRecommended ? 18 : 45);
    const riskLevel: RiskLevel =
      riskScore >= 70 ? "HIGH" : riskScore >= 40 ? "MEDIUM" : "LOW";

    let status: RouteOption["status"] = isRecommended
      ? "RECOMMENDED"
      : riskScore >= 40
      ? "REJECTED / HIGH RISK"
      : "ALTERNATIVE";

    const color = isRecommended
      ? "#F7931A"
      : code === "A"
      ? "#EF4444"
      : code === "B"
      ? "#38BDF8"
      : "#94A3B8";

    const label = isRecommended
      ? "AI RECOMMENDED ROUTE"
      : status === "REJECTED / HIGH RISK"
      ? "SHORTEST / HIGH RISK"
      : "SAFER ALTERNATIVE / LONGER";

    const etaHours = backendRoute.eta_hours ?? (code === "A" ? 18 : code === "B" ? 17 : 19);
    const etaDays = Math.round((etaHours / 24) * 10) / 10;

    return {
      id,
      name: `${backendRoute.name || `Route ${code}`} — ${isRecommended ? "AI Recommended" : status === "REJECTED / HIGH RISK" ? "High Risk Transit" : "Alternative Corridor"}`,
      code,
      status,
      label,
      distanceKm: template?.distanceKm ?? 1900,
      etaDays,
      fuelTons: backendRoute.fuel ?? 105,
      riskScore,
      riskLevel,
      iceExposurePct: Math.round(riskScore * 0.85),
      icebergHazardScore: Math.round(riskScore * 0.75),
      weatherExposureScore: Math.round(riskScore * 0.6),
      description: template?.desc ?? "Navigation corridor optimized by polar navigation engine.",
      color,
      pathD: template?.pathD ?? "M 380 140 L 360 550",
      isSimulated: false,
    };
  });

  return { routes: mappedRoutes, recommendedRouteId };
}

/**
 * Maps POST /simulate response
 * Transitions from previous_route (e.g. Route B with spiked risk) to new_route (Route C)
 */
export function adaptBackendSimulate(
  dto: BackendSimulateResponse | null | undefined,
  currentRoutes: RouteOption[]
): { routes: RouteOption[]; recommendedRouteId: string; previousRoute: RouteOption; newRoute: RouteOption } {
  const prevTarget = (dto?.previous_route || "Route B").toLowerCase();
  const newTarget = (dto?.new_route || "Route C").toLowerCase();
  const spikedRisk = dto?.new_risk ?? 76;

  let previousRouteObj: RouteOption | null = null;
  let newRouteObj: RouteOption | null = null;

  const updatedRoutes: RouteOption[] = currentRoutes.map((r) => {
    const isPrev = r.name.toLowerCase().includes(prevTarget) || r.id.toLowerCase().includes(prevTarget.replace(" ", "-"));
    const isNew = r.name.toLowerCase().includes(newTarget) || r.id.toLowerCase().includes(newTarget.replace(" ", "-"));

    if (isPrev) {
      const updated: RouteOption = {
        ...r,
        riskScore: spikedRisk,
        riskLevel: "HIGH",
        status: "SUPERSEDED",
        label: `SUPERSEDED / SEVERE RISK (${spikedRisk}/100)`,
        color: "#94A3B8",
      };
      previousRouteObj = updated;
      return updated;
    }

    if (isNew) {
      const updated: RouteOption = {
        ...r,
        status: "RECOMMENDED",
        label: "AI RECOMMENDED (DYNAMIC REROUTE)",
        color: "#F7931A",
      };
      newRouteObj = updated;
      return updated;
    }

    return r;
  });

  const finalNewRoute = newRouteObj || updatedRoutes[0];
  const finalPrevRoute = previousRouteObj || updatedRoutes[1] || updatedRoutes[0];

  return {
    routes: updatedRoutes,
    recommendedRouteId: finalNewRoute.id,
    previousRoute: finalPrevRoute,
    newRoute: finalNewRoute,
  };
}
