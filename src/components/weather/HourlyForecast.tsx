"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { WeatherIcon } from "@/lib/weather-icons";
import { Clock, Droplets } from "lucide-react";
import type { HourlyForecast as HourlyForecastType } from "@/types";
import { cn } from "@/lib/utils";

interface HourlyForecastProps {
  forecasts: HourlyForecastType[];
}

export function HourlyForecast({ forecasts }: HourlyForecastProps) {
  const formatHour = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      hour12: false,
    });
  };

  return (
    <Card className="border-0 shadow-md bg-white dark:bg-slate-900">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-medium">
          <Clock className="h-4 w-4 text-blue-500" />
          시간별 예보
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-3">
            {forecasts.map((forecast, index) => {
              const isNow = index === 0;
              return (
                <div
                  key={forecast.dt}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl px-4 py-3 transition-all",
                    isNow
                      ? "bg-blue-500 text-white shadow-md"
                      : "bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700"
                  )}
                >
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isNow ? "text-blue-100" : "text-muted-foreground"
                    )}
                  >
                    {isNow ? "지금" : formatHour(forecast.dt)}
                  </span>
                  <WeatherIcon
                    code={forecast.icon}
                    size="md"
                    colored={!isNow}
                    className={isNow ? "text-white" : ""}
                  />
                  <span
                    className={cn(
                      "text-lg font-semibold",
                      isNow ? "text-white" : ""
                    )}
                  >
                    {forecast.temp}°
                  </span>
                  {forecast.pop > 0 && (
                    <div
                      className={cn(
                        "flex items-center gap-1 text-xs",
                        isNow ? "text-blue-100" : "text-blue-500"
                      )}
                    >
                      <Droplets className="h-3 w-3" />
                      {forecast.pop}%
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
