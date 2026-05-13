import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { ErrorState } from "@/components/error-state";
import { Icon } from "@/components/icon";
import { LoadingState } from "@/components/loading-state";
import { WeatherCard } from "@/components/weather-card";
import { BORDER_RADIUS, SPACING, STRINGS, TYPOGRAPHY } from "@/constants";
import { useTheme } from "@/context/theme-context";
import { useLocation, useWeather, useWeatherSearch } from "@/hooks";
import { saveLastCity } from "@/services/storage-service";
import { useWeatherStore } from "@/store";
import type { CitySearchResult, ProcessedWeatherDay } from "@/types";

export default function HomePage() {
  const router = useRouter();
  const { colors } = useTheme();

  const { isLoading: isLocationLoading, refetch: refetchLocation } =
    useLocation();

  const {
    weatherData,
    isLoading,
    isFetching,
    error,
    refetch: refetchWeather,
    getUpdateTime,
  } = useWeather();

  const { query, setQuery, results, isSearching, clearSearch } =
    useWeatherSearch();

  const setCurrentCity = useWeatherStore((state) => state.setCurrentCity);
  const setCurrentCoordinates = useWeatherStore(
    (state) => state.setCurrentCoordinates,
  );

  const [showSearch, setShowSearch] = useState(false);

  const headerTitle = weatherData?.location.name || "Previsão do Tempo";

  const toggleSearch = () => {
    setShowSearch((prev) => {
      if (prev) {
        setQuery("");
        clearSearch();
      }
      return !prev;
    });
  };

  const screenOptions = {
    title: headerTitle,
    headerRight: () => (
      <TouchableOpacity
        onPress={toggleSearch}
        hitSlop={8}
        style={styles.headerButton}
      >
        <Icon
          name={showSearch ? "close" : "search"}
          size={22}
          color={colors.textPrimary}
        />
      </TouchableOpacity>
    ),
  };

  const onRefresh = async () => {
    await refetchWeather();
  };

  const handleSelectCity = async (city: CitySearchResult) => {
    setQuery("");
    clearSearch();
    setShowSearch(false);

    setCurrentCity(city.name);
    setCurrentCoordinates({ lat: city.lat, lon: city.lon });
    await saveLastCity(city.name);
  };

  const handleCardPress = (_day: ProcessedWeatherDay, index: number) => {
    router.push({
      pathname: "/details",
      params: { dayIndex: index },
    });
  };

  if ((isLoading || isLocationLoading) && !weatherData) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen options={screenOptions} />
        <LoadingState count={3} />
      </View>
    );
  }

  if (error && !weatherData) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen options={screenOptions} />
        <ErrorState
          error={error}
          onRetry={() => {
            refetchLocation();
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen options={screenOptions} />

      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {showSearch && (
          <View style={styles.searchContainer}>
            <View
              style={[
                styles.searchInputWrap,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <Icon name="search" size={18} color={colors.textTertiary} />
              <TextInput
                style={[styles.searchInput, { color: colors.textPrimary }]}
                placeholder={STRINGS.searchPlaceholder}
                placeholderTextColor={colors.textTertiary}
                value={query}
                onChangeText={setQuery}
                autoFocus
              />
              {isSearching && (
                <ActivityIndicator size="small" color={colors.primary} />
              )}
            </View>

            {results.length > 0 && (
              <View
                style={[
                  styles.resultsBox,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                <FlatList
                  data={results}
                  keyExtractor={(item) => `${item.id}`}
                  ItemSeparatorComponent={() => (
                    <View
                      style={[
                        styles.separator,
                        { backgroundColor: colors.border },
                      ]}
                    />
                  )}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.resultItem}
                      onPress={() => handleSelectCity(item)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.resultName,
                          { color: colors.textPrimary },
                        ]}
                      >
                        {item.name}
                      </Text>
                      <Text
                        style={[
                          styles.resultRegion,
                          { color: colors.textSecondary },
                        ]}
                      >
                        {item.region}
                        {item.region && item.country ? ", " : ""}
                        {item.country}
                      </Text>
                    </TouchableOpacity>
                  )}
                  scrollEnabled={false}
                />
              </View>
            )}

            {query.trim().length > 0 &&
              results.length === 0 &&
              !isSearching && (
                <Text
                  style={[styles.noResults, { color: colors.textSecondary }]}
                >
                  {STRINGS.noResults}
                </Text>
              )}
          </View>
        )}

        {weatherData && !showSearch && (
          <View style={styles.heroSection}>
            <Text style={[styles.overline, { color: colors.textTertiary }]}>
              Agora em {weatherData.location.name}
            </Text>
            <View style={styles.heroRow}>
              <Text style={[styles.heroTemp, { color: colors.textPrimary }]}>
                {weatherData.current.temperature}°
              </Text>
              <View style={styles.heroMeta}>
                <Text
                  style={[
                    styles.heroCondition,
                    { color: colors.textPrimary },
                  ]}
                >
                  {weatherData.current.condition}
                </Text>
                <Text
                  style={[
                    styles.heroHumidity,
                    { color: colors.textSecondary },
                  ]}
                >
                  Umidade {weatherData.current.humidity}%
                </Text>
              </View>
            </View>
            {weatherData.timestamp && (
              <Text
                style={[styles.updateTime, { color: colors.textTertiary }]}
              >
                {STRINGS.updatedAt} {getUpdateTime()}
              </Text>
            )}
          </View>
        )}

        {weatherData && !showSearch && (
          <View style={styles.forecastContainer}>
            <Text style={[styles.overline, styles.sectionOverline, { color: colors.textTertiary }]}>
              Próximos dias
            </Text>

            {weatherData.forecast.slice(0, 3).map((day, index) => (
              <WeatherCard
                key={day.date}
                day={day}
                isToday={index === 0}
                isTomorrow={index === 1}
                onPress={() => handleCardPress(day, index)}
                isLoading={isLoading}
              />
            ))}
          </View>
        )}

        {!weatherData && !isLoading && !error && (
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Nenhum dado de previsão disponível
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  headerButton: {
    paddingHorizontal: SPACING.sm,
  },
  searchContainer: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
  },
  searchInputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: BORDER_RADIUS.medium,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    height: 48,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    ...TYPOGRAPHY.body,
    padding: 0,
  },
  resultsBox: {
    marginTop: SPACING.md,
    borderRadius: BORDER_RADIUS.medium,
    borderWidth: 1,
    overflow: "hidden",
  },
  resultItem: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  resultName: {
    ...TYPOGRAPHY.bodyMedium,
  },
  resultRegion: {
    ...TYPOGRAPHY.bodySmall,
    marginTop: 2,
  },
  separator: {
    height: 1,
  },
  noResults: {
    ...TYPOGRAPHY.body,
    textAlign: "center",
    paddingVertical: SPACING.lg,
  },
  heroSection: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  overline: {
    ...TYPOGRAPHY.overline,
  },
  heroRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: SPACING.sm,
    gap: SPACING.lg,
  },
  heroTemp: {
    fontSize: 72,
    fontWeight: "200",
    lineHeight: 76,
    letterSpacing: -2,
  },
  heroMeta: {
    flex: 1,
    paddingBottom: SPACING.sm,
  },
  heroCondition: {
    ...TYPOGRAPHY.h3,
  },
  heroHumidity: {
    ...TYPOGRAPHY.bodySmall,
    marginTop: 2,
  },
  updateTime: {
    ...TYPOGRAPHY.caption,
    marginTop: SPACING.md,
  },
  forecastContainer: {
    paddingTop: SPACING.lg,
  },
  sectionOverline: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xxl,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    textAlign: "center",
  },
});
