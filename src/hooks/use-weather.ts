import { useQuery } from "@tanstack/react-query";
import { getCurrentWeatherForecast } from "@/services/weather-api";
import { getTimeSinceUpdate } from "@/services/storage-service";
import { useWeatherStore } from "@/store";
import { processWeatherResponse } from "@/utils/weather-processor";
import type { CachedWeatherData } from "@/types";

export const WEATHER_QUERY_KEY = "weather";

const STALE_TIME_MS = 10 * 60 * 1000;
const GC_TIME_MS = 60 * 60 * 1000;

export const useWeather = () => {
  const coordinates = useWeatherStore((state) => state.currentCoordinates);

  const query = useQuery<CachedWeatherData>({
    queryKey: [WEATHER_QUERY_KEY, coordinates?.lat, coordinates?.lon],
    queryFn: async () => {
      if (!coordinates) throw new Error("Coordenadas não definidas");
      const response = await getCurrentWeatherForecast(
        coordinates.lat,
        coordinates.lon,
      );
      return processWeatherResponse(response);
    },
    enabled: !!coordinates,
    staleTime: STALE_TIME_MS,
    gcTime: GC_TIME_MS,
  });

  const getUpdateTime = () => {
    if (!query.data?.timestamp) return null;
    return getTimeSinceUpdate(query.data.timestamp);
  };

  return {
    weatherData: query.data ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error ? (query.error as Error).message : null,
    refetch: query.refetch,
    getUpdateTime,
  };
};
