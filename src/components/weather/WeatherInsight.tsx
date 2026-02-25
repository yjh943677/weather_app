"use client";

import { getWeatherInsight } from "@/lib/weather-insight";
import { cn } from "@/lib/utils";
import { Lightbulb } from "lucide-react";

interface WeatherInsightProps {
  temp: number;
  weatherCode: string;
  windSpeed: number;
}

const typeStyles = {
  cold: "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/50 dark:border-blue-800 dark:text-blue-300",
  hot: "bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-950/50 dark:border-orange-800 dark:text-orange-300",
  rain: "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/50 dark:border-indigo-800 dark:text-indigo-300",
  snow: "bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-950/50 dark:border-sky-800 dark:text-sky-300",
  wind: "bg-cyan-50 border-cyan-200 text-cyan-700 dark:bg-cyan-950/50 dark:border-cyan-800 dark:text-cyan-300",
  uv: "bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-300",
  mild: "bg-green-50 border-green-200 text-green-700 dark:bg-green-950/50 dark:border-green-800 dark:text-green-300",
  default: "bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300",
};

export function WeatherInsight({
  temp,
  weatherCode,
  windSpeed,
}: WeatherInsightProps) {
  const insight = getWeatherInsight(temp, weatherCode, windSpeed);

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors",
        typeStyles[insight.type]
      )}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/60 dark:bg-black/20">
        <Lightbulb className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">
          <span className="mr-2">{insight.icon}</span>
          {insight.message}
        </p>
      </div>
    </div>
  );
}
