jest.mock("@react-native-async-storage/async-storage", () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
  },
}));

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  getLastCity,
  getTimeSinceUpdate,
  saveLastCity,
} from "@/services/storage-service";

describe("Storage Service — Indicador de atualização (offline)", () => {
  it("retorna 'agora mesmo' para diferença < 1 min", () => {
    const result = getTimeSinceUpdate(Date.now() - 10 * 1000);
    expect(result).toBe("agora mesmo");
  });

  it("formata minutos quando < 1 hora", () => {
    const result = getTimeSinceUpdate(Date.now() - 5 * 60 * 1000);
    expect(result).toMatch(/^\d+ min atrás$/);
  });

  it("formata horas quando < 24h", () => {
    const result = getTimeSinceUpdate(Date.now() - 3 * 60 * 60 * 1000);
    expect(result).toMatch(/^\d+h atrás$/);
  });

  it("formata dias quando >= 24h", () => {
    const result = getTimeSinceUpdate(Date.now() - 2 * 24 * 60 * 60 * 1000);
    expect(result).toMatch(/^\d+d atrás$/);
  });
});

describe("Storage Service — Última cidade", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("persiste a última cidade selecionada", async () => {
    (AsyncStorage.setItem as jest.Mock).mockResolvedValueOnce(undefined);

    await saveLastCity("Rio de Janeiro");

    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      "last_city",
      "Rio de Janeiro",
    );
  });

  it("recupera a última cidade persistida", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
      "Rio de Janeiro",
    );

    const result = await getLastCity();

    expect(AsyncStorage.getItem).toHaveBeenCalledWith("last_city");
    expect(result).toBe("Rio de Janeiro");
  });

  it("retorna null quando não há cidade salva", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);

    const result = await getLastCity();

    expect(result).toBeNull();
  });
});
