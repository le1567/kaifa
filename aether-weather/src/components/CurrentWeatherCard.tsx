import { motion } from "framer-motion";
import { Wind, Droplets, Gauge, Cloud } from "lucide-react";
import { useAppStore } from "@/store/appStore";
import { getWeatherInfo } from "@/utils/weatherCodes";
import GlassCard from "./GlassCard";
import AnimatedNumber from "./AnimatedNumber";
import WeatherIcon from "./WeatherIcon";

export default function CurrentWeatherCard() {
  const { city, current, daily } = useAppStore();
  const info = current
    ? getWeatherInfo(current.weatherCode, current.isDay)
    : null;

  const details = current
    ? [
        { icon: Wind, label: "风速", value: `${current.windSpeed} km/h` },
        { icon: Droplets, label: "湿度", value: `${current.humidity}%` },
        { icon: Gauge, label: "气压", value: `${current.pressure} hPa` },
        { icon: Cloud, label: "云量", value: `${current.cloudCover}%` },
      ]
    : [];

  return (
    <GlassCard className="p-8 md:p-12 w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-8"
      >
        <div className="space-y-3">
          <h1 className="font-display text-3xl md:text-5xl font-bold">
            {city?.name || "—"}
          </h1>
          <p className="text-aether-text/60 text-lg flex items-center gap-2">
            {info && (
              <WeatherIcon code={current!.weatherCode} isDay={current!.isDay} />
            )}
            {info?.label || "加载中…"}
          </p>
          <div className="flex items-start">
            <AnimatedNumber
              value={current?.temperature ?? 0}
              suffix="°"
              className="font-mono text-7xl md:text-9xl font-bold leading-none"
            />
          </div>
          <p className="text-aether-text/70">
            最高 {daily?.maxTemperature[0] ?? "—"}° / 最低{" "}
            {daily?.minTemperature[0] ?? "—"}°
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {details.map((item) => (
            <div
              key={item.label}
              className="glass-strong p-4 flex flex-col gap-1 min-w-[140px]"
            >
              <div className="flex items-center gap-2 text-aether-text/60 text-sm">
                <item.icon className="w-4 h-4" />
                {item.label}
              </div>
              <span className="font-mono text-xl font-semibold">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </GlassCard>
  );
}
