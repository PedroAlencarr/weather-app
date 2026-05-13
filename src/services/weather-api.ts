import type { CitySearchResult, WeatherAPIResponse } from "@/types";
import {
  API_CONFIG,
  API_ERRORS,
  ENDPOINTS,
  QUERY_PARAMS,
} from "@/services/api-config";

const buildUrl = (
  endpoint: string,
  params: Record<string, string | number>,
): string => {
  const baseUrl = `${API_CONFIG.BASE_URL}/${endpoint}`;
  const searchParams = new URLSearchParams();
  searchParams.append("key", API_CONFIG.API_KEY);
  Object.entries(params).forEach(([key, value]) => {
    searchParams.append(key, String(value));
  });

  return `${baseUrl}?${searchParams.toString()}`;
};

const fetchWithTimeout = async (
  url: string,
  timeoutMs: number = API_CONFIG.TIMEOUT_MS,
): Promise<Response> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    return response;
  } catch (error) {
    if (
      error instanceof TypeError &&
      error.message.includes("Network request failed")
    ) {
      throw new Error(API_ERRORS.NETWORK_ERROR);
    }
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(API_ERRORS.TIMEOUT);
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};

const handleApiError = (status: number): never => {
  if (status === 401) throw new Error(API_ERRORS.INVALID_API_KEY);
  if (status === 400) throw new Error(API_ERRORS.NO_LOCATION);
  if (status === 429) throw new Error(API_ERRORS.RATE_LIMIT);
  throw new Error(API_ERRORS.INVALID_RESPONSE);
};

export const getCurrentWeatherForecast = async (
  lat: number,
  lon: number,
): Promise<WeatherAPIResponse> => {
  const url = buildUrl(ENDPOINTS.FORECAST, {
    q: `${lat},${lon}`,
    days: QUERY_PARAMS.FORECAST_DAYS,
    aqi: "yes",
    alerts: QUERY_PARAMS.ALERTS,
  });

  const response = await fetchWithTimeout(url);

  if (!response.ok) handleApiError(response.status);

  const data = (await response.json()) as WeatherAPIResponse;

  if (!data.location || !data.forecast) {
    throw new Error(API_ERRORS.INVALID_RESPONSE);
  }

  return data;
};

export const searchCities = async (
  query: string,
): Promise<CitySearchResult[]> => {
  if (query.trim().length === 0) {
    return [];
  }

  const url = buildUrl(ENDPOINTS.SEARCH, {
    q: query,
    number: QUERY_PARAMS.SEARCH_LIMIT,
  });

  const response = await fetchWithTimeout(url);

  if (!response.ok) handleApiError(response.status);

  const data = (await response.json()) as CitySearchResult[];

  return Array.isArray(data) ? data : [];
};
