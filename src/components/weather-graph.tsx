import { BORDER_RADIUS, SPACING, TYPOGRAPHY } from "@/constants";
import { useTheme } from "@/context/theme-context";
import type { TemperatureGraphData } from "@/types";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LineChart } from "react-native-gifted-charts";

interface Props {
  data: TemperatureGraphData[];
  isLoading?: boolean;
}

export const WeatherGraph: React.FC<Props> = ({ data, isLoading = false }) => {
  const { colors } = useTheme();

  const containerStyle = [
    styles.container,
    { backgroundColor: colors.surface, borderColor: colors.border },
  ];

  if (isLoading) {
    return (
      <View style={containerStyle}>
        <View
          style={[
            styles.skeleton,
            { backgroundColor: colors.surfaceVariant },
          ]}
        />
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View style={containerStyle}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Sem dados disponíveis
        </Text>
      </View>
    );
  }

  const chartData = data.map((item) => ({
    value: item.temperature,
    label: item.time,
    customLabel: `${item.temperature}°`,
  }));

  const temperatures = data.map((d) => d.temperature);
  const minTemp = Math.min(...temperatures);
  const maxTemp = Math.max(...temperatures);

  return (
    <View style={containerStyle}>
      <LineChart
        data={chartData}
        height={220}
        showVerticalLines={false}
        color={colors.primary}
        thickness={2}
        maxValue={40}
        yAxisColor={colors.transparent}
        xAxisColor={colors.border}
        xAxisLabelTextStyle={{
          color: colors.textTertiary,
          fontSize: 11,
        }}
        yAxisTextStyle={{
          color: colors.textTertiary,
          fontSize: 11,
        }}
        formatYLabel={(y) => `${y}°`}
        stepValue={5}
        dataPointsColor={colors.primary}
        dataPointsRadius={3}
        startFillColor={colors.primary}
        endFillColor={colors.primaryLight}
        startOpacity={0.18}
        endOpacity={0}
        initialSpacing={16}
        spacing={36}
        hideRules={false}
        rulesType="solid"
        rulesColor={colors.border}
        textShiftY={-6}
        textFontSize={10}
        textColor={colors.textSecondary}
      />

      <View style={[styles.range, { borderTopColor: colors.border }]}>
        <View style={styles.rangePair}>
          <Text style={[styles.rangeLabel, { color: colors.textTertiary }]}>
            MÍN
          </Text>
          <Text style={[styles.rangeValue, { color: colors.textPrimary }]}>
            {Math.round(minTemp)}°
          </Text>
        </View>
        <View style={styles.rangePair}>
          <Text style={[styles.rangeLabel, { color: colors.textTertiary }]}>
            MÁX
          </Text>
          <Text style={[styles.rangeValue, { color: colors.textPrimary }]}>
            {Math.round(maxTemp)}°
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BORDER_RADIUS.large,
    paddingTop: SPACING.lg,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    marginHorizontal: SPACING.md,
    borderWidth: 1,
    overflow: "hidden",
  },
  skeleton: {
    height: 220,
    borderRadius: BORDER_RADIUS.medium,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    textAlign: "center",
    paddingVertical: SPACING.lg,
  },
  range: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
  },
  rangePair: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: SPACING.xs,
  },
  rangeLabel: {
    ...TYPOGRAPHY.overline,
  },
  rangeValue: {
    ...TYPOGRAPHY.h3,
  },
});
