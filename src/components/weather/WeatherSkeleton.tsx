"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function CurrentWeatherSkeleton() {
  return (
    <Card className="overflow-hidden border-0 shadow-lg">
      <CardContent className="p-0">
        <div className="bg-gradient-to-br from-slate-300 to-slate-400 p-6 dark:from-slate-700 dark:to-slate-800">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Skeleton className="h-28 w-28 rounded-full bg-white/30" />
              <div>
                <Skeleton className="h-16 w-32 bg-white/30" />
                <Skeleton className="mt-2 h-6 w-24 bg-white/30" />
              </div>
            </div>
            <div className="space-y-3">
              <Skeleton className="h-10 w-32 rounded-lg bg-white/20" />
              <Skeleton className="h-10 w-28 rounded-lg bg-white/20" />
              <Skeleton className="h-10 w-32 rounded-lg bg-white/20" />
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-8 bg-white px-6 py-4 dark:bg-slate-900">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-5 w-28" />
        </div>
      </CardContent>
    </Card>
  );
}

export function HourlyForecastSkeleton() {
  return (
    <Card className="border-0 shadow-md bg-white dark:bg-slate-900">
      <CardHeader className="pb-3">
        <Skeleton className="h-5 w-24" />
      </CardHeader>
      <CardContent className="pb-4">
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 dark:bg-slate-800"
            >
              <Skeleton className="h-4 w-10" />
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-5 w-8" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function WeeklyForecastSkeleton() {
  return (
    <Card className="border-0 shadow-md bg-white dark:bg-slate-900">
      <CardHeader className="pb-3">
        <Skeleton className="h-5 w-20" />
      </CardHeader>
      <CardContent className="pb-4">
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-800"
            >
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5 w-5 rounded-full" />
              <div className="flex items-center gap-3">
                <Skeleton className="h-4 w-8" />
                <Skeleton className="h-2 w-24 rounded-full" />
                <Skeleton className="h-4 w-8" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function WeatherSkeleton() {
  return (
    <div className="space-y-4">
      <CurrentWeatherSkeleton />
      <HourlyForecastSkeleton />
      <WeeklyForecastSkeleton />
    </div>
  );
}
