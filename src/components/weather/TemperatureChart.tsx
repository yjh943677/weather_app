"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import type { HourlyForecast } from "@/types";

interface TemperatureChartProps {
  forecasts: HourlyForecast[];
}

export function TemperatureChart({ forecasts }: TemperatureChartProps) {
  if (forecasts.length === 0) return null;

  const temps = forecasts.map((f) => f.temp);
  const minTemp = Math.min(...temps);
  const maxTemp = Math.max(...temps);
  const tempRange = maxTemp - minTemp || 1;

  // SVG 설정
  const width = 100;
  const height = 40;
  const padding = { top: 8, bottom: 8, left: 0, right: 0 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // 포인트 계산
  const points = forecasts.map((forecast, index) => {
    const x = padding.left + (index / (forecasts.length - 1)) * chartWidth;
    const y =
      padding.top +
      chartHeight -
      ((forecast.temp - minTemp) / tempRange) * chartHeight;
    return { x, y, temp: forecast.temp };
  });

  // SVG Path 생성 (부드러운 곡선)
  const createSmoothPath = () => {
    if (points.length < 2) return "";

    let path = `M ${points[0].x} ${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
      const current = points[i];
      const next = points[i + 1];
      const midX = (current.x + next.x) / 2;

      path += ` C ${midX} ${current.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
    }

    return path;
  };

  // 그라데이션 영역 Path
  const createAreaPath = () => {
    const linePath = createSmoothPath();
    if (!linePath) return "";

    const lastPoint = points[points.length - 1];
    const firstPoint = points[0];

    return `${linePath} L ${lastPoint.x} ${height} L ${firstPoint.x} ${height} Z`;
  };

  const formatHour = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      hour12: false,
    });
  };

  return (
    <Card className="border-0 shadow-md overflow-hidden">
      <div className="bg-gradient-to-br from-sky-400 via-blue-500 to-blue-600">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-medium text-white/90">
            <TrendingUp className="h-4 w-4" />
            기온 변화
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          {/* 온도 라벨 (상단) */}
          <div className="flex justify-between mb-2 px-1">
            {forecasts.map((forecast) => (
              <div
                key={forecast.dt}
                className="flex flex-col items-center"
                style={{ width: `${100 / forecasts.length}%` }}
              >
                <span className="text-xs font-semibold text-white">
                  {forecast.temp}°C
                </span>
              </div>
            ))}
          </div>

          {/* SVG 차트 */}
          <div className="relative w-full" style={{ height: "100px" }}>
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              <defs>
                {/* 영역 그라데이션 */}
                <linearGradient
                  id="areaGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
                </linearGradient>

                {/* 라인 그라데이션 */}
                <linearGradient
                  id="lineGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#7dd3fc" />
                </linearGradient>

                {/* 글로우 필터 */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="1" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* 기준선 (0도) */}
              {minTemp <= 0 && maxTemp >= 0 && (
                <line
                  x1={padding.left}
                  y1={
                    padding.top +
                    chartHeight -
                    ((0 - minTemp) / tempRange) * chartHeight
                  }
                  x2={width - padding.right}
                  y2={
                    padding.top +
                    chartHeight -
                    ((0 - minTemp) / tempRange) * chartHeight
                  }
                  stroke="rgba(103, 232, 249, 0.5)"
                  strokeWidth="0.3"
                />
              )}

              {/* 영역 채우기 */}
              <path
                d={createAreaPath()}
                fill="url(#areaGradient)"
              />

              {/* 메인 라인 */}
              <path
                d={createSmoothPath()}
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="0.8"
                strokeLinecap="round"
                filter="url(#glow)"
              />

              {/* 데이터 포인트 */}
              {points.map((point, index) => (
                <circle
                  key={index}
                  cx={point.x}
                  cy={point.y}
                  r="1"
                  fill="white"
                  opacity="0.8"
                />
              ))}
            </svg>
          </div>

          {/* 시간 라벨 (하단) */}
          <div className="flex justify-between mt-2 px-1">
            {forecasts.map((forecast, index) => (
              <div
                key={forecast.dt}
                className="flex flex-col items-center"
                style={{ width: `${100 / forecasts.length}%` }}
              >
                <span className="text-xs text-white/60">
                  {index === 0 ? "지금" : formatHour(forecast.dt)}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
