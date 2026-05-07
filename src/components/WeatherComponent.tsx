import { fetchWeatherApi } from "openmeteo";
import { useEffect, useState } from "react";
import { code } from "../data/codeMeteoEmoji";
import type { WeatherData, Props } from "../data/type";

function WeatherComponent( { classe }: Props ) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const range = (start: number, stop: number, step: number) =>
    Array.from({ length: (stop - start) / step }, (_, i) => start + i * step);  

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = {
          latitude: 41.930354,
          longitude: 8.739536,
          current:
            "temperature_2m,weather_code,wind_speed_10m,wind_direction_10m",
          daily: "weather_code,temperature_2m_max,temperature_2m_min",
        };

        const url = "https://api.open-meteo.com/v1/forecast";
        const responses = await fetchWeatherApi(url, params);
        // console.log(responses);

        const response = await responses[0];

        const utcOffsetSeconds = response.utcOffsetSeconds();

        const current = response.current()!;
        const daily = response.daily()!;

        const weatherData: WeatherData = {
          current: {
            time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
            temperature: current.variables(0)!.value(),
            weatherCode: current.variables(1)!.value(),
            windSpeed: current.variables(2)!.value(),
            windDirection: current.variables(3)!.value(),
          },
          daily: {
            time: range(
              Number(daily.time()),
              Number(daily.timeEnd()),
              daily.interval(),
            ).map((t) => new Date((t + utcOffsetSeconds) * 1000)),
            weather_code: Array.from(daily.variables(0)!.valuesArray()!),
            temperatureMax: Array.from(daily.variables(1)!.valuesArray()!),
            temperatureMin: Array.from(daily.variables(2)!.valuesArray()!),
          },
        };

        setData(weatherData);
      } catch (err) {
        setError("Erreur lors du chargement météo");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  
  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;
  return (
      <div className="space-y-4">
      <ul className="list bg-base-100 rounded-box shadow-md">
      <div className={classe}>
          <li className="p-4 pb-2 text-xl opacity-60 tracking-wide ml-5">
            Maintenant
          </li>

          <li className="list-row">
            <figure className="text-2xl flex items-center">
              {code[data?.current.weatherCode as keyof typeof code] ?? "❓"}
            </figure>
            <div className="card-actions flex items-center">
            <div className="flex gap-3 flex-wrap">
              
              <div className="bg-linear-to-br from-orange-400 to-red-500 text-white px-4 py-2 rounded-xl shadow-lg">
                🌡️ Temperature : {Math.round(data?.current.temperature)}°C
              </div>

              <div className="bg-linear-to-br from-blue-400 to-cyan-500 text-white px-4 py-2 rounded-xl shadow-lg">
                🧭 Direction du vent {Math.round(data?.current.windDirection)}°
              </div>

              <div className="bg-linear-to-br from-gray-700 to-gray-900 text-white px-4 py-2 rounded-xl shadow-lg">
                💨 Vitesse du vent: {Math.round(data?.current.windSpeed)} km/h
              </div>

            </div>
          </div>
            <div className="flex flex-col items-center">

            <p id="taille" className="text-4xl md:text-5xl font-bold text-blue-50 tracking-tight">
                {data?.current.time.toLocaleTimeString()}
              </p>

            <div className="h-1 w-12 mt-2 bg-blue-50 rounded-full"></div>

          </div>      
          </li>
      </div>
      </ul>      
      </div>
  ); 
};

export default WeatherComponent;
