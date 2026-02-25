// OpenWeatherMap API 2.5 응답 타입

export interface Coordinates {
  lat: number;
  lon: number;
}

export interface City {
  name: string;
  country: string;
  coord: Coordinates;
  localName?: string;
}

// 현재 날씨 API 응답 (api.openweathermap.org/data/2.5/weather)
export interface CurrentWeatherResponse {
  coord: Coordinates;
  weather: WeatherCondition[];
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  id: number;
  name: string;
}

export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

// 5일/3시간 예보 API 응답 (api.openweathermap.org/data/2.5/forecast)
export interface ForecastResponse {
  cod: string;
  message: number;
  cnt: number;
  list: ForecastItem[];
  city: {
    id: number;
    name: string;
    coord: Coordinates;
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

export interface ForecastItem {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: WeatherCondition[];
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  visibility: number;
  pop: number;
  rain?: {
    "3h": number;
  };
  snow?: {
    "3h": number;
  };
  sys: {
    pod: "d" | "n";
  };
  dt_txt: string;
}

// Geocoding API 응답 (api.openweathermap.org/geo/1.0/direct)
export interface GeocodingResult {
  name: string;
  local_names?: Record<string, string>;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

// 앱 내부에서 사용하는 정제된 타입
export interface CurrentWeather {
  cityName: string;
  country: string;
  temp: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  sunrise: number;
  sunset: number;
  timezone: number;
  dt: number;
}

export interface HourlyForecast {
  dt: number;
  temp: number;
  icon: string;
  description: string;
  pop: number;
}

export interface DailyForecast {
  dt: number;
  tempMin: number;
  tempMax: number;
  icon: string;
  description: string;
  pop: number;
}

export interface FavoriteCity {
  name: string;
  country: string;
  lat: number;
  lon: number;
}
