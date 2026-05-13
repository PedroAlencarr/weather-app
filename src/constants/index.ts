export const COLOR_THEMES = {
  light: {
    primary: "#CC785C",
    primaryLight: "#D89B83",
    primaryDark: "#B45F45",
    background: "#F5F4EE",
    surface: "#FFFFFF",
    surfaceVariant: "#EAE6D9",
    border: "#E2DDCE",
    textPrimary: "#191919",
    textSecondary: "#5C5C5C",
    textTertiary: "#9C9C9C",
    success: "#4F7A4A",
    warning: "#C28A2E",
    error: "#B5443A",
    info: "#3D6F9A",
    white: "#FFFFFF",
    black: "#000000",
    transparent: "transparent",
    sunny: "#C28A2E",
    cloudy: "#7A7A7A",
    rainy: "#3D6F9A",
    snowy: "#9DB7C9",
  },
  dark: {
    primary: "#E89A82",
    primaryLight: "#F0B69E",
    primaryDark: "#CC785C",
    background: "#191919",
    surface: "#212121",
    surfaceVariant: "#2E2E2E",
    border: "#363636",
    textPrimary: "#F5F4EE",
    textSecondary: "#BFBFBF",
    textTertiary: "#7A7A7A",
    success: "#7DAE76",
    warning: "#E0B05B",
    error: "#D4736A",
    info: "#7AA8D1",
    white: "#FFFFFF",
    black: "#000000",
    transparent: "transparent",
    sunny: "#E0B05B",
    cloudy: "#A0A0A0",
    rainy: "#7AA8D1",
    snowy: "#C5D5DF",
  },
} as const;

export const COLORS = COLOR_THEMES.light;

export const getColors = (isDarkMode: boolean) =>
  isDarkMode ? COLOR_THEMES.dark : COLOR_THEMES.light;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const TYPOGRAPHY = {
  h1: {
    fontSize: 34,
    fontWeight: "700" as const,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 26,
    fontWeight: "700" as const,
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 18,
    fontWeight: "600" as const,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  body: {
    fontSize: 15,
    fontWeight: "400" as const,
    lineHeight: 22,
  },
  bodyMedium: {
    fontSize: 15,
    fontWeight: "500" as const,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: "400" as const,
    lineHeight: 18,
  },
  caption: {
    fontSize: 12,
    fontWeight: "500" as const,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  overline: {
    fontSize: 11,
    fontWeight: "600" as const,
    lineHeight: 14,
    letterSpacing: 0.8,
    textTransform: "uppercase" as const,
  },
} as const;

export const BORDER_RADIUS = {
  small: 6,
  medium: 10,
  large: 14,
  extraLarge: 20,
  round: 999,
} as const;

export const SHADOWS = {
  sm: { elevation: 1 },
  md: { elevation: 2 },
  lg: { elevation: 4 },
  xl: { elevation: 8 },
} as const;

export const ANIMATION = {
  fast: 100,
  normal: 200,
  slow: 300,
} as const;

export const STRINGS = {
  loading: "Carregando...",
  error: "Erro ao carregar",
  retry: "Tentar novamente",
  cancel: "Cancelar",
  close: "Fechar",
  save: "Salvar",
  delete: "Deletar",

  searchPlaceholder: "Buscar cidade...",
  noResults: "Nenhuma cidade encontrada",
  updatedAt: "Atualizado",
  ago: "atrás",
  pullToRefresh: "Puxar para atualizar",
  refreshing: "Atualizando...",

  networkError: "Erro de conexão",
  locationError: "Erro ao obter localização",
  apiError: "Erro ao buscar dados",
  permissionDenied: "Permissão negada",

  usingDefaultLocation: "Usando localização padrão",
  currentLocation: "Localização atual",
  allowLocation: "Permitir acesso à localização?",
} as const;
