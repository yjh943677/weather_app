"use client";

import { Sunrise, Sunset, Sun, Moon } from "lucide-react";

interface SunTrajectoryProps {
  sunrise: number;
  sunset: number;
  timezone: number;
  currentTime: number;
}

export function SunTrajectory({
  sunrise,
  sunset,
  timezone,
  currentTime,
}: SunTrajectoryProps) {
  const formatTime = (timestamp: number) => {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    });
  };

  // 현재 시간이 일출~일몰 사이인지 계산
  const dayDuration = sunset - sunrise;
  const currentPosition = currentTime - sunrise;
  const progressPercent = Math.max(0, Math.min(100, (currentPosition / dayDuration) * 100));
  const isDaytime = currentTime >= sunrise && currentTime <= sunset;

  // 반원 궤적에서의 위치 계산 (0% = 좌측, 50% = 정상, 100% = 우측)
  const angle = (progressPercent / 100) * 180;
  const radians = (angle * Math.PI) / 180;
  
  // SVG viewBox 기준 좌표 계산
  const arcRadius = 80;
  const centerX = 100;
  const centerY = 90;
  const sunX = centerX - arcRadius * Math.cos(radians);
  const sunY = centerY - arcRadius * Math.sin(radians);

  return (
    <div className="relative w-full px-4 py-2">
      {/* SVG 반원 궤적 */}
      <svg
        viewBox="0 0 200 100"
        className="w-full h-auto"
        style={{ maxHeight: "120px" }}
      >
        {/* 배경 반원 (점선) */}
        <path
          d="M 20 90 A 80 80 0 0 1 180 90"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="4 4"
          className="text-slate-200 dark:text-slate-700"
        />

        {/* 진행된 구간 (실선) */}
        {isDaytime && (
          <path
            d={`M 20 90 A 80 80 0 0 1 ${sunX} ${sunY}`}
            fill="none"
            stroke="url(#sunGradient)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}

        {/* 그라데이션 정의 */}
        <defs>
          <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 태양/달 아이콘 위치 */}
        {isDaytime ? (
          <g filter="url(#glow)">
            <circle
              cx={sunX}
              cy={sunY}
              r="10"
              className="fill-amber-400"
            />
            <circle
              cx={sunX}
              cy={sunY}
              r="6"
              className="fill-amber-300"
            />
          </g>
        ) : (
          <g>
            <circle
              cx={progressPercent < 0 ? 20 : 180}
              cy={90}
              r="8"
              className="fill-slate-400 dark:fill-slate-500"
            />
          </g>
        )}

        {/* 지평선 */}
        <line
          x1="10"
          y1="90"
          x2="190"
          y2="90"
          stroke="currentColor"
          strokeWidth="1"
          className="text-slate-300 dark:text-slate-600"
        />
      </svg>

      {/* 일출/일몰 라벨 */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-1.5 text-sm">
          <Sunrise className="h-4 w-4 text-amber-500" />
          <span className="text-slate-600 dark:text-slate-400">
            {formatTime(sunrise)}
          </span>
        </div>
        
        {/* 현재 상태 표시 */}
        <div className="flex items-center gap-1.5">
          {isDaytime ? (
            <>
              <Sun className="h-4 w-4 text-amber-500" />
              <span className="text-xs text-slate-500">
                {Math.round(progressPercent)}% 경과
              </span>
            </>
          ) : (
            <>
              <Moon className="h-4 w-4 text-indigo-400" />
              <span className="text-xs text-slate-500">밤</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-slate-600 dark:text-slate-400">
            {formatTime(sunset)}
          </span>
          <Sunset className="h-4 w-4 text-orange-500" />
        </div>
      </div>
    </div>
  );
}
