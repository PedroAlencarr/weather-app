import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  LAST_CITY: "last_city",
  FAVORITES: "favorite_cities",
  THEME: "theme_preference",
} as const;

export const saveLastCity = async (cityName: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.LAST_CITY, cityName);
  } catch (error) {
    console.error("Erro ao salvar última cidade:", error);
  }
};

export const getLastCity = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(STORAGE_KEYS.LAST_CITY);
  } catch (error) {
    console.error("Erro ao recuperar última cidade:", error);
    return null;
  }
};

export const getTimeSinceUpdate = (timestamp: number): string => {
  const now = Date.now();
  const diffMs = now - timestamp;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "agora mesmo";
  if (diffMins < 60) return `${diffMins} min atrás`;
  if (diffHours < 24) return `${diffHours}h atrás`;
  return `${diffDays}d atrás`;
};
