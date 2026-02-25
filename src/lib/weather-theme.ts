export type WeatherTheme = "clear" | "cloudy" | "rain" | "snow" | "default";

export function getWeatherTheme(iconCode: string): WeatherTheme {
  const code = iconCode.slice(0, 2);
  
  switch (code) {
    case "01": // clear sky
    case "02": // few clouds
      return "clear";
    case "03": // scattered clouds
    case "04": // broken clouds
    case "50": // mist
      return "cloudy";
    case "09": // shower rain
    case "10": // rain
    case "11": // thunderstorm
      return "rain";
    case "13": // snow
      return "snow";
    default:
      return "default";
  }
}

export const weatherThemeStyles: Record<WeatherTheme, {
  gradient: string;
  iconColor: string;
  accentColor: string;
}> = {
  clear: {
    gradient: "from-sky-400 via-blue-400 to-blue-500",
    iconColor: "text-amber-400",
    accentColor: "text-sky-600",
  },
  cloudy: {
    gradient: "from-slate-400 via-gray-400 to-slate-500",
    iconColor: "text-slate-300",
    accentColor: "text-slate-600",
  },
  rain: {
    gradient: "from-slate-500 via-blue-600 to-slate-700",
    iconColor: "text-blue-300",
    accentColor: "text-blue-600",
  },
  snow: {
    gradient: "from-slate-300 via-blue-200 to-slate-400",
    iconColor: "text-sky-200",
    accentColor: "text-sky-500",
  },
  default: {
    gradient: "from-blue-400 via-sky-400 to-cyan-400",
    iconColor: "text-sky-300",
    accentColor: "text-blue-600",
  },
};

export function getIconColor(iconCode: string): string {
  const code = iconCode.slice(0, 2);
  const isDay = iconCode.endsWith("d");
  
  switch (code) {
    case "01": // clear
      return isDay ? "text-amber-400" : "text-indigo-300";
    case "02": // few clouds
      return isDay ? "text-amber-300" : "text-slate-400";
    case "03": // scattered clouds
    case "04": // broken clouds
      return "text-slate-400";
    case "09": // shower rain
    case "10": // rain
      return "text-blue-400";
    case "11": // thunderstorm
      return "text-purple-500";
    case "13": // snow
      return "text-sky-300";
    case "50": // mist
      return "text-slate-400";
    default:
      return "text-slate-500";
  }
}
