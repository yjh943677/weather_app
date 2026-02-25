"use client";

import { useState, useEffect, useCallback } from "react";
import { getCurrentWeather, getForecast } from "@/services";
import type { CurrentWeather, HourlyForecast, DailyForecast } from "@/types";

interface WeatherState {
  current: CurrentWeather | null;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  isLoading: boolean;
  error: string | null;
}

export function useWeather(lat: number | null, lon: number | null) {
  const [state, setState] = useState<WeatherState>({
    current: null,
    hourly: [],
    daily: [],
    isLoading: false,
    error: null,
  });

  const fetchWeather = useCallback(async () => {
    if (lat === null || lon === null) return;

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const [current, forecast] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
      ]);

      setState({
        current,
        hourly: forecast.hourly,
        daily: forecast.daily,
        isLoading: false,
        error: null,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : "날씨 정보를 가져올 수 없습니다.",
      }));
    }
  }, [lat, lon]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  return { ...state, refetch: fetchWeather };
}
