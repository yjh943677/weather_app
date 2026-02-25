"use client";

import { useState, useCallback, useSyncExternalStore } from "react";
import type { FavoriteCity } from "@/types";

const STORAGE_KEY = "simpleweather-favorites";

function getStoredFavorites(): FavoriteCity[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites: FavoriteCity[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    console.error("즐겨찾기 저장 실패");
  }
}

const emptySubscribe = () => () => {};

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteCity[]>(getStoredFavorites);
  const isLoaded = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const addFavorite = useCallback((city: FavoriteCity) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (f) => f.lat === city.lat && f.lon === city.lon
      );
      if (exists) return prev;
      const updated = [...prev, city];
      saveFavorites(updated);
      return updated;
    });
  }, []);

  const removeFavorite = useCallback((lat: number, lon: number) => {
    setFavorites((prev) => {
      const updated = prev.filter((f) => !(f.lat === lat && f.lon === lon));
      saveFavorites(updated);
      return updated;
    });
  }, []);

  const isFavorite = useCallback(
    (lat: number, lon: number) => {
      return favorites.some((f) => f.lat === lat && f.lon === lon);
    },
    [favorites]
  );

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    isLoaded,
  };
}
