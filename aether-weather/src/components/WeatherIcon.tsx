import { getWeatherInfo, weatherIconMap } from "@/utils/weatherCodes";

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  className?: string;
}

export default function WeatherIcon({
  code,
  isDay = true,
  className,
}: WeatherIconProps) {
  const info = getWeatherInfo(code, isDay);
  const Icon = weatherIconMap[info.icon] || weatherIconMap.Cloud;

  return <Icon className={className} />;
}
