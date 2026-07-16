import type { LucideIcon } from "lucide-react";
import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
  Wind,
} from "lucide-react";

export type WeatherThemeKey =
  | "clear_day"
  | "clear_night"
  | "cloudy"
  | "rain"
  | "snow"
  | "thunder"
  | "fog";

export interface WeatherCodeInfo {
  label: string;
  icon: string;
  theme: WeatherThemeKey;
}

export const weatherIconMap: Record<string, LucideIcon> = {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
  Wind,
};

function baseInfo(code: number, isDay: boolean): WeatherCodeInfo {
  if (code === 0) {
    return {
      label: "晴朗",
      icon: isDay ? "Sun" : "Moon",
      theme: isDay ? "clear_day" : "clear_night",
    };
  }

  if (code >= 1 && code <= 3) {
    return {
      label: code === 1 ? "少云" : code === 2 ? "多云" : "阴天",
      icon: isDay ? "CloudSun" : "CloudMoon",
      theme: "cloudy",
    };
  }

  if (code === 45 || code === 48) {
    return {
      label: code === 45 ? "雾" : "雾凇",
      icon: "CloudFog",
      theme: "fog",
    };
  }

  if ((code >= 51 && code <= 57) || (code >= 80 && code <= 82)) {
    return {
      label: code <= 57 ? " drizzle" : "阵雨",
      icon: "CloudRain",
      theme: "rain",
    };
  }

  if (code >= 61 && code <= 67) {
    return {
      label: code >= 66 ? "冻雨" : "降雨",
      icon: "CloudRain",
      theme: "rain",
    };
  }

  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
    return {
      label: "降雪",
      icon: "CloudSnow",
      theme: "snow",
    };
  }

  if (code >= 95 && code <= 99) {
    return {
      label: "雷暴",
      icon: "CloudLightning",
      theme: "thunder",
    };
  }

  return {
    label: "未知",
    icon: "Cloud",
    theme: "cloudy",
  };
}

export function getWeatherInfo(
  code: number,
  isDay: boolean,
): WeatherCodeInfo {
  const info = baseInfo(code, isDay);
  if (info.label === " drizzle") {
    info.label = "毛毛雨";
  }
  return info;
}
