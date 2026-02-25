"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wind, Sun, Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

interface AirQualityData {
  pm10: number;
  pm25: number;
  uvIndex: number;
}

interface AirQualityCardProps {
  data?: AirQualityData;
}

// Mock 데이터
const mockData: AirQualityData = {
  pm10: 45,
  pm25: 23,
  uvIndex: 6,
};

type AirQualityLevel = "good" | "moderate" | "unhealthy" | "bad";

function getPM10Level(value: number): { level: AirQualityLevel; label: string } {
  if (value <= 30) return { level: "good", label: "좋음" };
  if (value <= 80) return { level: "moderate", label: "보통" };
  if (value <= 150) return { level: "unhealthy", label: "나쁨" };
  return { level: "bad", label: "매우나쁨" };
}

function getPM25Level(value: number): { level: AirQualityLevel; label: string } {
  if (value <= 15) return { level: "good", label: "좋음" };
  if (value <= 35) return { level: "moderate", label: "보통" };
  if (value <= 75) return { level: "unhealthy", label: "나쁨" };
  return { level: "bad", label: "매우나쁨" };
}

function getUVLevel(value: number): { level: AirQualityLevel; label: string } {
  if (value <= 2) return { level: "good", label: "낮음" };
  if (value <= 5) return { level: "moderate", label: "보통" };
  if (value <= 7) return { level: "unhealthy", label: "높음" };
  return { level: "bad", label: "매우높음" };
}

const levelStyles: Record<AirQualityLevel, { badge: string; progress: string; text: string }> = {
  good: {
    badge: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/50 dark:text-emerald-300",
    progress: "bg-emerald-500",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  moderate: {
    badge: "bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-900/50 dark:text-amber-300",
    progress: "bg-amber-500",
    text: "text-amber-600 dark:text-amber-400",
  },
  unhealthy: {
    badge: "bg-orange-100 text-orange-700 hover:bg-orange-100 dark:bg-orange-900/50 dark:text-orange-300",
    progress: "bg-orange-500",
    text: "text-orange-600 dark:text-orange-400",
  },
  bad: {
    badge: "bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/50 dark:text-red-300",
    progress: "bg-red-500",
    text: "text-red-600 dark:text-red-400",
  },
};

interface AirQualityItemProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
  level: AirQualityLevel;
  levelLabel: string;
  maxValue: number;
}

function AirQualityItem({
  icon,
  label,
  value,
  unit,
  level,
  levelLabel,
  maxValue,
}: AirQualityItemProps) {
  const styles = levelStyles[level];
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn("rounded-lg p-1.5", styles.text)}>{icon}</div>
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
            {label}
          </span>
        </div>
        <Badge variant="secondary" className={cn("text-xs", styles.badge)}>
          {levelLabel}
        </Badge>
      </div>
      <div className="flex items-end justify-between">
        <span className={cn("text-2xl font-bold", styles.text)}>
          {value}
          <span className="ml-1 text-sm font-normal text-slate-400">{unit}</span>
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className={cn("h-full rounded-full transition-all", styles.progress)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function AirQualityCard({ data = mockData }: AirQualityCardProps) {
  const pm10Status = getPM10Level(data.pm10);
  const pm25Status = getPM25Level(data.pm25);
  const uvStatus = getUVLevel(data.uvIndex);

  return (
    <Card className="border-0 bg-white shadow-md dark:bg-slate-900">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-medium">
          <Wind className="h-4 w-4 text-blue-500" />
          대기질 및 건강 지수
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <AirQualityItem
            icon={<Droplets className="h-4 w-4" />}
            label="미세먼지"
            value={data.pm10}
            unit="㎍/㎥"
            level={pm10Status.level}
            levelLabel={pm10Status.label}
            maxValue={150}
          />
          <AirQualityItem
            icon={<Droplets className="h-4 w-4" />}
            label="초미세먼지"
            value={data.pm25}
            unit="㎍/㎥"
            level={pm25Status.level}
            levelLabel={pm25Status.label}
            maxValue={75}
          />
          <AirQualityItem
            icon={<Sun className="h-4 w-4" />}
            label="자외선"
            value={data.uvIndex}
            unit=""
            level={uvStatus.level}
            levelLabel={uvStatus.label}
            maxValue={11}
          />
        </div>
      </CardContent>
    </Card>
  );
}
