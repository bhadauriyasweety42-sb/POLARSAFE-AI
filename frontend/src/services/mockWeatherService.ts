import type { EnvironmentalTelemetry } from "../types";

export const INITIAL_ENVIRONMENT: EnvironmentalTelemetry = {
  windSpeedKn: 18.0,
  windDirection: "SW (225°)",
  airTemperatureC: -12.4,
  waterTemperatureC: -1.8,
  oceanCurrentSpeedKn: 1.4,
  oceanCurrentDirection: "NE (045°)",
  seaIceConcentrationPct: 72,
  waveHeightM: 1.8,
  visibilityKm: 14.5,
  barometricPressureHpa: 982,
  observationTime: "2026-09-04 12:00 UTC",
  isSimulated: true,
};

export const SEVERE_ENVIRONMENT: EnvironmentalTelemetry = {
  windSpeedKn: 38.5,
  windDirection: "WSW (245°)",
  airTemperatureC: -22.8,
  waterTemperatureC: -1.9,
  oceanCurrentSpeedKn: 2.6,
  oceanCurrentDirection: "NE (050°)",
  seaIceConcentrationPct: 91,
  waveHeightM: 4.2,
  visibilityKm: 1.2,
  barometricPressureHpa: 964,
  observationTime: "2026-09-04 12:30 UTC",
  isSimulated: true,
};

export const mockWeatherService = {
  getTelemetry: async (isSimulatedState: boolean = false): Promise<EnvironmentalTelemetry> => {
    return isSimulatedState ? { ...SEVERE_ENVIRONMENT } : { ...INITIAL_ENVIRONMENT };
  },
};
