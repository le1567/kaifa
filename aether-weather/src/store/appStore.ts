import { create } from "zustand";
import type {
  City,
  CurrentWeather,
  HourlyForecast,
  DailyForecast,
  AirQuality,
} from "@/types/weather";

export interface AppState {
  city: City | null;
  current: CurrentWeather | null;
  hourly: HourlyForecast | null;
  daily: DailyForecast | null;
  airQuality: AirQuality | null;
  loading: boolean;
  error: string | null;
  themeKey: string;
  setCity: (city: City) => void;
  setWeather: (weather: {
    current?: CurrentWeather | null;
    hourly?: HourlyForecast | null;
    daily?: DailyForecast | null;
    airQuality?: AirQuality | null;
  }) => void;
  setTheme: (themeKey: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  city: null,
  current: null,
  hourly: null,
  daily: null,
  airQuality: null,
  loading: false,
  error: null,
  themeKey: "clear_day",
  setCity: (city) => set({ city }),
  setWeather: (weather) => set({ ...weather }),
  setTheme: (themeKey) => set({ themeKey }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
