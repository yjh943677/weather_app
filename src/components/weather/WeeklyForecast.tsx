"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeatherIcon } from "@/lib/weather-icons";
import { Calendar, Droplets } from "lucide-react";
import type { DailyForecast } from "@/types";
import { cn } from "@/lib/utils";

interface WeeklyForecastProps {
  forecasts: DailyForecast[];
}

export function WeeklyForecast({ forecasts }: WeeklyForecastProps) {
  const formatDay = (timestamp: number, index: number) => {
    if (index === 0) return "오늘";
    const date = new Date(timestamp * 1000);
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    return `${date.getDate()}일 (${days[date.getDay()]})`;
  };

  // 전체 예보 중 최저/최고 온도 범위 계산 (온도 바 스케일링용)
  const allTemps = forecasts.flatMap((f) => [f.tempMin, f.tempMax]);
  const minTemp = Math.min(...allTemps);
  const maxTemp = Math.max(...allTemps);
  const tempRange = maxTemp - minTemp || 1;

  return (
    <Card className="border-0 shadow-md bg-white dark:bg-slate-900">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-medium">
          <Calendar className="h-4 w-4 text-blue-500" />
          주간 예보
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="space-y-2">
          {forecasts.map((forecast, index) => {
            const isToday = index === 0;
            // 온도 바 위치 계산
            const leftPercent = ((forecast.tempMin - minTemp) / tempRange) * 100;
            const widthPercent =
              ((forecast.tempMax - forecast.tempMin) / tempRange) * 100;

            return (
              <div
                key={forecast.dt}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 transition-colors",
                  isToday
                    ? "bg-blue-50 dark:bg-blue-950/30"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
              >
                {/* 요일 */}
                <span
                  className={cn(
                    "w-24 text-sm font-medium",
                    isToday && "text-blue-600 dark:text-blue-400"
                  )}
                >
                  {formatDay(forecast.dt, index)}
                </span>

                {/* 아이콘 + 강수확률 */}
                <div className="flex items-center gap-2 w-16">
                  <WeatherIcon code={forecast.icon} size="sm" colored />
                  {forecast.pop > 0 && (
                    <span className="flex items-center gap-0.5 text-xs text-blue-500">
                      <Droplets className="h-3 w-3" />
                      {forecast.pop}%
                    </span>
                  )}
                </div>

                {/* 온도 바 */}
                <div className="flex items-center gap-3 flex-1 max-w-[200px]">
                  <span className="w-8 text-right text-sm text-blue-500 font-medium">
                    {forecast.tempMin}°
                  </span>
                  <div className="relative h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="absolute h-full rounded-full bg-gradient-to-r from-blue-400 via-yellow-400 to-orange-500"
                      style={{
                        left: `${leftPercent}%`,
                        width: `${Math.max(widthPercent, 8)}%`,
                      }}
                    />
                  </div>
                  <span className="w-8 text-sm text-orange-500 font-medium">
                    {forecast.tempMax}°
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
