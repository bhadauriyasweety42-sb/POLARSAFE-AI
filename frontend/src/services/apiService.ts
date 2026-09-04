import type {
  BackendEnvironmentResponse,
  BackendRiskResponse,
  BackendRoutesResponse,
  BackendSimulateResponse,
} from "./apiAdapter";

// =============================================================================
// BACKEND API SERVICE (Teammate's exact API endpoints)
// =============================================================================

// Configurable via VITE_API_BASE_URL (defaults to empty string for relative proxy or http://localhost:8000)
export const getApiBaseUrl = (): string => {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  if (typeof envUrl === "string" && envUrl.trim().length > 0) {
    return envUrl.replace(/\/+$/, "");
  }
  return "http://localhost:8000";
};

// Contract-compliant mock fixtures directly matching the teammate's backend specifications
export const CONTRACT_MOCK_ENVIRONMENT: BackendEnvironmentResponse = {
  sea_ice: {
    risk: 35,
    concentration: 72,
  },
  iceberg: {
    risk: 20,
    count: 12,
  },
  weather: {
    risk: 15,
    wind_speed: 18,
    temperature: -12,
  },
  ocean: {
    risk: 10,
    current_speed: 0.8,
  },
};

export const CONTRACT_MOCK_RISK: BackendRiskResponse = {
  sea_ice_risk: 35,
  iceberg_risk: 20,
  weather_risk: 15,
  ocean_risk: 10,
  overall_risk: 22,
};

export const CONTRACT_MOCK_ROUTES: BackendRoutesResponse = {
  recommended_route: "Route B",
  routes: [
    {
      name: "Route A",
      risk: 42,
      fuel: 120,
      eta_hours: 18,
    },
    {
      name: "Route B",
      risk: 18,
      fuel: 105,
      eta_hours: 17,
    },
    {
      name: "Route C",
      risk: 25,
      fuel: 110,
      eta_hours: 19,
    },
  ],
};

export const CONTRACT_MOCK_SIMULATE: BackendSimulateResponse = {
  previous_route: "Route B",
  new_route: "Route C",
  previous_risk: 18,
  new_risk: 76,
};

// Helper for fetch with timeout
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 4000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
    return res;
  } finally {
    clearTimeout(id);
  }
}

export const apiService = {
  /**
   * GET /environment
   */
  getEnvironment: async (): Promise<BackendEnvironmentResponse> => {
    const baseUrl = getApiBaseUrl();
    const res = await fetchWithTimeout(`${baseUrl}/environment`, { method: "GET" });
    if (!res.ok) {
      throw new Error(`GET /environment failed with HTTP ${res.status}`);
    }
    const data = await res.json();
    return data as BackendEnvironmentResponse;
  },

  /**
   * GET /risk
   */
  getRisk: async (): Promise<BackendRiskResponse> => {
    const baseUrl = getApiBaseUrl();
    const res = await fetchWithTimeout(`${baseUrl}/risk`, { method: "GET" });
    if (!res.ok) {
      throw new Error(`GET /risk failed with HTTP ${res.status}`);
    }
    const data = await res.json();
    return data as BackendRiskResponse;
  },

  /**
   * GET /routes
   */
  getRoutes: async (): Promise<BackendRoutesResponse> => {
    const baseUrl = getApiBaseUrl();
    const res = await fetchWithTimeout(`${baseUrl}/routes`, { method: "GET" });
    if (!res.ok) {
      throw new Error(`GET /routes failed with HTTP ${res.status}`);
    }
    const data = await res.json();
    return data as BackendRoutesResponse;
  },

  /**
   * POST /simulate
   */
  postSimulate: async (payload?: {
    previous_route?: string;
    new_route?: string;
  }): Promise<BackendSimulateResponse> => {
    const baseUrl = getApiBaseUrl();
    const body = JSON.stringify(
      payload || {
        previous_route: "Route B",
        new_route: "Route C",
      }
    );
    const res = await fetchWithTimeout(`${baseUrl}/simulate`, {
      method: "POST",
      body,
    });
    if (!res.ok) {
      throw new Error(`POST /simulate failed with HTTP ${res.status}`);
    }
    const data = await res.json();
    return data as BackendSimulateResponse;
  },
};
