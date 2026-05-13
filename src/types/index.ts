export interface WeatherCondition {
  code: number;
  icon: string;
  text: string;
}

export interface HourData {
  time: string;
  temp_c: number;
  temp_f: number;
  is_day: number;
  condition: WeatherCondition;
  chance_of_rain: number;
  chance_of_snow: number;
  humidity: number;
  wind_kph: number;
}

export interface DayForecast {
  date: string;
  day: {
    maxtemp_c: number;
    maxtemp_f: number;
    mintemp_c: number;
    mintemp_f: number;
    avgtemp_c: number;
    avgtemp_f: number;
    condition: WeatherCondition;
    avghumidity: number;
    chance_of_rain: number;
    chance_of_snow: number;
    daily_chance_of_rain: number;
    daily_chance_of_snow: number;
  };
  astro: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
  };
  hour: HourData[];
}

export interface CurrentLocation {
  county: string;
  country: string;
  lat: number;
  lon: number;
  localtime: string;
  localtime_epoch: number;
  name: string;
  region: string;
  tz_id: string;
}

export interface CurrentWeather {
  cloud: number;
  condition: WeatherCondition;
  feelslike_c: number;
  feelslike_f: number;
  gust_kph: number;
  gust_mph: number;
  humidity: number;
  is_day: number;
  last_updated: string;
  last_updated_epoch: number;
  precip_mm: number;
  precip_in: number;
  pressure_mb: number;
  pressure_in: number;
  temp_c: number;
  temp_f: number;
  uv: number;
  vis_km: number;
  vis_miles: number;
  wind_degree: number;
  wind_dir: string;
  wind_kph: number;
  wind_mph: number;
}

export interface WeatherAPIResponse {
  location: CurrentLocation;
  current: CurrentWeather;
  forecast: {
    forecastday: DayForecast[];
  };
}

export interface CitySearchResult {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  url: string;
}

export interface ProcessedWeatherDay {
  date: string;
  dateFormatted: string;
  temperature: number;
  humidity: number;
  condition: string;
  iconUrl: string;
  minTemp?: number;
  maxTemp?: number;
}

export interface TemperatureGraphData {
  time: string;
  temperature: number;
  humidity?: number;
}

export interface CachedWeatherData {
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
  };
  current: {
    temperature: number;
    condition: string;
    humidity: number;
  };
  forecast: ProcessedWeatherDay[];
  timestamp: number;
  raw: WeatherAPIResponse;
}

export type LoadingState = "idle" | "loading" | "success" | "error";

export interface AppError {
  code: string;
  message: string;
  details?: unknown;
}

export interface Result<T> {
  success: boolean;
  data?: T;
  error?: AppError;
}
