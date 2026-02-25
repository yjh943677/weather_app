export interface WeatherInsight {
  message: string;
  icon: string;
  type: "cold" | "hot" | "rain" | "snow" | "wind" | "uv" | "mild" | "default";
}

export function getWeatherInsight(
  temp: number,
  weatherCode: string,
  windSpeed: number
): WeatherInsight {
  const code = weatherCode.slice(0, 2);

  // 비/눈 체크 우선
  if (code === "09" || code === "10" || code === "11") {
    return {
      message: "외출 시 우산을 꼭 챙기세요",
      icon: "☂️",
      type: "rain",
    };
  }

  if (code === "13") {
    return {
      message: "눈이 오니 미끄럼에 주의하세요",
      icon: "🌨️",
      type: "snow",
    };
  }

  // 강풍 체크
  if (windSpeed >= 10) {
    return {
      message: "바람이 강하니 외투를 단단히 여미세요",
      icon: "💨",
      type: "wind",
    };
  }

  // 온도 기반 추천
  if (temp <= 0) {
    return {
      message: "영하의 날씨! 패딩과 장갑을 챙기세요",
      icon: "🧤",
      type: "cold",
    };
  }

  if (temp <= 5) {
    return {
      message: "패딩과 목도리를 챙기세요",
      icon: "🧥",
      type: "cold",
    };
  }

  if (temp <= 10) {
    return {
      message: "두꺼운 외투가 필요한 날씨예요",
      icon: "🧥",
      type: "cold",
    };
  }

  if (temp <= 15) {
    return {
      message: "가벼운 겉옷이 일교차에 좋아요",
      icon: "👔",
      type: "mild",
    };
  }

  if (temp <= 20) {
    return {
      message: "얇은 가디건이나 셔츠가 적당해요",
      icon: "👕",
      type: "mild",
    };
  }

  if (temp <= 25) {
    return {
      message: "반팔도 괜찮은 따뜻한 날씨예요",
      icon: "😎",
      type: "mild",
    };
  }

  if (temp <= 30) {
    return {
      message: "더운 날씨! 시원한 옷차림을 추천해요",
      icon: "🩳",
      type: "hot",
    };
  }

  // 30도 이상
  return {
    message: "폭염 주의! 수분 섭취를 충분히 하세요",
    icon: "🥵",
    type: "hot",
  };
}
