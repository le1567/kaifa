import { motion } from "framer-motion";
import { Map as MapIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useWeather } from "@/hooks/useWeather";
import CitySearch from "@/components/CitySearch";
import CurrentWeatherCard from "@/components/CurrentWeatherCard";
import HourlyForecast from "@/components/HourlyForecast";
import DailyForecast from "@/components/DailyForecast";
import DetailGrid from "@/components/DetailGrid";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Home() {
  const { loading, error, refetch } = useWeather();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-28 md:py-32 space-y-8"
    >
      <motion.div
        variants={itemVariants}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold">
            Aether Weather
          </h2>
          <p className="text-aether-text/50 text-sm">沉浸式天气体验</p>
        </div>
        <Link
          to="/map"
          className="inline-flex items-center gap-2 glass px-5 py-2.5 rounded-full text-sm font-medium hover:bg-white/10 transition-colors w-fit"
        >
          <MapIcon className="w-4 h-4" />
          天气地图
        </Link>
      </motion.div>

      <motion.div variants={itemVariants}>
        <CitySearch />
      </motion.div>

      <motion.div variants={itemVariants}>
        <CurrentWeatherCard />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2">
          <HourlyForecast />
        </div>
        <div>
          <DailyForecast />
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <DetailGrid />
      </motion.div>

      {loading && (
        <motion.div
          variants={itemVariants}
          className="text-center text-aether-text/50 py-4"
        >
          正在更新天气数据…
        </motion.div>
      )}

      {error && (
        <motion.div
          variants={itemVariants}
          className="glass p-5 text-center text-red-300 flex flex-col items-center gap-3"
        >
          <span>{error}</span>
          <button
            onClick={refetch}
            className="px-5 py-2 rounded-full bg-aether-accent text-aether-bg text-sm font-semibold hover:brightness-110 transition-all"
          >
            重试
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
