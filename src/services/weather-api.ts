import type {
  CurrentWeatherResponse,
  ForecastResponse,
  GeocodingResult,
  CurrentWeather,
  HourlyForecast,
  DailyForecast,
} from "@/types";

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

export async function getCurrentWeather(
  lat: number,
  lon: number
): Promise<CurrentWeather> {
  const response = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=kr`
  );

  if (!response.ok) {
    throw new Error(`날씨 정보를 가져오는데 실패했습니다: ${response.status}`);
  }

  const data: CurrentWeatherResponse = await response.json();

  return {
    cityName: data.name,
    country: data.sys.country,
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    tempMin: Math.round(data.main.temp_min),
    tempMax: Math.round(data.main.temp_max),
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    timezone: data.timezone,
    dt: data.dt,
  };
}

export async function getForecast(
  lat: number,
  lon: number
): Promise<{ hourly: HourlyForecast[]; daily: DailyForecast[] }> {
  const response = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=kr`
  );

  if (!response.ok) {
    throw new Error(`예보 정보를 가져오는데 실패했습니다: ${response.status}`);
  }

  const data: ForecastResponse = await response.json();

  // 시간별 예보 (24시간, 3시간 간격 = 8개)
  const hourly: HourlyForecast[] = data.list.slice(0, 8).map((item) => ({
    dt: item.dt,
    temp: Math.round(item.main.temp),
    icon: item.weather[0].icon,
    description: item.weather[0].description,
    pop: Math.round(item.pop * 100),
  }));

  // 일별 예보 (5일) - 같은 날짜의 데이터를 그룹화하여 최저/최고 온도 계산
  const dailyMap = new Map<
    string,
    { temps: number[]; icons: string[]; descriptions: string[]; pops: number[]; dt: number }
  >();

  data.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString();
    const existing = dailyMap.get(date);

    if (existing) {
      existing.temps.push(item.main.temp);
      existing.pops.push(item.pop);
      // 낮 시간대(12시~15시) 아이콘 우선
      const hour = new Date(item.dt * 1000).getHours();
      if (hour >= 12 && hour <= 15) {
        existing.icons.unshift(item.weather[0].icon);
        existing.descriptions.unshift(item.weather[0].description);
      } else {
        existing.icons.push(item.weather[0].icon);
        existing.descriptions.push(item.weather[0].description);
      }
    } else {
      dailyMap.set(date, {
        temps: [item.main.temp],
        icons: [item.weather[0].icon],
        descriptions: [item.weather[0].description],
        pops: [item.pop],
        dt: item.dt,
      });
    }
  });

  const daily: DailyForecast[] = Array.from(dailyMap.values())
    .slice(0, 5)
    .map((day) => ({
      dt: day.dt,
      tempMin: Math.round(Math.min(...day.temps)),
      tempMax: Math.round(Math.max(...day.temps)),
      icon: day.icons[0],
      description: day.descriptions[0],
      pop: Math.round(Math.max(...day.pops) * 100),
    }));

  return { hourly, daily };
}

export async function searchCities(query: string): Promise<GeocodingResult[]> {
  if (!query.trim()) return [];

  const response = await fetch(
    `${GEO_URL}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error(`도시 검색에 실패했습니다: ${response.status}`);
  }

  return response.json();
}

export async function reverseGeocode(
  lat: number,
  lon: number
): Promise<GeocodingResult | null> {
  const response = await fetch(
    `${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error(`위치 정보를 가져오는데 실패했습니다: ${response.status}`);
  }

  const data: GeocodingResult[] = await response.json();
  return data[0] || null;
}
