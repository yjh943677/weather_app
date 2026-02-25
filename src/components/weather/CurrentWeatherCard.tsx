"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Droplets, Wind, Thermometer } from "lucide-react";
import { WeatherIcon } from "@/lib/weather-icons";
import { getWeatherTheme, weatherThemeStyles } from "@/lib/weather-theme";
import { SunTrajectory } from "./SunTrajectory";
import { WeatherInsight } from "./WeatherInsight";
import type { CurrentWeather } from "@/types";

interface CurrentWeatherCardProps {
  weather: CurrentWeather;
}

export function CurrentWeatherCard({ weather }: CurrentWeatherCardProps) {
  const theme = getWeatherTheme(weather.icon);
  const themeStyle = weatherThemeStyles[theme];

  return (
    <Card className="overflow-hidden border-0 shadow-lg">
      <CardContent className="p-0">
        {/* 메인 날씨 섹션 - 그라데이션 배경 */}
        <div
          className={`bg-gradient-to-br ${themeStyle.gradient} p-6 text-white`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* 좌측: 아이콘 + 온도 */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 blur-xl opacity-50 bg-white/30 rounded-full" />
                <WeatherIcon
                  code={weather.icon}
                  size="xl"
                  className="relative text-white drop-shadow-lg h-28 w-28"
                />
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-7xl font-bold tracking-tight">
                    {weather.temp}
                  </span>
                  <span className="text-3xl font-light">°C</span>
                </div>
                <p className="mt-1 text-xl font-medium capitalize opacity-90">
                  {weather.description}
                </p>
              </div>
            </div>

            {/* 우측: 상세 정보 */}
            <div className="flex flex-wrap gap-4 sm:flex-col sm:gap-3">
              <div className="flex items-center gap-2 rounded-lg bg-white/20 px-3 py-2 backdrop-blur-sm">
                <Thermometer className="h-5 w-5 text-orange-200" />
                <span className="text-sm">체감 {weather.feelsLike}°C</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-white/20 px-3 py-2 backdrop-blur-sm">
                <Droplets className="h-5 w-5 text-blue-200" />
                <span className="text-sm">습도 {weather.humidity}%</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-white/20 px-3 py-2 backdrop-blur-sm">
                <Wind className="h-5 w-5 text-cyan-200" />
                <span className="text-sm">풍속 {weather.windSpeed}m/s</span>
              </div>
            </div>
          </div>
        </div>

        {/* 외출 준비 가이드 */}
        <div className="px-4 pt-4">
          <WeatherInsight
            temp={weather.temp}
            weatherCode={weather.icon}
            windSpeed={weather.windSpeed}
          />
        </div>

        {/* 일출/일몰 시각화 */}
        <div className="bg-white px-2 pb-4 pt-2 dark:bg-slate-900">
          <SunTrajectory
            sunrise={weather.sunrise}
            sunset={weather.sunset}
            timezone={weather.timezone}
            currentTime={weather.dt}
          />
        </div>
      </CardContent>
    </Card>
  );
}
