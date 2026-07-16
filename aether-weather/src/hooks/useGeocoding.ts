import { useState, useEffect } from "react";
import type { City } from "@/types/weather";

interface GeocodingResult {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  admin1?: string;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

function mapResult(result: GeocodingResult): City {
  return {
    id: result.id,
    name: result.name,
    country: result.country,
    latitude: result.latitude,
    longitude: result.longitude,
    admin1: result.admin1,
  };
}

export function useGeocoding(query: string) {
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      setResults([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=5&language=zh&format=json`,
        );

        if (!response.ok) {
          throw new Error("城市搜索失败");
        }

        const data: GeocodingResponse = await response.json();
        setResults(data.results ? data.results.map(mapResult) : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "搜索出错");
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return { results, loading, error };
}
