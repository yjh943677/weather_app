"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout";
import {
  SearchBar,
  QuickCityButtons,
  CurrentWeatherCard,
  HourlyForecast,
  WeeklyForecast,
  AirQualityCard,
  TemperatureChart,
  WeatherSkeleton,
} from "@/components/weather";
import { useGeolocation, useFavorites, useWeather } from "@/hooks";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, AlertCircle, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [selectedCity, setSelectedCity] = useState<{
    lat: number;
    lon: number;
    name: string;
  } | null>(null);

  const {
    lat: geoLat,
    lon: geoLon,
    isLoading: isLoadingLocation,
    error: geoError,
    requestLocation,
  } = useGeolocation();

  const { favorites, addFavorite, removeFavorite, isFavorite, isLoaded } =
    useFavorites();

  const currentLat = selectedCity?.lat ?? geoLat;
  const currentLon = selectedCity?.lon ?? geoLon;

  const { current, hourly, daily, isLoading, error, refetch } = useWeather(
    currentLat,
    currentLon
  );

  // 초기 로드 시 위치 요청
  useEffect(() => {
    if (isLoaded && !selectedCity && !geoLat) {
      requestLocation();
    }
  }, [isLoaded, selectedCity, geoLat, requestLocation]);

  const handleSelectCity = (lat: number, lon: number, name: string) => {
    setSelectedCity({ lat, lon, name });
  };

  const handleRequestLocation = () => {
    setSelectedCity(null);
    requestLocation();
  };

  const handleToggleFavorite = () => {
    if (!current || currentLat === null || currentLon === null) return;

    const cityName = selectedCity?.name || current.cityName;

    if (isFavorite(currentLat, currentLon)) {
      removeFavorite(currentLat, currentLon);
    } else {
      addFavorite({
        name: cityName,
        country: current.country,
        lat: currentLat,
        lon: currentLon,
      });
    }
  };

  const displayName = selectedCity?.name || current?.cityName || "";
  const isCurrentFavorite =
    currentLat !== null &&
    currentLon !== null &&
    isFavorite(currentLat, currentLon);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />

      <main className="container mx-auto max-w-2xl px-4 py-6">
        {/* 검색 영역 */}
        <div className="mb-6 space-y-4">
          <SearchBar
            onSelectCity={handleSelectCity}
            onRequestLocation={handleRequestLocation}
            isLoadingLocation={isLoadingLocation}
          />
          <QuickCityButtons
            onSelectCity={handleSelectCity}
            selectedCity={selectedCity?.name}
          />
        </div>

        {/* 즐겨찾기 도시 */}
        {favorites.length > 0 && (
          <div className="mb-6">
            <h2 className="mb-2 text-sm font-medium text-slate-500">
              즐겨찾기
            </h2>
            <div className="flex flex-wrap gap-2">
              {favorites.map((city) => (
                <Button
                  key={`${city.lat}-${city.lon}`}
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    handleSelectCity(city.lat, city.lon, city.name)
                  }
                  className="gap-1 border-pink-200 bg-pink-50 text-pink-600 hover:bg-pink-100 hover:border-pink-300 dark:border-pink-900 dark:bg-pink-950 dark:text-pink-400"
                >
                  <Heart className="h-3 w-3 fill-current" />
                  {city.name}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* 현재 도시 표시 */}
        {displayName && (
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-500" />
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                {displayName}
              </h1>
              {current && (
                <span className="text-sm text-slate-500">
                  {current.country}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={refetch}
                disabled={isLoading}
                aria-label="새로고침"
                className="rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RefreshCw
                  className={`h-4 w-4 text-slate-500 ${isLoading ? "animate-spin" : ""}`}
                />
              </Button>
              {current && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleToggleFavorite}
                  aria-label={isCurrentFavorite ? "즐겨찾기 해제" : "즐겨찾기 추가"}
                  className="rounded-full hover:bg-pink-50 dark:hover:bg-pink-950"
                >
                  <Heart
                    className={`h-5 w-5 transition-colors ${
                      isCurrentFavorite
                        ? "fill-pink-500 text-pink-500"
                        : "text-slate-400 hover:text-pink-400"
                    }`}
                  />
                </Button>
              )}
            </div>
          </div>
        )}

        {/* 에러 표시 */}
        {(error || geoError) && (
          <Card className="mb-4 border-0 bg-red-50 shadow-md dark:bg-red-950/30">
            <CardContent className="flex items-center gap-3 p-4">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <p className="text-sm text-red-600 dark:text-red-400">{error || geoError}</p>
            </CardContent>
          </Card>
        )}

        {/* 날씨 정보 */}
        {isLoading ? (
          <WeatherSkeleton />
        ) : current ? (
          <div className="space-y-4">
            <CurrentWeatherCard weather={current} />
            {hourly.length > 0 && <TemperatureChart forecasts={hourly} />}
            {hourly.length > 0 && <HourlyForecast forecasts={hourly} />}
            <AirQualityCard />
            {daily.length > 0 && <WeeklyForecast forecasts={daily} />}
          </div>
        ) : !error && !geoError ? (
          <Card className="border-0 bg-white shadow-md dark:bg-slate-900">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950">
                <MapPin className="h-10 w-10 text-blue-500" />
              </div>
              <h2 className="mb-2 text-lg font-semibold text-slate-800 dark:text-slate-100">
                날씨 정보를 확인하려면
              </h2>
              <p className="mb-6 text-sm text-slate-500">
                도시를 검색하거나 현재 위치를 사용하세요
              </p>
              <Button 
                onClick={handleRequestLocation}
                className="bg-blue-500 hover:bg-blue-600 shadow-md"
              >
                <MapPin className="mr-2 h-4 w-4" />
                현재 위치 사용
              </Button>
            </CardContent>
          </Card>
        ) : null}
      </main>
    </div>
  );
}
