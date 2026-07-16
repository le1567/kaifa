import { useAppStore } from "@/store/appStore";
import { getWeatherInfo } from "@/utils/weatherCodes";
import { formatDay, formatShortDate } from "@/utils/formatters";
import GlassCard from "./GlassCard";
import WeatherIcon from "./WeatherIcon";

export default function DailyForecast() {
  const daily = useAppStore((state) => state.daily);

  if (!daily) return null;

  const overallMin = Math.min(...daily.minTemperature);
  const overallMax = Math.max(...daily.maxTemperature);
  const overallRange = overallMax - overallMin || 1;

  return (
    <GlassCard className="p-6">
      <h3 className="font-display text-xl font-semibold mb-4">7日预报</h3>
      <div className="space-y-3">
        {daily.time.map((time, index) => {
          const min = daily.minTemperature[index];
          const max = daily.maxTemperature[index];
          const code = daily.weatherCode[index];
          const info = getWeatherInfo(code, true);
          const left = ((min - overallMin) / overallRange) * 100;
          const width = ((max - min) / overallRange) * 100;

          return (
            <div
              key={time}
              className="flex items-center gap-4 py-2 border-b border-white/5 last:border-0"
            >
              <div className="w-20">
                <div className="text-sm font-medium">{formatDay(time)}</div>
                <div className="text-xs text-aether-text/50">
                  {formatShortDate(time)}
                </div>
              </div>

              <WeatherIcon code={code} className="w-6 h-6" />

              <div className="flex-1 text-sm text-aether-text/70">
                {info.label}
              </div>

              <div className="flex items-center gap-3 w-40 md:w-56">
                <span className="font-mono text-sm w-8 text-right">
                  {Math.round(max)}°
                </span>
                <div className="flex-1 h-1.5 bg-white/10 rounded-full relative overflow-hidden">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-aether-accent/60 to-aether-accent"
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </div>
                <span className="font-mono text-sm text-aether-text/60 w-8">
                  {Math.round(min)}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
