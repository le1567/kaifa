import { useEffect, useCallback } from "react";
import { useAppStore } from "@/store/appStore";
import type {
  City,
  CurrentWeather,
  HourlyForecast,
  DailyForecast,
  AirQuality,
} from "@/types/weather";
import { getWeatherInfo } from "@/utils/weatherCodes";

const BEIJING: City = {
  id: 1,
  name: "北京",
  country: "中国",
  latitude: 39.9042,
  longitude: 116.4074,
};

interface ForecastResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    cloud_cover: number;
    wind_speed_10m: number;
    surface_pressure: number;
    visibility?: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    uv_index_max: number[];
  };
}

interface AirQualityResponse {
  current: {
    european_aqi: number;
    pm2_5: number;
    pm10: number;
    ozone: number;
    nitrogen_dioxide: number;
    carbon_monoxide: number;
  };
}

async function fetchForecast(city: City): Promise<ForecastResponse> {
  const { latitude, longitude } = city;
  const url =
    `https://api.open-meteo.com/v1/forecast?` +
    `latitude=${latitude}&longitude=${longitude}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,surface_pressure,visibility` +
    `&hourly=temperature_2m,weather_code,precipitation_probability` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max` +
    `&timezone=auto`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("天气数据请求失败");
  }
  return response.json();
}

async function fetchAirQuality(city: City): Promise<AirQualityResponse> {
  const { latitude, longitude } = city;
  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality?` +
    `latitude=${latitude}&longitude=${longitude}` +
    `&current=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,european_aqi`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("空气质量数据请求失败");
  }
  return response.json();
}

function parseForecast(data: ForecastResponse) {
  const current: CurrentWeather = {
    temperature: data.current.temperature_2m,
    apparentTemperature: data.current.apparent_temperature,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    pressure: data.current.surface_pressure,
    precipitation: data.current.precipitation,
    cloudCover: data.current.cloud_cover,
    visibility: data.current.visibility,
    isDay: data.current.is_day === 1,
    weatherCode: data.current.weather_code,
  };

  const hourly: HourlyForecast = {
    time: data.hourly.time,
    temperature: data.hourly.temperature_2m,
    weatherCode: data.hourly.weather_code,
    precipitationProbability: data.hourly.precipitation_probability,
  };

  const daily: DailyForecast = {
    time: data.daily.time,
    weatherCode: data.daily.weather_code,
    maxTemperature: data.daily.temperature_2m_max,
    minTemperature: data.daily.temperature_2m_min,
    uvIndex: data.daily.uv_index_max,
  };

  return { current, hourly, daily };
}

function parseAirQuality(data: AirQualityResponse): AirQuality {
  return {
    aqi: data.current.european_aqi,
    pm25: data.current.pm2_5,
    pm10: data.current.pm10,
    o3: data.current.ozone,
    no2: data.current.nitrogen_dioxide,
    co: data.current.carbon_monoxide,
  };
}

export function useWeather() {
  const {
    city,
    current,
    hourly,
    daily,
    airQuality,
    loading,
    error,
    setCity,
    setWeather,
    setTheme,
    setLoading,
    setError,
  } = useAppStore();

  const fetchData = useCallback(
    async (targetCity: City) => {
      setLoading(true);
      setError(null);
      try {
        const [forecastResult, airResult] = await Promise.allSettled([
          fetchForecast(targetCity),
          fetchAirQuality(targetCity),
        ]);

        if (forecastResult.status === "rejected") {
          throw new Error(forecastResult.reason);
        }

        const forecast = parseForecast(forecastResult.value);
        const airQualityData =
          airResult.status === "fulfilled"
            ? parseAirQuality(airResult.value)
            : null;

        setWeather({ ...forecast, airQuality: airQualityData });

        if (forecast.current) {
          const info = getWeatherInfo(
            forecast.current.weatherCode,
            forecast.current.isDay,
          );
          setTheme(info.theme);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "未知错误");
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError, setWeather, setTheme],
  );

  useEffect(() => {
    setCity(BEIJING);

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCity({
            id: Date.now(),
            name: "当前位置",
            country: "",
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          // 静默回退到默认城市
        },
      );
    }
  }, [setCity]);

  useEffect(() => {
    if (city) {
      fetchData(city);
    }
  }, [city, fetchData]);

  const refetch = useCallback(() => {
    if (city) {
      fetchData(city);
    }
  }, [city, fetchData]);

  return {
    data: { current, hourly, daily, airQuality },
    loading,
    error,
    refetch,
  };
}
