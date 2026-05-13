import { create } from "zustand";

interface Coordinates {
  lat: number;
  lon: number;
}

interface WeatherStoreState {
  currentCity: string;
  currentCoordinates: Coordinates | null;
  setCurrentCity: (city: string) => void;
  setCurrentCoordinates: (coords: Coordinates) => void;
  reset: () => void;
}

export const useWeatherStore = create<WeatherStoreState>((set) => ({
  currentCity: "",
  currentCoordinates: null,
  setCurrentCity: (city) => set({ currentCity: city }),
  setCurrentCoordinates: (coords) => set({ currentCoordinates: coords }),
  reset: () => set({ currentCity: "", currentCoordinates: null }),
}));
