import { Stack, useLocalSearchParams } from "expo-router";
import React, { useMemo } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ErrorState } from "@/components/error-state";
import { WeatherGraph } from "@/components/weather-graph";
import { BORDER_RADIUS, SPACING, TYPOGRAPHY } from "@/constants";
import { useTheme } from "@/context/theme-context";
import { useWeather } from "@/hooks";
import type { TemperatureGraphData } from "@/types";
import {
  extractHourlyData,
  formatTemperature,
} from "@/utils/weather-processor";

export default function DetailPage() {
  const { colors } = useTheme();
  const params = useLocalSearchParams();
  const dayIndex = parseInt(params.dayIndex as string) || 0;

  const { weatherData } = useWeather();

  const dayInfo = useMemo(() => {
    if (!weatherData || !weatherData.raw) return null;

    const forecastday = weatherData.raw.forecast.forecastday[dayIndex];
    if (!forecastday) return null;

    return {
      day: weatherData.forecast[dayIndex],
      raw: forecastday,
    };
  }, [weatherData, dayIndex]);

  const graphData: TemperatureGraphData[] = useMemo(() => {
    if (!weatherData?.raw) return [];
    return extractHourlyData(weatherData.raw, dayIndex);
  }, [weatherData, dayIndex]);

  if (!dayInfo) {
    return (
      <>
        <Stack.Screen options={{ title: "Detalhes" }} />
        <ErrorState error="Dados não disponíveis" />
      </>
    );
  }

  const { day, raw } = dayInfo;

  return (
    <SafeAreaView
      edges={["bottom"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Stack.Screen options={{ title: day.dateFormatted }} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={[styles.overline, { color: colors.textTertiary }]}>
            {day.dateFormatted}
          </Text>
          <View style={styles.heroRow}>
            <Text style={[styles.heroTemp, { color: colors.textPrimary }]}>
              {day.temperature}°
            </Text>
            {day.iconUrl && (
              <Image
                source={{ uri: day.iconUrl }}
                style={styles.heroIcon}
                resizeMode="contain"
              />
            )}
          </View>
          <Text style={[styles.heroCondition, { color: colors.textSecondary }]}>
            {day.condition}
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.overline, { color: colors.textTertiary }]}>
            Resumo
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statCol}>
              <Text style={[styles.statLabel, { color: colors.textTertiary }]}>
                MÍNIMA
              </Text>
              <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                {formatTemperature(day.minTemp || 0)}
              </Text>
            </View>
            <View
              style={[styles.statDivider, { backgroundColor: colors.border }]}
            />
            <View style={styles.statCol}>
              <Text style={[styles.statLabel, { color: colors.textTertiary }]}>
                MÁXIMA
              </Text>
              <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                {formatTemperature(day.maxTemp || 0)}
              </Text>
            </View>
            <View
              style={[styles.statDivider, { backgroundColor: colors.border }]}
            />
            <View style={styles.statCol}>
              <Text style={[styles.statLabel, { color: colors.textTertiary }]}>
                UMIDADE
              </Text>
              <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                {day.humidity}%
              </Text>
            </View>
          </View>
        </View>

        {graphData.length > 0 && (
          <View style={styles.section}>
            <Text
              style={[
                styles.overline,
                styles.sectionOverline,
                { color: colors.textTertiary },
              ]}
            >
              Temperatura por hora
            </Text>
            <WeatherGraph data={graphData} />
          </View>
        )}

        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.overline, { color: colors.textTertiary }]}>
            Detalhes
          </Text>

          {raw.astro && (
            <InfoRow
              label="Nascer do sol"
              value={raw.astro.sunrise}
              borderColor={colors.border}
              labelColor={colors.textSecondary}
              valueColor={colors.textPrimary}
            />
          )}

          {raw.astro && (
            <InfoRow
              label="Pôr do sol"
              value={raw.astro.sunset}
              borderColor={colors.border}
              labelColor={colors.textSecondary}
              valueColor={colors.textPrimary}
            />
          )}

          {raw.day && (
            <InfoRow
              label="Chance de chuva"
              value={`${Math.round(raw.day.daily_chance_of_rain)}%`}
              borderColor={colors.border}
              labelColor={colors.textSecondary}
              valueColor={colors.textPrimary}
              isLast
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface InfoRowProps {
  label: string;
  value: string;
  borderColor: string;
  labelColor: string;
  valueColor: string;
  isLast?: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({
  label,
  value,
  borderColor,
  labelColor,
  valueColor,
  isLast,
}) => (
  <View
    style={[
      styles.infoRow,
      !isLast && { borderBottomWidth: 1, borderBottomColor: borderColor },
    ]}
  >
    <Text style={[styles.infoLabel, { color: labelColor }]}>{label}</Text>
    <Text style={[styles.infoValue, { color: valueColor }]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  hero: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  overline: {
    ...TYPOGRAPHY.overline,
  },
  heroRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: SPACING.sm,
  },
  heroTemp: {
    fontSize: 80,
    fontWeight: "200",
    lineHeight: 84,
    letterSpacing: -2,
  },
  heroIcon: {
    width: 96,
    height: 96,
  },
  heroCondition: {
    ...TYPOGRAPHY.h3,
    marginTop: SPACING.xs,
  },
  card: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    borderRadius: BORDER_RADIUS.large,
    borderWidth: 1,
    padding: SPACING.lg,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.md,
  },
  statCol: {
    flex: 1,
  },
  statLabel: {
    ...TYPOGRAPHY.overline,
  },
  statValue: {
    ...TYPOGRAPHY.h3,
    marginTop: SPACING.xs,
  },
  statDivider: {
    width: 1,
    height: 32,
    marginHorizontal: SPACING.sm,
  },
  section: {
    marginTop: SPACING.lg,
  },
  sectionOverline: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: SPACING.md,
  },
  infoLabel: {
    ...TYPOGRAPHY.body,
  },
  infoValue: {
    ...TYPOGRAPHY.bodyMedium,
  },
});
