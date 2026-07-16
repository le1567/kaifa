import { useAppStore } from "@/store/appStore";
import { formatHour } from "@/utils/formatters";
import GlassCard from "./GlassCard";
import WeatherIcon from "./WeatherIcon";

const ITEM_WIDTH = 72;
const GAP = 16;
const HEIGHT = 120;
const PADDING = 10;

export default function HourlyForecast() {
  const hourly = useAppStore((state) => state.hourly);

  if (!hourly) return null;

  const nowIsoPrefix = new Date().toISOString().slice(0, 13);
  let startIndex = hourly.time.findIndex(
    (time) => time.slice(0, 13) >= nowIsoPrefix,
  );
  if (startIndex === -1) startIndex = 0;

  const data = hourly.time.slice(startIndex, startIndex + 24).map((t, i) => ({
    time: t,
    temperature: hourly.temperature[startIndex + i],
    weatherCode: hourly.weatherCode[startIndex + i],
    precipitationProbability: hourly.precipitationProbability[startIndex + i],
  }));

  const totalWidth = data.length * (ITEM_WIDTH + GAP) - GAP;
  const temperatures = data.map((d) => d.temperature);
  const minTemp = Math.min(...temperatures) - 2;
  const maxTemp = Math.max(...temperatures) + 2;
  const range = maxTemp - minTemp || 1;

  const yFor = (temp: number) =>
    HEIGHT - PADDING - ((temp - minTemp) / range) * (HEIGHT - PADDING * 2);

  const points = data
    .map(
      (d, i) => `${i * (ITEM_WIDTH + GAP) + ITEM_WIDTH / 2},${yFor(d.temperature)}`,
    )
    .join(" ");

  return (
    <GlassCard className="p-6 overflow-hidden">
      <h3 className="font-display text-xl font-semibold mb-4">逐小时预报</h3>
      <div className="relative overflow-x-auto pb-2">
        <svg
          className="absolute top-0 left-0 temp-curve pointer-events-none"
          width={totalWidth}
          height={HEIGHT}
          viewBox={`0 0 ${totalWidth} ${HEIGHT}`}
        >
          <polyline
            fill="none"
            stroke="#ccff00"
            strokeWidth="2"
            points={points}
          />
        </svg>
        <div className="flex gap-4 relative pt-[72px]">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 min-w-[72px]"
            >
              <span className="text-xs text-aether-text/60">
                {formatHour(item.time)}
              </span>
              <WeatherIcon code={item.weatherCode} className="w-6 h-6" />
              <span className="font-mono font-semibold">
                {Math.round(item.temperature)}°
              </span>
              {item.precipitationProbability > 0 && (
                <span className="text-[10px] text-aether-accent">
                  {item.precipitationProbability}%
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
