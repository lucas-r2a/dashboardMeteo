import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import type { graphTemp } from "../data/type";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

function GraphTempComponent() {
  const [data, setData] = useState<graphTemp | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=41.930354&longitude=8.739536&hourly=temperature_2m,weather_code,temperature_50m,rain,snowfall,precipitation,wind_speed_10m,wind_speed_20m,wind_speed_50m,wind_speed_100m&models=meteofrance_seamless",
        );
        const teams: graphTemp = await res.json();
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

  //console.log(data?.hourly);
  const days = data?.hourly.temperature_2m.slice(0, 24);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;
  const heure = {
    labels: [
      "00h",
      "01h",
      "02h",
      "03h",
      "04h",
      "05h",
      "06h",
      "07h",
      "08h",
      "09h",
      "10h",
      "11h",
      "12h",
      "13h",
      "14h",
      "15h",
      "16h",
      "17h",
      "18h",
      "19h",
      "20h",
      "21h",
      "22h",
      "23h",
    ],
    datasets: [
      {
        label: "Temperature (Aujourd'hui)",
        data: days,
        borderColor: "blue",
      },
    ],
  };
  const optionsJour = {
    scales: {
      x: {
        ticks: {
          color: "white",
        },
      },
      y: {
        ticks: {
          color: "white",
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: "white",
          font: {
            size: 16,
          },
        },
      },
    },
  };

  return (
    <>
      <div
        id="visible"
        className="group relative overflow-hidden rounded-2xl p-4 
            bg-white/5 backdrop-blur-xl border border-white/10 
            shadow-[0_0_40px_rgba(0,150,255,0.15)]
            hover:shadow-[0_0_60px_rgba(0,200,255,0.25)]
            transition-all duration-300"
      >
        <Line
          key="graphTemp"
          data={heure}
          options={optionsJour}
          style={{
            boxSizing: "border-box",
            display: "block",
            height: "300px",
            width: "600px",
          }}
        />
      </div>
    </>
  );
}
export default GraphTempComponent;
