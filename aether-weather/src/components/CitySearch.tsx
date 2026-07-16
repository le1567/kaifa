import { useState, useEffect, useRef } from "react";
import { Search, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store/appStore";
import { useGeocoding } from "@/hooks/useGeocoding";
import { cn } from "@/lib/utils";
import type { City } from "@/types/weather";

export default function CitySearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { results, loading } = useGeocoding(query);
  const setCity = useAppStore((state) => state.setCity);

  useEffect(() => {
    if (query.trim() && !loading && results.length === 0) {
      setShake(true);
      const timer = setTimeout(() => setShake(false), 400);
      return () => clearTimeout(timer);
    }
  }, [results, loading, query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city: City) => {
    setCity(city);
    setQuery("");
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full max-w-xl mx-auto", shake && "shake")}
    >
      <div className="glass flex items-center gap-3 px-5 py-3 search-glow transition-all duration-300 focus-within:scale-[1.02]">
        <Search className="w-5 h-5 text-aether-text/50" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => query.trim() && setOpen(true)}
          placeholder="搜索城市…"
          className="bg-transparent outline-none flex-1 text-aether-text placeholder:text-aether-text/40"
        />
      </div>

      <AnimatePresence>
        {open && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-full mt-2 left-0 right-0 glass py-2 max-h-64 overflow-auto"
          >
            {loading ? (
              <div className="px-5 py-2 text-sm text-aether-text/60">
                搜索中…
              </div>
            ) : results.length === 0 ? (
              <div className="px-5 py-2 text-sm text-aether-text/60">
                未找到城市
              </div>
            ) : (
              results.map((city) => (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => handleSelect(city)}
                  className="w-full text-left px-5 py-2 hover:bg-white/10 transition-colors flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-aether-accent" />
                  <span>
                    {city.name}
                    {city.admin1 ? `, ${city.admin1}` : ""}
                  </span>
                  <span className="text-aether-text/50 text-sm ml-auto">
                    {city.country}
                  </span>
                </button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
