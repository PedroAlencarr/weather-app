import type {
  CachedWeatherData,
  ProcessedWeatherDay,
  TemperatureGraphData,
  WeatherAPIResponse,
} from "@/types";
import { formatDate, formatTime } from "@/utils/date-formatter";

export const processWeatherResponse = (
  response: WeatherAPIResponse,
): CachedWeatherData => {
  const { location, forecast } = response;

  const processedForecast = forecast.forecastday.slice(0, 7).map((day) => {
    const date = new Date(day.date);
    const humidity = day.day.avghumidity ?? 0;
    const safeHumidity = Number.isFinite(humidity) ? Math.round(humidity) : 0;

    return {
      date: day.date,
      dateFormatted: formatDate(date),
      temperature: Math.round(day.day.avgtemp_c),
      humidity: safeHumidity,
      condition: translateWeatherCondition(day.day.condition.text),
      iconUrl: `https:${day.day.condition.icon}`,
      minTemp: Math.round(day.day.mintemp_c),
      maxTemp: Math.round(day.day.maxtemp_c),
    } as ProcessedWeatherDay;
  });

  const currentHumidity = response.current.humidity ?? 0;
  const safeCurrentHumidity = Number.isFinite(currentHumidity)
    ? Math.round(currentHumidity)
    : 0;

  return {
    location: {
      name: location.name,
      region: location.region,
      country: location.country,
      lat: location.lat,
      lon: location.lon,
    },
    current: {
      temperature: Math.round(response.current.temp_c),
      condition: translateWeatherCondition(response.current.condition.text),
      humidity: safeCurrentHumidity,
    },
    forecast: processedForecast,
    timestamp: Date.now(),
    raw: response,
  };
};

export const extractHourlyData = (
  response: WeatherAPIResponse,
  dayIndex: number = 0,
): TemperatureGraphData[] => {
  const day = response.forecast.forecastday[dayIndex];
  if (!day) return [];

  return day.hour.map((hour) => ({
    time: formatTime(new Date(hour.time)),
    temperature: Math.round(hour.temp_c),
    humidity: hour.humidity,
  }));
};

export const translateWeatherCondition = (englishCondition: string): string => {
  const conditions: Record<string, string> = {
    sunny: "Ensolarado",
    clear: "Limpo",
    "partly cloudy": "Parcialmente nublado",
    "partly clouds": "Parcialmente nublado",

    cloudy: "Nublado",
    overcast: "Encoberto",
    mist: "Neblina",
    fog: "Nevoeiro",

    "patchy rain nearby": "Chuva próxima",
    "patchy rain possible": "Chuva possível",
    "light rain": "Chuva leve",
    "moderate rain": "Chuva moderada",
    "heavy rain": "Chuva pesada",
    drizzle: "Garoa",
    "light drizzle": "Garoa leve",

    "patchy snow nearby": "Neve próxima",
    "light snow": "Neve leve",
    "moderate snow": "Neve moderada",
    "heavy snow": "Neve pesada",
    blizzard: "Nevasca",

    "thundery outbreaks possible": "Tempestade possível",
    "patchy light rain with thunder": "Chuva com trovão",
    "moderate or heavy rain with thunder": "Chuva forte com trovão",
    "patchy light snow with thunder": "Neve com trovão",
    "moderate or heavy snow with thunder": "Neve forte com trovão",
  };

  const lowercase = englishCondition.toLowerCase();
  return conditions[lowercase] || englishCondition;
};

export const getWeatherEmoji = (condition: string): string => {
  const emojis: Record<string, string> = {
    ensolarado: "☀️",
    limpo: "✨",
    "parcialmente nublado": "⛅",
    nublado: "☁️",
    encoberto: "🌫️",
    neblina: "🌫️",
    nevoeiro: "🌫️",
    "chuva leve": "🌧️",
    chuva: "🌧️",
    "chuva moderada": "🌧️",
    "chuva pesada": "⛈️",
    neve: "❄️",
    tempestade: "⛈️",
  };

  const lowercase = condition.toLowerCase();

  for (const [key, emoji] of Object.entries(emojis)) {
    if (lowercase.includes(key)) {
      return emoji;
    }
  }

  return "🌡️";
};

export const formatTemperature = (
  celsius: number,
  showUnit: boolean = true,
): string => {
  const formatted = Math.round(celsius);
  return showUnit ? `${formatted}°C` : `${formatted}°`;
};

export const calculateWindChill = (tempC: number, windKph: number): number => {
  if (windKph < 4.8) return tempC;

  const a = 13.12;
  const b = 0.6215 * tempC;
  const c = (0.3965 * tempC - 11.37) * Math.pow(windKph, 0.16);

  return a + b - c;
};
