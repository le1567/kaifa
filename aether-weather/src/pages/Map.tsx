import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useAppStore } from "@/store/appStore";
import { useRadar } from "@/hooks/useRadar";
import MapLayerControl, {
  type MapLayerType,
} from "@/components/MapLayerControl";

const DEFAULT_CITY = {
  id: 1,
  name: "北京",
  country: "中国",
  latitude: 39.9042,
  longitude: 116.4074,
};

const cityIcon = L.divIcon({
  className: "custom-city-marker",
  html: `<div style="width:16px;height:16px;background:#ccff00;border-radius:50%;box-shadow:0 0 12px #ccff00;border:2px solid #fff;"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function MapCenter() {
  const city = useAppStore((state) => state.city);
  const map = useMap();

  useEffect(() => {
    if (city) {
      map.flyTo([city.latitude, city.longitude], 10);
    }
  }, [city, map]);

  return null;
}

export default function Map() {
  const city = useAppStore((state) => state.city);
  const setCity = useAppStore((state) => state.setCity);
  const { path } = useRadar();
  const [layer, setLayer] = useState<MapLayerType>("none");

  useEffect(() => {
    if (city) return;

    setCity(DEFAULT_CITY);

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
          // 静默回退默认城市
        },
      );
    }
  }, [city, setCity]);

  if (!city) {
    return (
      <div className="h-screen flex items-center justify-center text-aether-text/60">
        正在定位…
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen">
      <MapContainer
        center={[city.latitude, city.longitude]}
        zoom={10}
        scrollWheelZoom
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {layer === "radar" && path && (
          <TileLayer
            url={`${path}/256/{z}/{x}/{y}/2/1_1.png`}
            attribution='&copy; <a href="https://www.rainviewer.com">RainViewer</a>'
            opacity={0.65}
            zIndex={10}
          />
        )}

        {layer === "satellite" && (
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            attribution='&copy; <a href="https://www.esri.com">Esri</a>'
            zIndex={10}
          />
        )}

        <Marker
          position={[city.latitude, city.longitude]}
          icon={cityIcon}
        />
        <MapCenter />
        <MapLayerControl layer={layer} onLayerChange={setLayer} />
      </MapContainer>

      <Link
        to="/"
        className="absolute top-6 left-6 z-[1000] glass px-5 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium hover:bg-white/10 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        返回首页
      </Link>
    </div>
  );
}
