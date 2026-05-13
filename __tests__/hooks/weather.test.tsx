import { act, waitFor } from "@testing-library/react";
import { useWeather } from "@/hooks/use-weather";
import { useWeatherSearch } from "@/hooks/use-weather-search";
import { useWeatherStore } from "@/store";
import { renderHookWithQuery } from "../test-utils";

const mockOk = (data: unknown) => ({
  ok: true,
  status: 200,
  json: async () => data,
});

const cityFixture = {
  id: 1,
  name: "São Paulo",
  region: "SP",
  country: "Brazil",
  lat: -23.5,
  lon: -46.6,
  url: "sao-paulo",
};

const buildForecastDay = (date: string, avgtemp_c: number) => ({
  date,
  day: {
    avgtemp_c,
    avgtemp_f: avgtemp_c * 1.8 + 32,
    maxtemp_c: avgtemp_c + 3,
    maxtemp_f: (avgtemp_c + 3) * 1.8 + 32,
    mintemp_c: avgtemp_c - 3,
    mintemp_f: (avgtemp_c - 3) * 1.8 + 32,
    condition: { code: 1000, text: "Sunny", icon: "//icon.png" },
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
  hour: [],
});

const apiResponse = {
  location: {
    name: "São Paulo",
    region: "SP",
    country: "Brazil",
    lat: -23.5,
    lon: -46.6,
    localtime: "2025-01-15 14:00",
    localtime_epoch: 1234567890,
    tz_id: "America/Sao_Paulo",
    county: "São Paulo",
  },
  current: {
    temp_c: 25,
    temp_f: 77,
    condition: { code: 1000, text: "Sunny", icon: "//icon.png" },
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
      buildForecastDay("2025-01-15", 24),
      buildForecastDay("2025-01-16", 26),
      buildForecastDay("2025-01-17", 22),
    ],
  },
};

describe("useWeatherSearch — Busca de cidade via react-query", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("não dispara a query quando a query é vazia", () => {
    const { result } = renderHookWithQuery(() => useWeatherSearch());

    act(() => {
      jest.advanceTimersByTime(600);
    });

    expect(result.current.results).toEqual([]);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("não dispara a query com menos de 2 caracteres", () => {
    const { result } = renderHookWithQuery(() => useWeatherSearch());

    act(() => result.current.setQuery("a"));
    act(() => {
      jest.advanceTimersByTime(600);
    });

    expect(global.fetch).not.toHaveBeenCalled();
    expect(result.current.results).toEqual([]);
  });

  it("aplica debounce de 500ms antes de chamar a API", async () => {
    (global.fetch as jest.Mock).mockResolvedValue(mockOk([cityFixture]));

    const { result } = renderHookWithQuery(() => useWeatherSearch());

    act(() => result.current.setQuery("São"));

    act(() => {
      jest.advanceTimersByTime(400);
    });
    expect(global.fetch).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(150);
    });

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    await waitFor(() => {
      expect(result.current.results).toHaveLength(1);
      expect(result.current.results[0].name).toBe("São Paulo");
    });
  });

  it("clearSearch zera query e resultados", async () => {
    (global.fetch as jest.Mock).mockResolvedValue(mockOk([cityFixture]));

    const { result } = renderHookWithQuery(() => useWeatherSearch());

    act(() => result.current.setQuery("São"));
    act(() => {
      jest.advanceTimersByTime(600);
    });

    await waitFor(() => {
      expect(result.current.results).toHaveLength(1);
    });

    act(() => result.current.clearSearch());

    expect(result.current.query).toBe("");
    expect(result.current.results).toEqual([]);
  });
});

describe("useWeather — Exibição de previsões e cache via react-query", () => {
  beforeEach(() => {
    act(() => {
      useWeatherStore.getState().reset();
    });
  });

  it("não dispara fetch enquanto não houver coordenadas", () => {
    const { result } = renderHookWithQuery(() => useWeather());

    expect(global.fetch).not.toHaveBeenCalled();
    expect(result.current.weatherData).toBeNull();
  });

  it("busca e processa a previsão quando coordenadas são definidas", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(mockOk(apiResponse));

    const { result } = renderHookWithQuery(() => useWeather());

    act(() => {
      useWeatherStore
        .getState()
        .setCurrentCoordinates({ lat: -23.5, lon: -46.6 });
    });

    await waitFor(() => {
      expect(result.current.weatherData).not.toBeNull();
    });

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(result.current.weatherData?.location.name).toBe("São Paulo");
    expect(result.current.weatherData?.current.temperature).toBe(25);
    expect(result.current.weatherData?.forecast).toHaveLength(3);
    expect(result.current.error).toBeNull();
  });

  it("expõe mensagem de erro quando a API responde com 401", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 401,
    });

    const { result } = renderHookWithQuery(() => useWeather());

    act(() => {
      useWeatherStore
        .getState()
        .setCurrentCoordinates({ lat: -23.5, lon: -46.6 });
    });

    await waitFor(() => {
      expect(result.current.error).toMatch(/API Key/i);
    });

    expect(result.current.weatherData).toBeNull();
  });

  it("getUpdateTime retorna rótulo legível após a primeira carga", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(mockOk(apiResponse));

    const { result } = renderHookWithQuery(() => useWeather());

    act(() => {
      useWeatherStore
        .getState()
        .setCurrentCoordinates({ lat: -23.5, lon: -46.6 });
    });

    await waitFor(() => {
      expect(result.current.weatherData).not.toBeNull();
    });

    expect(result.current.getUpdateTime()).toBe("agora mesmo");
  });

  it("refetch força nova requisição (pull to refresh)", async () => {
    (global.fetch as jest.Mock).mockResolvedValue(mockOk(apiResponse));

    const { result } = renderHookWithQuery(() => useWeather());

    act(() => {
      useWeatherStore
        .getState()
        .setCurrentCoordinates({ lat: -23.5, lon: -46.6 });
    });

    await waitFor(() => {
      expect(result.current.weatherData).not.toBeNull();
    });

    expect(global.fetch).toHaveBeenCalledTimes(1);

    await act(async () => {
      await result.current.refetch();
    });

    expect(global.fetch).toHaveBeenCalledTimes(2);
  });
});
