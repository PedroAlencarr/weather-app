export const API_CONFIG = {
  BASE_URL:
    process.env.EXPO_PUBLIC_API_BASE_URL || "https://api.weatherapi.com/v1",
  API_KEY: process.env.EXPO_PUBLIC_WEATHER_API_KEY || "",
  TIMEOUT_MS: 10000,
  CACHE_DURATION_MS: 10 * 60 * 1000,
} as const;

export const ENDPOINTS = {
  FORECAST: "forecast.json",
  SEARCH: "search.json",
  CURRENT: "current.json",
} as const;

export const QUERY_PARAMS = {
  FORECAST_DAYS: 7,
  ALERTS: "yes",
  SEARCH_LIMIT: 10,
} as const;

export const API_ERRORS = {
  INVALID_API_KEY: "API Key inválida ou expirada",
  NO_LOCATION: "Localização não encontrada",
  NO_API_KEY: "API Key não configurada",
  NETWORK_ERROR: "Erro de conexão de rede",
  TIMEOUT: "Requisição excedeu o tempo limite",
  INVALID_RESPONSE: "Resposta inválida da API",
  RATE_LIMIT: "Limite de requisições excedido",
} as const;
