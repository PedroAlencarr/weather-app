import { useCallback, useEffect, useState } from "react";
import {
  getLocationWithFallback,
  requestLocationPermission,
} from "@/services/location-service";
import { useWeatherStore } from "@/store";
import type { AppError } from "@/types";

interface UseLocationResult {
  location: { lat: number; lon: number } | null;
  isLoading: boolean;
  error: AppError | null;
  isDefault: boolean;
  requestPermission: () => Promise<boolean>;
  refetch: () => Promise<void>;
}

export const useLocation = (): UseLocationResult => {
  const [location, setLocation] = useState<{
    lat: number;
    lon: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<AppError | null>(null);
  const [isDefault, setIsDefault] = useState(false);

  const setCurrentCoordinates = useWeatherStore(
    (state) => state.setCurrentCoordinates,
  );

  const fetchLocation = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await getLocationWithFallback();
      const coords = { lat: result.lat, lon: result.lon };
      setLocation(coords);
      setIsDefault(result.isDefault);
      setCurrentCoordinates(coords);
    } catch (err) {
      setError({
        code: "LOCATION_ERROR",
        message:
          err instanceof Error ? err.message : "Erro ao obter localização",
        details: err,
      });
    } finally {
      setIsLoading(false);
    }
  }, [setCurrentCoordinates]);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    return await requestLocationPermission();
  }, []);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  return {
    location,
    isLoading,
    error,
    isDefault,
    requestPermission,
    refetch: fetchLocation,
  };
};
