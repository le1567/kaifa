import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Home as HomeIcon, Map as MapIcon } from "lucide-react";
import { useAppStore } from "@/store/appStore";
import { useMouseMagnet } from "@/hooks/useMouseMagnet";
import AmbientCanvas from "@/components/AmbientCanvas";
import Home from "@/pages/Home";
import Map from "@/pages/Map";
import { cn } from "@/lib/utils";

function NavButton({
  to,
  icon: Icon,
  label,
}: {
  to: string;
  icon: typeof HomeIcon;
  label: string;
}) {
  const { ref, style } = useMouseMagnet<HTMLAnchorElement>();

  return (
    <Link
      ref={ref}
      to={to}
      style={style}
      className={cn(
        "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors",
        "hover:bg-white/10",
      )}
    >
      <Icon className="w-4 h-4" />
      {label}
    </Link>
  );
}

function Navigation() {
  const city = useAppStore((state) => state.city);

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 glass px-2 py-2 rounded-full flex items-center gap-1">
      <NavButton to="/" icon={HomeIcon} label="首页" />
      <NavButton to="/map" icon={MapIcon} label="地图" />
      <span className="hidden md:inline-block w-px h-4 bg-white/20 mx-2" />
      <span className="hidden md:inline text-aether-text/50 text-sm pr-3">
        {city?.name || "Aether"}
      </span>
    </nav>
  );
}

export default function App() {
  const themeKey = useAppStore((state) => state.themeKey);

  return (
    <Router>
      <div className={`aurora-bg theme-${themeKey}`} aria-hidden="true" />
      <AmbientCanvas />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<Map />} />
      </Routes>
    </Router>
  );
}
