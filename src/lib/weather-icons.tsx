import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudDrizzle,
  CloudLightning,
  CloudSnow,
  CloudFog,
} from "lucide-react";
import { getIconColor } from "./weather-theme";
import { cn } from "./utils";

interface WeatherIconProps {
  code: string;
  className?: string;
  colored?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses = {
  sm: "h-5 w-5",
  md: "h-8 w-8",
  lg: "h-12 w-12",
  xl: "h-24 w-24",
};

export function WeatherIcon({
  code,
  className,
  colored = false,
  size = "md",
}: WeatherIconProps) {
  const colorClass = colored ? getIconColor(code) : "";
  const sizeClass = sizeClasses[size];
  const combinedClass = cn(sizeClass, colorClass, className);

  switch (code) {
    case "01d":
      return <Sun className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "01n":
      return <Moon className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "02d":
      return <CloudSun className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "02n":
      return <CloudMoon className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "03d":
    case "03n":
    case "04d":
    case "04n":
      return <Cloud className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "09d":
    case "09n":
      return <CloudDrizzle className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "10d":
    case "10n":
      return <CloudRain className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "11d":
    case "11n":
      return <CloudLightning className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "13d":
    case "13n":
      return <CloudSnow className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    case "50d":
    case "50n":
      return <CloudFog className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
    default:
      return <Cloud className={combinedClass} strokeWidth={colored ? 2.5 : 2} />;
  }
}
