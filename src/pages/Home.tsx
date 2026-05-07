import { useState, useEffect } from "react";
import GraphMarineComponent from "../components/GraphMarineComponent";
import GraphMeteoComponent from "../components/GraphMeteoComponent";
import GraphTempComponent from "../components/GraphTempComponent";
import MarineComponent from "../components/MarineComponent";
import PrevisionComponent from "../components/PrevisionComponent";
import WeatherComponent from "../components/WeatherComponent";
import CountryComponent from "../components/CountryComponent";
import { getWeatherBackground } from "../data/getWeatherBackground";
import type { WeatherData } from "../data/type";


function Home() {
  const [data, setData] = useState<WeatherData | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      const res = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=43.3&longitude=5.4&daily=weather_code&current=weather_code"
      );

      const result = await res.json();
      setData(result);
    };

    fetchWeather();
  }, []);

 const bgClass = data?.daily?.weather_code[0] !== undefined
  ? getWeatherBackground(data?.daily?.weather_code[0])
  : "default";  

  return (
    <>
     <div className={`app ${bgClass} `}>
        
      {bgClass === "sunny" && <div className="sunny" />}
      {bgClass === "cloudy" && <div className="cloudy" />}
      {bgClass === "fog" && <div className="fog" />}
      {bgClass === "rain" && <div className="rain-layer" />}
      {bgClass === "snow" && <div className="snow" />}
      {bgClass === "storm" && <div className="lightning-background" />}
    
      <div className="content flex flex-col gap-6">
        <div style={{ display: "flex", gap: "50px", alignItems: "stretch", justifyContent: "space-around" }}>
          <CountryComponent />

          <div>
            <GraphTempComponent />
          </div>

          <div>
            <GraphMeteoComponent />
          </div>
        </div>

        <WeatherComponent />
        <PrevisionComponent />
        <MarineComponent />
        <GraphMarineComponent />
      </div>
    </div>
    </>
  )
}

export default Home;