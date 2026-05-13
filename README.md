# WeatherApp Challenge

Aplicativo de previsão do tempo em React Native + Expo, desenvolvido como entrega para o desafio técnico.

---

## Sumário

- [Funcionalidades](#funcionalidades)
- [Bibliotecas utilizadas](#bibliotecas-utilizadas)
- [Configuração](#configuração)
- [Execução](#execução)
- [Testes](#testes)
- [Observações e decisões técnicas](#observações-e-decisões-técnicas)
- [Limitações e problemas encontrados](#limitações-e-problemas-encontrados)
- [Próximos passos](#próximos-passos)

---

## Funcionalidades

- Tela inicial com previsão da localização atual (hoje + próximos dias)
- Temperatura em Celsius e umidade por dia
- Busca por município com autocomplete e persistência da última cidade pesquisada
- Tela de detalhes com gráfico de temperatura por hora
- Cache offline + indicador de "última atualização"
- Pull to refresh
- API Key carregada via variável de ambiente (`.env`)
- Testes automatizados para os fluxos principais

---

## Bibliotecas utilizadas

### Núcleo / framework

| Biblioteca                 | Finalidade                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `expo` (~55)               | Toolchain do React Native. Facilita build, distribuição e acesso a APIs nativas.     |
| `expo-router`              | Navegação baseada em arquivos (file-based routing). Simplifica a estrutura de telas. |
| `react-native` (0.83)      | Framework base do app.                                                               |
| `react` / `react-dom` (19) | Camada de UI. `react-dom` é necessário para o alvo web do Expo.                      |

### APIs nativas (Expo)

| Biblioteca                           | Finalidade                                                                   |
| ------------------------------------ | ---------------------------------------------------------------------------- |
| `expo-location`                      | Obter a localização atual do usuário (lat/long) para a previsão inicial.     |
| `expo-constants`                     | Acesso a variáveis de configuração do app.                                   |
| `expo-device`                        | Detecção de dispositivo (usado em validações de ambiente).                   |
| `expo-font`                          | Carregamento de fontes customizadas.                                         |
| `expo-splash-screen`                 | Splash nativa controlada via plugin.                                         |
| `expo-status-bar`                    | Controle da status bar em ambos os SOs.                                      |
| `expo-system-ui`                     | Ajustes de cor de fundo da window do sistema.                                |
| `expo-linking`                       | Deep linking.                                                                |
| `expo-web-browser`                   | Abertura de links em browser in-app.                                         |
| `expo-image`                         | Componente `<Image>` otimizado (cache, decode em thread nativa).             |
| `expo-symbols` / `expo-glass-effect` | Ícones SF Symbols e efeito de glass (iOS 26+); usados para polimento visual. |

### Estado, dados e UI

| Biblioteca                                          | Finalidade                                                                                                                                      |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `@tanstack/react-query`                             | Fetch, cache em memória, invalidação e estados de loading/error da camada de dados (previsão e autocomplete).                                   |
| `zustand`                                           | Store global leve para estado de UI compartilhado (cidade selecionada, preferências). Escolhido por ser minimalista e sem boilerplate de Redux. |
| `@react-native-async-storage/async-storage`         | Persistência local (última cidade pesquisada + cache offline da previsão).                                                                      |
| `react-native-gifted-charts`                        | Gráfico de temperatura por hora na tela de detalhes.                                                                                            |
| `react-native-svg`                                  | Dependência de renderização para os gráficos e ícones.                                                                                          |
| `react-native-linear-gradient`                      | Gradientes do background dos cards.                                                                                                             |
| `react-native-reanimated` + `react-native-worklets` | Animações performáticas no thread de UI.                                                                                                        |
| `react-native-gesture-handler`                      | Gestos (pull to refresh, navegação).                                                                                                            |
| `react-native-safe-area-context`                    | Insets seguros (notch / dynamic island / nav bar).                                                                                              |
| `react-native-screens`                              | Otimização de stack nativa para navegação.                                                                                                      |
| `@react-navigation/*`                               | Bottom tabs e elementos base usados pelo `expo-router`.                                                                                         |
| `react-native-web`                                  | Build alvo web (preview rápido durante desenvolvimento).                                                                                        |

### Desenvolvimento e testes

| Biblioteca                                         | Finalidade                                             |
| -------------------------------------------------- | ------------------------------------------------------ |
| `jest` + `ts-jest`                                 | Runner de testes com suporte a TypeScript.             |
| `@testing-library/react` + `@testing-library/dom`  | Testes de componentes em ambiente DOM.                 |
| `jest-environment-jsdom` / `jest-environment-node` | Ambientes de execução para testes de UI e lógica pura. |
| `react-test-renderer`                              | Render off-screen para snapshots.                      |
| `typescript`                                       | Tipagem estática.                                      |

---

## Configuração

### 1. Pré-requisitos

- Node.js LTS (18+)
- `npm` (ou `yarn`/`pnpm`/`bun` — exemplos abaixo usam `npm`)
- **Android:** Android Studio + emulador configurado, ou um dispositivo físico com depuração USB
- **iOS:** macOS + Xcode + CocoaPods (`sudo gem install cocoapods`)

### 2. Variáveis de ambiente

Copie `.env.example` para `.env` e preencha sua chave da WeatherAPI:

```bash
cp .env.example .env
```

```env
EXPO_PUBLIC_WEATHER_API_KEY=sua_chave_aqui
EXPO_PUBLIC_API_BASE_URL=https://api.weatherapi.com/v1
EXPO_PUBLIC_DEFAULT_CITY=Florianópolis
```

Obtenha uma chave gratuita em <https://www.weatherapi.com/>.

### 3. Instalação de dependências

```bash
npm install
```

Se aparecer conflito de peer-deps, use `npm install --legacy-peer-deps`.

### 4. Prebuild (gera as pastas nativas `android/` e `ios/`)

O projeto usa **Continuous Native Generation** do Expo — as pastas nativas não estão versionadas. Antes da primeira execução (e sempre que mudar `app.json` ou plugins nativos), rode:

```bash
npx expo prebuild
```

Para forçar uma regeneração limpa:

```bash
npx expo prebuild --clean
```

Para gerar somente uma plataforma:

```bash
npx expo prebuild --platform android
npx expo prebuild --platform ios
```

---

## Execução

### Android

```bash
npx expo prebuild --platform android   # apenas na primeira vez ou após mudar config nativa
npm run android
```

O comando `expo run:android` compila o app nativo e instala no emulador/dispositivo conectado.

### iOS

```bash
npx expo prebuild --platform ios       # apenas na primeira vez ou após mudar config nativa
cd ios && pod install --repo-update && cd ..
npm run ios
```

> 1. Rodar `npx expo prebuild --clean --platform ios`
> 2. `cd ios && pod install --repo-update`
> 3. Abrir `ios/weatherapp.xcworkspace` no Xcode e validar o signing/team
> 4. `npm run ios`

### Servidor de desenvolvimento (Expo Go / web)

```bash
npm start
```

> Observação: o app usa módulos nativos (`expo-location`, `react-native-reanimated`, `react-native-gifted-charts`). O **Expo Go padrão pode não suportar todas as features** — recomendado usar `npm run android` / `npm run ios` (dev client) para a experiência completa.

---

## Testes

```bash
npm test            # executa a suíte completa
npm run test:watch  # modo watch
```

Os testes cobrem:

- Hooks de busca e fetch da previsão
- Lógica de processamento dos dados da API (`weatherProcessor`)
- Store de cidade selecionada (zustand)
- Renderização básica dos componentes principais

---

## Observações e decisões técnicas

- **`expo-router` em vez de React Navigation puro:** navegação por arquivos reduz boilerplate e fica natural para um app de poucas telas (home + detalhes).
- **`@tanstack/react-query` + `AsyncStorage`:** o React Query cuida do cache em memória e dos estados (loading/error/refetch). O AsyncStorage persiste a última previsão para o cenário offline e a última cidade pesquisada.
- **`zustand` em vez de Context API:** menor re-render desnecessário e API mais simples que Redux para o escopo do desafio.
- **`react-native-gifted-charts`:** boa relação entre customização e simplicidade para o gráfico horário; depende de `react-native-svg`.
- **API Key fora do código:** lida apenas via `process.env.EXPO_PUBLIC_*`. Como o prefixo `EXPO_PUBLIC_` expõe a variável no bundle, em produção o ideal seria mover as chamadas para um backend proxy — fora do escopo do desafio.
- **Permissões de localização:**
  - Android: declaradas em `app.json` (`ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION`).
  - iOS: `NSLocationWhenInUseUsageDescription` e `NSLocationAlwaysUsageDescription` em `app.json` e replicadas via plugin `expo-location`.
- **Fallback de localização:** quando a permissão é negada, o app cai para uma cidade padrão configurável via `EXPO_PUBLIC_DEFAULT_CITY`.
- **Quantidade de dias na previsão:** configurável em `FORECAST_DAYS` (ver `src/constants`) e no slicing dentro de `src/utils`.

---

## Limitações e problemas encontrados

- **Warning de deployment target do `SDWebImage`** pode aparecer no build iOS — não impede execução, mas o Podfile pode precisar de ajuste em máquinas com Xcode mais recente.
- **Plano gratuito da WeatherAPI** limita histórico e chamadas/mês; em uso intenso o app pode receber 429.
- **Precisão da localização** depende do dispositivo e da permissão concedida — em alguns emuladores o GPS é mockado e retorna coordenadas zeradas.
- **Conflitos de peer-deps** podem surgir ao instalar em ambientes mais antigos do npm; usar `--legacy-peer-deps` resolve.

---

## Próximos passos

- Backend/proxy para esconder a API key em produção.
- i18n completo (atualmente o app está só em PT-BR).
- Tema claro/escuro respeitando `userInterfaceStyle` do sistema.
- Notificações push para alerta de mudança climática.
- Aumentar cobertura de testes (E2E com Detox/Maestro).
- Suporte a múltiplas cidades favoritas (hoje persiste apenas a última).
