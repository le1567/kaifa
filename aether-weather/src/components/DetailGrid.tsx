import {
  Wind,
  Droplets,
  Gauge,
  Cloud,
  Eye,
  Thermometer,
  Sun,
  Leaf,
} from "lucide-react";
import { useAppStore } from "@/store/appStore";
import GlassCard from "./GlassCard";

function aqiLevel(aqi: number): string {
  if (aqi <= 20) return "优";
  if (aqi <= 40) return "良";
  if (aqi <= 60) return "中等";
  if (aqi <= 80) return "较差";
  return "差";
}

export default function DetailGrid() {
  const { current, airQuality, daily } = useAppStore();

  const items = [
    {
      icon: Leaf,
      label: "空气质量",
      value: airQuality ? `${airQuality.aqi} · ${aqiLevel(airQuality.aqi)}` : "—",
    },
    {
      icon: Sun,
      label: "紫外线",
      value: daily?.uvIndex[0] !== undefined ? `${daily.uvIndex[0]}` : "—",
    },
    {
      icon: Thermometer,
      label: "体感温度",
      value:
        current?.apparentTemperature !== undefined
          ? `${Math.round(current.apparentTemperature)}°`
          : "—",
    },
    {
      icon: Cloud,
      label: "云量",
      value: current?.cloudCover !== undefined ? `${current.cloudCover}%` : "—",
    },
    {
      icon: Eye,
      label: "能见度",
      value:
        current?.visibility !== undefined
          ? `${(current.visibility / 1000).toFixed(1)} km`
          : "—",
    },
    {
      icon: Wind,
      label: "风速",
      value: current?.windSpeed !== undefined ? `${current.windSpeed} km/h` : "—",
    },
    {
      icon: Droplets,
      label: "湿度",
      value: current?.humidity !== undefined ? `${current.humidity}%` : "—",
    },
    {
      icon: Gauge,
      label: "气压",
      value: current?.pressure !== undefined ? `${current.pressure} hPa` : "—",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item, index) => (
        <GlassCard
          key={index}
          className="p-5 flex flex-col gap-2 hover:bg-white/[0.07] transition-colors"
        >
          <div className="flex items-center gap-2 text-aether-text/60 text-sm">
            <item.icon className="w-4 h-4" />
            {item.label}
          </div>
          <div className="font-mono text-2xl font-semibold">{item.value}</div>
        </GlassCard>
      ))}
    </div>
  );
}
