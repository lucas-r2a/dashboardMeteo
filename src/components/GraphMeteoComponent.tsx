import { Doughnut } from "react-chartjs-2";
import { useEffect, useState, useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  ArcElement,
  Legend
} from "chart.js";
import type { graphMeteo } from "../data/type";

import { code } from "../data/codeMeteoEmoji";
import { emojiColor } from "../data/emojiColor";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);


function GraphMeteoComponent() {
    const [data, setData] = useState<graphMeteo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        const fetchData = async () => {
        try {
            const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=41.930354&longitude=8.739536&hourly=temperature_2m,weather_code,temperature_50m,rain,snowfall,precipitation,wind_speed_10m,wind_speed_20m,wind_speed_50m,wind_speed_100m&models=meteofrance_seamless"); 
            const teams: graphMeteo = await res.json();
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

    // doit aller chercher la couleur rattache a l'emoji qui est lui meme raccroche au weather_code
    const chartData = useMemo(() => {
        if (!data?.hourly?.weather_code) return null;
        
        const codes = data.hourly.weather_code.slice(0, 24);
        const counts: Record<string, number> = {};
        codes.forEach((c) => {
            const emoji = code[c] || "❓";
            counts[emoji] = (counts[emoji] || 0) + 1;
        });
        const labels = Object.keys(counts);
    
        const backgroundColor = labels.map(
            (label) => emojiColor[label] || "#000000"
        );

        return {
            labels: Object.keys(counts),
            datasets: [{ data: Object.values(counts), backgroundColor: backgroundColor}],           
        };
    }, [data]);

    if (!chartData) return <p>Chargement...</p>;
    const options = {
    plugins: {
        legend: {
        labels: {
            font: {
            size: 18, 
            },
        },
        },
    },
    };
    return (<><div id="visible"><div style={{display: "flex", justifyContent: "space-around"}}>(Aujourd'hui)</div><div className="dataCard customerCard"><Doughnut key="graphMeteo" data={chartData} options={options} /></div></div></>);
}

export default GraphMeteoComponent;