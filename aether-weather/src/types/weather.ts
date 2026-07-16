export interface City {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  admin1?: string;
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  precipitation: number;
  cloudCover: number;
  visibility?: number;
  isDay: boolean;
  weatherCode: number;
}

export interface HourlyForecast {
  time: string[];
  temperature: number[];
  weatherCode: number[];
  precipitationProbability: number[];
}

export interface DailyForecast {
  time: string[];
  weatherCode: number[];
  maxTemperature: number[];
  minTemperature: number[];
  uvIndex: number[];
}

export interface AirQuality {
  aqi: number;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  co: number;
}

export interface WeatherState {
  city: City | null;
  current: CurrentWeather | null;
  hourly: HourlyForecast | null;
  daily: DailyForecast | null;
  airQuality: AirQuality | null;
  loading: boolean;
  error: string | null;
  themeKey: string;
}
