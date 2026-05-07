import { Line } from "react-chartjs-2";
import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  ArcElement,
  Legend,
  
} from "chart.js";
import type { graph, Props } from "../data/type";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);



function GraphMarineComponent({ classe }: Props) {
    const [data, setData] = useState<graph | null>(null)
    const [error, setError] = useState<string |null>(null)
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchData = async () => {
        try {
            const res = await fetch("https://marine-api.open-meteo.com/v1/marine?latitude=41.9189&longitude=8.7381&daily=wave_height_max,swell_wave_height_max,wind_wave_height_max&hourly=wave_height,wave_direction,wave_period,wind_wave_height,wind_wave_direction,wind_wave_period,swell_wave_height,swell_wave_direction,swell_wave_period,swell_wave_peak_period,sea_level_height_msl,ocean_current_velocity"); 
            const teams = await res.json();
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
    // console.log(data);
    const hauteurVague = data?.hourly.wave_height.slice(0.24)

    if (loading) return <p>Chargement...</p>;
    if (error) return <p>{error}</p>;
    const hauteurVagueHeure = {
        labels: ["00h", "01h", "02h","03h", "04h", "05h","06h", "07h", "08h","09h", "10h", "11h","12h", "13h", "14h","15h", "16h", "17h", "18h", "19h", "20h","21h", "22h", "23h"],
        datasets: [
        {
            label: "Taille Vague Heure (Aujourd'hui en m)",
            data: hauteurVague,
            borderColor: "red"
        }
        ]
    };
    const hauteurVagueJour = {
        labels: data?.daily.time,
        datasets: [
        {
            label: "Taille Vague Max Jour (Aujourd'hui en m)",
            data: data?.daily.wave_height_max,
            borderColor: "purple",
            color: "white"
        }
        ],
    };
    const optionsJour = {
    scales: {
        x: {
        ticks: {
            color: 'white'
        }
        },
        y: {
        ticks: {
            color: 'white'
        }
        }
    },
    plugins: {
        legend: {
            labels: {
                color: "white",
                font: {
                    size: 16
                } 
            }
        }
    }
    };
    
    return(
        <>
        <div  style={{display: "flex", flexDirection:"row", justifyContent: "space-around", paddingBottom: "25px"}} className={classe}>
        <div id="visible" className="group relative overflow-hidden rounded-2xl p-4 
        bg-white/5 backdrop-blur-xl border border-white/10 
        shadow-[0_0_40px_rgba(0,150,255,0.15)]
        hover:shadow-[0_0_60px_rgba(0,200,255,0.25)]
        transition-all duration-300">
        <Line key="graphMarineHeure" options={optionsJour} data={hauteurVagueHeure} style={{boxSizing: 'border-box',
        display: 'block',
        height: '400px',
        width: '700px',}}/>
        </div>
        <div id="visible" className="group relative overflow-hidden rounded-2xl p-4 
        bg-white/5 backdrop-blur-xl border border-white/10 
        shadow-[0_0_40px_rgba(0,150,255,0.15)]
        hover:shadow-[0_0_60px_rgba(0,200,255,0.25)]
        transition-all duration-300">
            <Line key="graphMarineJour" options={optionsJour} data={hauteurVagueJour} style={{boxSizing: 'border-box',
        display: 'block',
        height: '400px',
        width: '700px', }}/>
        </div>
        
        </div>
        </>
    )
}

export default GraphMarineComponent