import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { searchCities } from "@/services/weather-api";
import type { CitySearchResult } from "@/types";

const SEARCH_DEBOUNCE_MS = 500;
const SEARCH_MIN_LENGTH = 2;
const SEARCH_STALE_TIME_MS = 5 * 60 * 1000;

export const useWeatherSearch = () => {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [query]);

  const enabled = debouncedQuery.length >= SEARCH_MIN_LENGTH;

  const { data, isFetching, error } = useQuery<CitySearchResult[]>({
    queryKey: ["cities-search", debouncedQuery],
    queryFn: () => searchCities(debouncedQuery),
    enabled,
    staleTime: SEARCH_STALE_TIME_MS,
    placeholderData: keepPreviousData,
  });

  const clearSearch = () => {
    setQuery("");
    setDebouncedQuery("");
  };

  return {
    query,
    setQuery,
    results: enabled ? (data ?? []) : [],
    isSearching: enabled && isFetching,
    error: error ? (error as Error).message : null,
    clearSearch,
  };
};
