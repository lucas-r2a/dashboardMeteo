import { useEffect, useMemo, useState } from "react";
import SearchComponent from "./SearchComponent";
import { Line } from "react-chartjs-2";
import { code } from "../data/codeMeteoEmoji";
import "../style/widget.css"
import type { CountryProps, City, Prevision4jourmax } from "../data/type";

function CountryComponent( {initialCity}: CountryProps) {
  const [selectedCity, setSelectedCity] = useState<City | null>(initialCity || null);
  const [data, setData] = useState<Prevision4jourmax | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openDay, setOpenDay] = useState<number | null>(null);

  useEffect(() => {
    if (!selectedCity) return;

    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&daily=weather_code,sunrise,sunset,daylight_duration,sunshine_duration,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,rain_sum,shortwave_radiation_sum&hourly=temperature_2m,weather_code,temperature_50m,rain,snowfall,precipitation,wind_speed_10m,wind_speed_20m,wind_speed_50m,wind_speed_100m&models=meteofrance_seamless&timezone=Europe%2FLondon`
        );

        const result = await res.json();
        setData(result);
      } catch (err) {
        setError("Erreur lors du chargement météo");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCity]);
  
  console.log(data);
  
  const dailyAverages = useMemo(() => {
    if (!data) return [];

    return data.daily.time.map((date: string, index: number) => {
      const slice = data.hourly.temperature_2m.slice(
        index * 24,
        index * 24 + 24
      );

      const avg =
        slice.reduce((sum: number, v: number) => sum + v, 0) /
        slice.length;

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



   const Heure = data?.hourly.temperature_2m.slice(0, 24);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>{error}</p>;
    const heure = {
        labels: ["00h", "01h", "02h","03h", "04h", "05h","06h", "07h", "08h","09h", "10h", "11h","12h", "13h", "14h","15h", "16h", "17h", "18h", "19h", "20h","21h", "22h", "23h"],
        datasets: [
        {
            label: "Temperature (Aujourd'hui)",
            data: Heure,
            borderColor: "red"
        }
        ]
    };
    const optionsJour = {
    scales: {
        x: {
        ticks: {
            color: 'white'
        },
        grid: {
          color: "rgba(255,255,255,0.1)" 
        }
        },
        y: {
        ticks: {
            color: 'white'
        },
        grid:{
          color: "rgba(255,255,255,0.1)"
        }
        }
    },
    plugins:{
      legend:{
        labels:{
          color: "white",
          font: {
            size: 16
          }
        }
      }
    }
    };

    const sunrise = data?.daily.sunrise[0];
    const sunset = data?.daily.sunset[0];
    // Conversion en heure
    const sunriseTime = sunrise
    ? new Date(sunrise).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        })
    : "";
    // Conversion en heure
    const sunsetTime = sunset
    ? new Date(sunset).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        })
    : "";
    return (
      <>
        <SearchComponent onSelectCity={setSelectedCity} />
         
        {selectedCity && (
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
              {selectedCity.name}
            </h2>
            <p className="text-white/60 text-sm mt-1">
              Prévisions météo en temps réel
            </p>
          </div>
        )}

        {data && (
          <>
            <ul
              className="
                rounded-3xl
                bg-white/5 backdrop-blur-xl
                border border-white/10
                shadow-[0_0_60px_rgba(0,180,255,0.12)]
                overflow-hidden
              "
            >
              
              <li className="p-5 text-lg font-semibold text-white/80 tracking-wide border-b border-white/10">
                Prévision sur 4 jours
              </li>

              
              {openDay === null &&
                days.map((day, i) => (
                  <li
                    key={day}
                    className="
                      flex items-center justify-between
                      px-5 py-4
                      hover:bg-white/10
                      transition-all duration-300
                      border-b border-white/5
                      cursor-pointer
                    "
                  >
                    
                    <figure className="text-3xl drop-shadow">
                      {code[data?.daily.weather_code[i]] ?? ""}
                    </figure>

                     
                    <div className="flex flex-col flex-1 ml-4">
                      <p className="text-white font-medium text-2xl">{day}</p>

                      <p className="text-white/60 text-xl">
                        🌡️ Temperature : {Math.round(dailyAverages[i]?.average ?? 0)}°C
                        {" · "}
                        💨 Vitesse du vent : {Math.round(data?.daily.wind_speed_10m_max[i] ?? 0)} km/h
                        {" · "}
                        🧭 Direction du vent : {Math.round(data?.daily.wind_direction_10m_dominant[i] ?? 0)}°
                      </p>
                    </div>

                    
                    <button
                      className="
                        px-3 py-1 rounded-lg text-sm
                        bg-blue-500/20 hover:bg-blue-500/30
                        text-white border border-blue-300/20
                        transition
                      "
                      onClick={() => setOpenDay(i)}
                    >
                      Détails →
                    </button>
                  </li>
                ))}

              
              {openDay !== null && (
                <li className="p-6 text-white">
                  <div className="flex justify-between items-center mb-6">
                    <p className="text-xl font-bold">📅 {days[openDay]}</p>

                    <button
                      className="text-white/70 hover:text-white underline"
                      onClick={() => setOpenDay(null)}
                    >
                      ← Retour
                    </button>
                  </div>

                  <div className="flex gap-4 overflow-x-auto pb-2">
                    {getHourlyForDay(days[openDay])?.map((h, idx) => (
                      <div
                        key={idx}
                        className="
                          min-w-17.5
                          flex flex-col items-center
                          bg-white/5 hover:bg-white/10
                          border border-white/10
                          rounded-xl p-3
                          backdrop-blur-md
                          transition
                        "
                      >
                        <span className="text-2xl">
                          {code[h.code] ?? ""}
                        </span>

                        <span className="text-white/60 text-sm mt-1">
                          {new Date(h.time)
                            .getHours()
                            .toString()
                            .padStart(2, "0")}
                          h
                        </span>

                        <span className="text-white font-semibold">
                          {Math.round(h.temp)}°
                        </span>
                      </div>
                    ))}
                  </div>
                </li>
              )}
            </ul>

           
            <div
              className="
                mt-6 p-5 rounded-3xl
                bg-white/5 backdrop-blur-xl
                border border-white/10
                shadow-[0_0_60px_rgba(0,180,255,0.12)]
                flex gap-6
              "
            >
              <div id="visible" className="w-[60%] min-w-85">
              <Line
                key="graphTempCountry"
                data={heure}
                options={optionsJour}
                className="w-full h-70"
              />
              </div>

              <div id="colonne" className="grid grid-cols-2 gap-4 w-full">

                
                <div className="widget">
                  <span>🌅 Lever du soleil</span>
                  <strong>{sunriseTime}</strong>
                </div>

                <div className="widget">
                  <span>🌇 Coucher du soleil</span>
                  <strong>{sunsetTime}</strong>
                </div>

                <div className="widget">
                  <span>☀️ Durée du jour</span>
                  <strong>{data.daily.daylight_duration[0]} s</strong>
                </div>

                <div className="widget">
                  <span>💨 Vent max</span>
                  <strong>{data.daily.wind_speed_10m_max[0]} km/h</strong>
                </div>

              </div>
            </div>
          </>
        )}     
    </>
    );
}

export default CountryComponent;