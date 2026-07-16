# 技术架构文档：Aether Weather

## 1. 架构设计

```mermaid
flowchart TB
    subgraph 前端 [React + Vite + Tailwind]
        A[页面与组件] --> B[自定义 Hooks]
        B --> C[Zustand Store]
        A --> D[Framer Motion 动效]
        A --> E[Leaflet 地图]
        A --> F[Canvas 粒子层]
    end
    subgraph 外部服务 [免费公开 API]
        G[Open-Meteo 天气/地理/空气]
        H[RainViewer 雷达瓦片]
        I[Esri / NASA GIBS 卫星瓦片]
    end
    B --> G
    E --> H
    E --> I
```

## 2. 技术选型

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **路由**：react-router-dom（单页：/ 首页、/map 地图）
- **状态管理**：Zustand（当前城市坐标、天气数据、UI 主题状态）
- **动效库**：Framer Motion（入场、滚动、布局动画）
- **地图库**：Leaflet + React-Leaflet
- **图标库**：Lucide React
- **字体**：Google Fonts（Space Grotesk、Manrope、JetBrains Mono）
- **HTTP**：原生 fetch

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页：天气搜索与数据展示 |
| `/map` | 地图页：雷达/卫星地图 |

## 4. API 定义

### 4.1 Open-Meteo 天气接口
- **请求**：`GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,surface_pressure&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto`
- **响应**：JSON，包含 current、hourly、daily 字段。

### 4.2 Open-Meteo 空气质量接口
- **请求**：`GET https://air-quality-api.open-meteo.com/air-quality?latitude={lat}&longitude={lon}&current=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,european_aqi`
- **响应**：JSON，current 字段包含 AQI 等。

### 4.3 Open-Meteo 地理编码接口
- **请求**：`GET https://geocoding-api.open-meteo.com/v1/search?name={city}&count=5&language=zh&format=json`
- **响应**：JSON，results 数组包含城市名、国家、经纬度。

### 4.4 RainViewer 雷达瓦片
- **瓦片 URL**：`https://tilecache.rainviewer.com/v2/radar/{timestamp}/256/{z}/{x}/{y}/2/1_1.png`
- **时间戳获取**：`GET https://api.rainviewer.com/public/weather-maps.json`

### 4.5 Esri 卫星影像瓦片
- **瓦片 URL**：`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}`

## 5. 数据模型

### 5.1 城市
```typescript
interface City {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  admin1?: string;
}
```

### 5.2 当前天气
```typescript
interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  precipitation: number;
  cloudCover: number;
  isDay: boolean;
  weatherCode: number;
}
```

### 5.3 预报
```typescript
interface HourlyForecast {
  time: string[];
  temperature: number[];
  weatherCode: number[];
  precipitationProbability: number[];
}

interface DailyForecast {
  time: string[];
  weatherCode: number[];
  maxTemperature: number[];
  minTemperature: number[];
  uvIndex: number[];
}
```

### 5.4 空气质量
```typescript
interface AirQuality {
  aqi: number;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  co: number;
}
```

## 6. 项目目录结构

```
/workspace/aether-weather/
├── public/
├── src/
│   ├── components/
│   │   ├── AmbientCanvas.tsx      # Canvas 氛围粒子
│   │   ├── AnimatedNumber.tsx     # 数字滚动动画
│   │   ├── CitySearch.tsx         # 城市搜索框
│   │   ├── CurrentWeatherCard.tsx # 当前天气大卡片
│   │   ├── DailyForecast.tsx      # 7 日预报
│   │   ├── DetailGrid.tsx         # 详情网格
│   │   ├── HourlyForecast.tsx     # 逐小时预报
│   │   ├── GlassCard.tsx          # 通用玻璃卡片
│   │   ├── MapLayerControl.tsx    # 地图图层切换
│   │   └── WeatherIcon.tsx        # 天气图标映射
│   ├── hooks/
│   │   ├── useWeather.ts          # 拉取天气/预报/空气数据
│   │   ├── useGeocoding.ts        # 城市搜索
│   │   ├── useRadar.ts            # RainViewer 雷达时间戳
│   │   └── useMouseMagnet.ts      # 磁性按钮效果
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── Map.tsx
│   ├── store/
│   │   └── appStore.ts            # Zustand 状态
│   ├── types/
│   │   └── weather.ts             # 类型定义
│   ├── utils/
│   │   ├── weatherCodes.ts        # 天气代码与描述/颜色映射
│   │   └── formatters.ts          # 时间/数字格式化
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 7. 性能与安全

- 使用 Vite 构建与 Tree Shaking。
- API 请求在组件挂载时发起，避免重复请求；搜索时防抖 300ms。
- Canvas 粒子使用 `requestAnimationFrame`，页面不可见时降低帧率或暂停。
- 不向任何服务发送用户敏感信息，仅传递经纬度与城市名。
- 瓦片服务仅通过 HTTPS 加载。

## 8. 依赖清单

核心依赖：
- `react`, `react-dom`
- `react-router-dom`
- `zustand`
- `framer-motion`
- `leaflet`, `react-leaflet`
- `lucide-react`

开发依赖：
- `vite`, `typescript`, `tailwindcss`, `postcss`, `autoprefixer`
