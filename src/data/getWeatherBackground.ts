export const getWeatherBackground = (weatherCode: number): string => {
  if (weatherCode === 0) return "sunny";

  if ([1, 2, 3].includes(weatherCode)) return "cloudy";

  if ([51, 53, 55, 45, 48, 56, 57].includes(weatherCode)) return "fog";

  if ([61, 63, 65, 80, 81, 82].includes(weatherCode)) return "rain";

  if ([71, 73, 75, 85, 86, 77].includes(weatherCode)) return "snow";

  if ([95, 96, 99].includes(weatherCode)) return "storm";

  return "default";
};