import * as Location from "expo-location";
import type { AppError, Result } from "@/types";

export const DEFAULT_LOCATION = {
  lat: -27.5969,
  lon: -48.5495,
  name: "Florianópolis",
} as const;

export const requestLocationPermission = async (): Promise<boolean> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === "granted";
  } catch (error) {
    console.error("Erro ao solicitar permissão de localização:", error);
    return false;
  }
};

export const checkLocationPermission = async (): Promise<boolean> => {
  try {
    const { status } = await Location.getForegroundPermissionsAsync();
    return status === "granted";
  } catch (error) {
    console.error("Erro ao verificar permissão:", error);
    return false;
  }
};

export const getCurrentLocation = async (): Promise<
  Result<{ lat: number; lon: number }>
> => {
  try {
    const hasPermission = await checkLocationPermission();
    if (!hasPermission) {
      const granted = await requestLocationPermission();
      if (!granted) {
        return {
          success: false,
          error: {
            code: "PERMISSION_DENIED",
            message: "Permissão de localização negada",
          } as AppError,
        };
      }
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      success: true,
      data: {
        lat: location.coords.latitude,
        lon: location.coords.longitude,
      },
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro ao obter localização";

    return {
      success: false,
      error: {
        code: "LOCATION_ERROR",
        message,
        details: error,
      } as AppError,
    };
  }
};

export const getLocationWithFallback = async (): Promise<{
  lat: number;
  lon: number;
  isDefault: boolean;
}> => {
  const result = await getCurrentLocation();

  if (result.success && result.data) {
    return {
      ...result.data,
      isDefault: false,
    };
  }

  return {
    lat: DEFAULT_LOCATION.lat,
    lon: DEFAULT_LOCATION.lon,
    isDefault: true,
  };
};
