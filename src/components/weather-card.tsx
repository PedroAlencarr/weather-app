import { BORDER_RADIUS, SPACING, TYPOGRAPHY } from "@/constants";
import { useTheme } from "@/context/theme-context";
import type { ProcessedWeatherDay } from "@/types";
import { formatTemperature } from "@/utils/weather-processor";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  day: ProcessedWeatherDay;
  isToday?: boolean;
  isTomorrow?: boolean;
  onPress?: () => void;
  isLoading?: boolean;
}

export const WeatherCard: React.FC<Props> = ({
  day,
  isToday = false,
  isTomorrow = false,
  onPress,
  isLoading = false,
}) => {
  const { colors } = useTheme();

  const label = isToday ? "Hoje" : isTomorrow ? "Amanhã" : day.dateFormatted;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLoading}
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        isLoading && styles.disabled,
      ]}
      activeOpacity={0.85}
    >
      <View style={styles.topRow}>
        <View style={styles.dateGroup}>
          <Text style={[styles.dayLabel, { color: colors.textPrimary }]}>
            {label}
          </Text>
          {(isToday || isTomorrow) && (
            <Text style={[styles.dateBelow, { color: colors.textTertiary }]}>
              {day.dateFormatted}
            </Text>
          )}
        </View>

        {day.iconUrl && (
          <Image
            source={{ uri: day.iconUrl }}
            style={styles.icon}
            resizeMode="contain"
          />
        )}
      </View>

      <Text style={[styles.condition, { color: colors.textSecondary }]}>
        {day.condition}
      </Text>

      <View style={styles.tempRow}>
        <Text style={[styles.temperature, { color: colors.textPrimary }]}>
          {formatTemperature(day.temperature)}
        </Text>
        {day.minTemp !== undefined && day.maxTemp !== undefined && (
          <Text style={[styles.range, { color: colors.textTertiary }]}>
            {formatTemperature(day.minTemp, false)} /{" "}
            {formatTemperature(day.maxTemp, false)}
          </Text>
        )}
      </View>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <View style={styles.metric}>
          <Text
            style={[styles.metricLabel, { color: colors.textTertiary }]}
          >
            UMIDADE
          </Text>
          <Text style={[styles.metricValue, { color: colors.textPrimary }]}>
            {day.humidity}%
          </Text>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.metric}>
          <Text
            style={[styles.metricLabel, { color: colors.textTertiary }]}
          >
            MÉDIA
          </Text>
          <Text style={[styles.metricValue, { color: colors.textPrimary }]}>
            {formatTemperature(day.temperature)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BORDER_RADIUS.large,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    padding: SPACING.lg,
    borderWidth: 1,
  },
  disabled: {
    opacity: 0.6,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  dateGroup: {
    flex: 1,
  },
  dayLabel: {
    ...TYPOGRAPHY.h3,
  },
  dateBelow: {
    ...TYPOGRAPHY.bodySmall,
    marginTop: 2,
  },
  icon: {
    width: 56,
    height: 56,
  },
  condition: {
    ...TYPOGRAPHY.body,
    marginTop: SPACING.xs,
  },
  tempRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginTop: SPACING.md,
  },
  temperature: {
    fontSize: 40,
    fontWeight: "300",
    lineHeight: 44,
    letterSpacing: -1,
  },
  range: {
    ...TYPOGRAPHY.bodySmall,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
  },
  metric: {
    flex: 1,
  },
  metricLabel: {
    ...TYPOGRAPHY.overline,
  },
  metricValue: {
    ...TYPOGRAPHY.bodyMedium,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 28,
    marginHorizontal: SPACING.md,
  },
});
