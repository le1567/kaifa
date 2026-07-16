import { useState, useEffect, useCallback } from "react";

interface RadarFrame {
  time: number;
  path: string;
}

interface RainViewerResponse {
  host: string;
  radar: {
    past: RadarFrame[];
    nowcast: RadarFrame[];
  };
}

export function useRadar() {
  const [path, setPath] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLatest = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://api.rainviewer.com/public/weather-maps.json",
      );

      if (!response.ok) {
        throw new Error("雷达数据请求失败");
      }

      const data: RainViewerResponse = await response.json();
      const past = data.radar?.past;

      if (past && past.length > 0) {
        setPath(`${data.host}${past[past.length - 1].path}`);
      } else {
        setPath(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "未知错误");
      setPath(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLatest();
  }, [fetchLatest]);

  return { path, loading, error, refresh: fetchLatest };
}
