"use client";

import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface QuickCity {
  name: string;
  lat: number;
  lon: number;
}

const QUICK_CITIES: QuickCity[] = [
  { name: "서울", lat: 37.5665, lon: 126.978 },
  { name: "부산", lat: 35.1796, lon: 129.0756 },
  { name: "인천", lat: 37.4563, lon: 126.7052 },
  { name: "대구", lat: 35.8714, lon: 128.6014 },
  { name: "제주", lat: 33.4996, lon: 126.5312 },
];

interface QuickCityButtonsProps {
  onSelectCity: (lat: number, lon: number, name: string) => void;
  selectedCity?: string;
}

export function QuickCityButtons({
  onSelectCity,
  selectedCity,
}: QuickCityButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {QUICK_CITIES.map((city) => {
        const isSelected = selectedCity === city.name;
        return (
          <Button
            key={city.name}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            onClick={() => onSelectCity(city.lat, city.lon, city.name)}
            className={
              isSelected
                ? "bg-blue-500 hover:bg-blue-600 shadow-md"
                : "border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:hover:bg-blue-950"
            }
          >
            {isSelected && <MapPin className="mr-1 h-3 w-3" />}
            {city.name}
          </Button>
        );
      })}
    </div>
  );
}
