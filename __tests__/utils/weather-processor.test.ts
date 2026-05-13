import type { WeatherAPIResponse } from "@/types";
import {
  extractHourlyData,
  formatTemperature,
  getWeatherEmoji,
  processWeatherResponse,
  translateWeatherCondition,
} from "@/utils/weather-processor";

const buildDay = (date: string, avgtemp_c: number) => ({
  date,
  day: {
    avgtemp_c,
    avgtemp_f: avgtemp_c * 1.8 + 32,
    maxtemp_c: avgtemp_c + 3,
    maxtemp_f: (avgtemp_c + 3) * 1.8 + 32,
    mintemp_c: avgtemp_c - 3,
    mintemp_f: (avgtemp_c - 3) * 1.8 + 32,
    condition: {
      code: 1000,
      text: "Sunny",
      icon: "//cdn.weatherapi.com/weather/128x128/day/113.png",
    },
    avghumidity: 55,
    chance_of_rain: 0,
    chance_of_snow: 0,
    daily_chance_of_rain: 0,
    daily_chance_of_snow: 0,
  },
  astro: {
    sunrise: "06:00",
    sunset: "18:00",
    moonrise: "14:30",
    moonset: "02:15",
  },
  hour: [
    {
      time: `${date} 14:00`,
      temp_c: avgtemp_c,
      temp_f: avgtemp_c * 1.8 + 32,
      is_day: 1,
      condition: {
        code: 1000,
        text: "Sunny",
        icon: "//cdn.weatherapi.com/weather/128x128/day/113.png",
      },
      chance_of_rain: 0,
      chance_of_snow: 0,
      humidity: 60,
      wind_kph: 10,
    },
  ],
});

const mockWeatherResponse: WeatherAPIResponse = {
  location: {
    name: "São Paulo",
    region: "SP",
    country: "Brazil",
    lat: -23.5505,
    lon: -46.6333,
    localtime: "2025-01-15 14:00",
    localtime_epoch: 1234567890,
    tz_id: "America/Sao_Paulo",
    county: "São Paulo",
  },
  current: {
    temp_c: 25,
    temp_f: 77,
    condition: {
      code: 1000,
      text: "Sunny",
      icon: "//cdn.weatherapi.com/weather/128x128/day/113.png",
    },
    humidity: 60,
    cloud: 10,
    feelslike_c: 26,
    feelslike_f: 79,
    gust_kph: 15,
    gust_mph: 9,
    is_day: 1,
    last_updated: "2025-01-15 14:00",
    last_updated_epoch: 1234567890,
    precip_mm: 0,
    precip_in: 0,
    pressure_mb: 1013,
    pressure_in: 29.9,
    uv: 6,
    vis_km: 10,
    vis_miles: 6,
    wind_degree: 180,
    wind_dir: "S",
    wind_kph: 10,
    wind_mph: 6,
  },
  forecast: {
    forecastday: [
      buildDay("2025-01-15", 24),
      buildDay("2025-01-16", 26),
      buildDay("2025-01-17", 22),
    ],
  },
};

describe("Weather Processor — Exibição de previsões", () => {
  describe("processWeatherResponse", () => {
    it("mapeia location e current corretamente", () => {
      const result = processWeatherResponse(mockWeatherResponse);

      expect(result.location.name).toBe("São Paulo");
      expect(result.current.temperature).toBe(25);
      expect(result.current.humidity).toBe(60);
      expect(result.current.condition).toBe("Ensolarado");
    });

    it("inclui timestamp para o indicador de atualização", () => {
      const before = Date.now();
      const result = processWeatherResponse(mockWeatherResponse);
      const after = Date.now();

      expect(result.timestamp).toBeGreaterThanOrEqual(before);
      expect(result.timestamp).toBeLessThanOrEqual(after);
    });

    it("limita a previsão a no máximo 7 dias e arredonda temperaturas", () => {
      const result = processWeatherResponse(mockWeatherResponse);

      expect(result.forecast.length).toBeLessThanOrEqual(7);
      expect(result.forecast.length).toBe(3);
      expect(result.forecast[0].temperature).toBe(24);
      expect(result.forecast[0].minTemp).toBe(21);
      expect(result.forecast[0].maxTemp).toBe(27);
      expect(result.forecast[0].dateFormatted).toMatch(/^\d+ \w+$/);
    });

    it("mantém os dados brutos para uso posterior", () => {
      const result = processWeatherResponse(mockWeatherResponse);
      expect(result.raw).toBe(mockWeatherResponse);
    });
  });

  describe("extractHourlyData", () => {
    it("extrai a série horária do dia informado", () => {
      const result = extractHourlyData(mockWeatherResponse, 0);

      expect(result).toHaveLength(1);
      expect(result[0]).toMatchObject({
        time: expect.stringMatching(/^\d{2}:\d{2}$/),
        temperature: 24,
        humidity: 60,
      });
    });

    it("retorna array vazio para um índice inválido", () => {
      expect(extractHourlyData(mockWeatherResponse, 99)).toEqual([]);
    });
  });
});

describe("Weather Processor — Helpers de UI", () => {
  it("traduz condições conhecidas para PT", () => {
    expect(translateWeatherCondition("sunny")).toBe("Ensolarado");
    expect(translateWeatherCondition("cloudy")).toBe("Nublado");
    expect(translateWeatherCondition("light rain")).toBe("Chuva leve");
  });

  it("preserva condição desconhecida", () => {
    expect(translateWeatherCondition("unknown_condition")).toBe(
      "unknown_condition",
    );
  });

  it("retorna emoji correto e fallback", () => {
    expect(getWeatherEmoji("Ensolarado")).toBe("☀️");
    expect(getWeatherEmoji("Tempestade")).toBe("⛈️");
    expect(getWeatherEmoji("Algo aleatório")).toBe("🌡️");
  });

  it("formata temperatura com e sem unidade", () => {
    expect(formatTemperature(25)).toBe("25°C");
    expect(formatTemperature(25.7)).toBe("26°C");
    expect(formatTemperature(25, false)).toBe("25°");
  });
});
