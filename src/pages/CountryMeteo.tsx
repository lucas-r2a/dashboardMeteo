import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import CountryComponent from "../components/CountryComponent";
import { getWeatherBackground } from "../data/getWeatherBackground";
import type { City } from "../data/type";

function CountryMeteo() {
  const location = useLocation();
  const city = location.state as City;

  const [weatherCode, setWeatherCode] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&daily=weather_code`
        );

        const data = await res.json();

        const code = data?.daily?.weather_code?.[0];

        setWeatherCode(code ?? null);
      } catch (err) {
        setError("Erreur lors du chargement météo " + err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  if (!city) {
    return <p>Aucune ville sélectionnée</p>;
  }

  if (loading) {
    return <p>Chargement météo...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

 
  const bgClass =
    weatherCode !== null
      ? getWeatherBackground(weatherCode)
      : "default";

  return (
    <div className={`app ${bgClass}`}>

      {bgClass === "sunny" && <div className="sunny" />}
      {bgClass === "cloudy" && <div className="cloudy" />}
      {bgClass === "fog" && <div className="fog" />}
      {bgClass === "rain" && <div className="rain-layer" />}
      {bgClass === "snow" && <div className="snow" />}
      {bgClass === "storm" && <div className="lightning-background" />}
      
      <CountryComponent initialCity={city} classe="" />

    </div>
  );
}

export default CountryMeteo;