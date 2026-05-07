import { useEffect, useMemo, useState } from "react";
import { code } from "../data/codeMeteoEmoji";
import type { Prevision4jourmax, Props } from "../data/type";
// daily : Données par JOUR
// hourly : Données par HEURE

function PrevisionComponent({ classe }: Props) {
  const [data, setData] = useState<Prevision4jourmax | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDay, setOpenDay] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=41.930354&longitude=8.739536&daily=weather_code,sunrise,sunset,daylight_duration,sunshine_duration,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,rain_sum,shortwave_radiation_sum&hourly=temperature_2m,weather_code,temperature_50m,rain,snowfall,precipitation,wind_speed_10m,wind_speed_20m,wind_speed_50m,wind_speed_100m&models=meteofrance_seamless",
        );
        const teams: Prevision4jourmax = await res.json();
        setData(teams);
      } catch (err) {
        setError("Erreur lors du chargement météo");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const dailyAverages = useMemo(() => {
    if (!data) return [];

    return data.daily.time.map((date: string, index: number) => {
      const slice = data.hourly.temperature_2m.slice(
        index * 24,
        index * 24 + 24,
      );

      const avg =
        slice.reduce((sum: number, v: number) => sum + v, 0) / slice.length;

      return { date, average: avg };
    });
  }, [data]);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;

  const days = data?.daily.time.slice(0, 4);
  // le Details de la meteo
  const getHourlyForDay = (day: string) => {
    return data?.hourly.time
      .map((time: string, i: number) => ({
        time,
        temp: data.hourly.temperature_2m[i],
        code: data.hourly.weather_code[i],
      }))
      .filter((item) => item.time.startsWith(day));
  };

  const sunrise = data?.daily.sunrise[0];
  const sunset = data?.daily.sunset[0];

  const sunriseTime = sunrise
    ? new Date(sunrise).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  const sunsetTime = sunset
    ? new Date(sunset).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <>
      <div className="space-y-4">
        <ul className="list bg-base-100 rounded-box shadow-md">
          <div className={classe}>
            <li className="p-4 pb-2 text-xl opacity-60 tracking-wide ml-5">
              Prevision sur 4 jours
            </li>

            {openDay === null &&
              days.map((day, i) => (
                <li key={day} className="list-row">
                  <figure className="text-2xl flex items-center">
                    {code[data?.daily.weather_code[i]] ?? ""}
                  </figure>

                  <div className="card-actions flex items-center justify-between">
                    <div className="flex gap-3 flex-wrap">
                      {dailyAverages[i]?.average > 16 && (
                        <div className="bg-linear-to-br from-orange-400 to-red-500 text-white px-4 py-2 rounded-xl shadow-lg">
                          🌡️ Temperature :{" "}
                          {Math.round(dailyAverages[i]?.average ?? 0)}°C
                        </div>
                      )}
                      {dailyAverages[i]?.average <= 16 && (
                        <div className="bg-linear-to-br from-blue-400 to-blue-600 text-white px-4 py-2 rounded-xl shadow-lg">
                          🌡️ Temperature :{" "}
                          {Math.round(dailyAverages[i]?.average ?? 0)}°C
                        </div>
                      )}

                      <div className="bg-linear-to-br from-emerald-300 to-emerald-500 text-white px-4 py-2 rounded-xl shadow-lg">
                        🧭 Direction du Vent :{" "}
                        {Math.round(
                          data?.daily.wind_direction_10m_dominant[i] ?? 0,
                        )}
                        °
                      </div>
                      <div className="bg-linear-to-br from-gray-700 to-gray-900 text-white px-4 py-2 rounded-xl shadow-lg">
                        💨 Vitesse du vent :{" "}
                        {Math.round(data?.daily.wind_speed_10m_max[i] ?? 0)}{" "}
                        km/h
                      </div>
                    </div>

                    <div
                      className="cursor-pointer group relative inline-flex items-center gap-2 px-4 py-2 rounded-xl 
                bg-white/10 backdrop-blur-md border border-white/20 
                text-white/80 hover:text-white transition-all duration-300
                hover:bg-white/20 hover:scale-105 active:scale-95"
                      onClick={() => setOpenDay(i)}
                    >
                      <span className="relative z-10 font-medium tracking-wide">
                        Details
                      </span>

                      <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>

                      <span
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 
                transition duration-300 bg-linear-to-r from-white/10 to-white/5 blur-md"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <p
                      id="taille"
                      className="text-4xl md:text-5xl font-bold text-blue-50 tracking-tight"
                    >
                      {day}
                    </p>

                    <div className="h-1 w-12 mt-2 bg-blue-50 rounded-full"></div>
                  </div>
                </li>
              ))}
            {openDay !== null && (
              <li className="p-6 bg-linear-to-br from-slate-800 to-slate-900 rounded-2xl shadow-xl text-white">
                <div className="flex justify-between items-center mb-6">
                  <p className="text-3xl font-extrabold tracking-wide">
                    {days[openDay]}
                  </p>

                  <button
                    className="text-sm text-white/70 hover:text-white transition underline underline-offset-4 hover:scale-105"
                    onClick={() => setOpenDay(null)}
                  >
                    ← Retour
                  </button>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-2">
                  {getHourlyForDay(days[openDay])?.map((h, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center justify-between min-w-17.5 p-3 rounded-xl 
                            bg-white/10 backdrop-blur-md border border-white/10 
                            shadow-lg hover:scale-105 hover:bg-white/20 transition"
                    >
                      <span className="text-2xl mb-1">
                        {code[h.code] ?? ""}
                      </span>

                      <span className="text-sm text-white/70">
                        {new Date(h.time)
                          .getHours()
                          .toString()
                          .padStart(2, "0")}
                        h
                      </span>

                      <span className="text-lg font-bold mt-1">
                        {Math.round(h.temp)}°C
                      </span>
                    </div>
                  ))}
                </div>
              </li>
            )}
          </div>
        </ul>
        <div className="container-meteo">
          <div className="grid-meteo">
            <div className="widget glow-sun">
              <div className="icon">🌅</div>
              <span>Lever du soleil</span>
              <strong>{sunriseTime}</strong>
            </div>

            <div className="widget glow-sunset">
              <div className="icon">🌇</div>
              <span>Coucher du soleil</span>
              <strong>{sunsetTime}</strong>
            </div>

            <div className="widget glow-day">
              <div className="icon">☀️</div>
              <span>Durée du jour</span>
              <strong>
                {Math.round(data?.daily.daylight_duration[0] / 3600)}h
              </strong>
            </div>

            <div className="widget glow-wind">
              <div className="icon">💨</div>
              <span>Vent max</span>
              <strong>{data?.daily.wind_speed_10m_max[0]}</strong>
              <small>km/h</small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PrevisionComponent;
