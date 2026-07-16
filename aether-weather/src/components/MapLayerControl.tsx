import { useMap } from "react-leaflet";
import { CloudRain, Satellite, Navigation, X } from "lucide-react";
import { useAppStore } from "@/store/appStore";
import { cn } from "@/lib/utils";

export type MapLayerType = "radar" | "satellite" | "none";

interface MapLayerControlProps {
  layer: MapLayerType;
  onLayerChange: (layer: MapLayerType) => void;
}

export default function MapLayerControl({
  layer,
  onLayerChange,
}: MapLayerControlProps) {
  const map = useMap();
  const city = useAppStore((state) => state.city);

  const toggleRadar = () =>
    onLayerChange(layer === "radar" ? "none" : "radar");
  const toggleSatellite = () =>
    onLayerChange(layer === "satellite" ? "none" : "satellite");

  const locate = () => {
    if (city) {
      map.flyTo([city.latitude, city.longitude], 10);
    }
  };

  return (
    <div className="absolute bottom-6 right-6 z-[1000] flex flex-col gap-2">
      <button
        onClick={toggleRadar}
        title="雷达图层"
        className={cn(
          "glass p-3 rounded-full transition-all duration-300 hover:scale-110",
          layer === "radar" && "bg-aether-accent text-aether-bg",
        )}
      >
        <CloudRain className="w-5 h-5" />
      </button>
      <button
        onClick={toggleSatellite}
        title="卫星影像"
        className={cn(
          "glass p-3 rounded-full transition-all duration-300 hover:scale-110",
          layer === "satellite" && "bg-aether-accent text-aether-bg",
        )}
      >
        <Satellite className="w-5 h-5" />
      </button>
      {layer !== "none" && (
        <button
          onClick={() => onLayerChange("none")}
          title="清除图层"
          className="glass p-3 rounded-full transition-all duration-300 hover:scale-110"
        >
          <X className="w-5 h-5" />
        </button>
      )}
      <button
        onClick={locate}
        title="定位当前城市"
        className="glass p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <Navigation className="w-5 h-5" />
      </button>
    </div>
  );
}
