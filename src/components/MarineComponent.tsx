import { useEffect, useState } from "react";
import type { Marine, Props } from "../data/type";


function MarineComponent({ classe }: Props) {
  const [data, setData] = useState<Marine | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDay] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://marine-api.open-meteo.com/v1/marine?latitude=41.9189&longitude=8.7381&daily=wave_height_max,swell_wave_height_max,wind_wave_height_max&hourly=wave_height,wave_direction,wave_period,wind_wave_height,wind_wave_direction,wind_wave_period,swell_wave_height,swell_wave_direction,swell_wave_period,swell_wave_peak_period,sea_level_height_msl,ocean_current_velocity",
        );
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
  const days = data?.daily.time.slice(0, 6);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;
  return (
    <>
      <div className="space-y-4">
        <ul className="list bg-base-100 rounded-box shadow-md">
          <div className={classe}>
            <li className="p-4 pb-2 text-xl opacity-60 tracking-wide ml-5">
              Prévision Meteo Marine
            </li>

            {openDay === null &&
              days?.map((day, i) => (
                <li key={day} className="list-row p-5 rounded-2xl bg-linear-to-br from-gray-350 text-white shadow-xl border border-white/10 hover:scale-[1.01] transition">

                  <figure className="text-3xl drop-shadow-md">
                    🌊
                  </figure>

                 
                  <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white shadow-md">
                    <span className="text-blue-300">🌊 Hauteur de la Houle Max :</span>
                    <span className="font-bold">
                      {Math.round(data?.daily.swell_wave_height_max[i] ?? 0)} m
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white shadow-md">
                    <span className="text-cyan-300">🌊 Hauteur de Vague Max :</span>
                    <span className="font-bold">
                      {Math.round(data?.daily.wave_height_max[i] ?? 0)} m
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white shadow-md">
                    <span className="text-cyan-300">🌊 Hauteur de Vague de Vent Max :</span>
                    <span className="font-bold">
                      {(data?.daily.wind_wave_height_max[i] ?? 0)} m
                    </span>
                  </div>
                  </div>

                  <div className="flex flex-col items-center">
                  <p id="taille" className="text-4xl md:text-5xl font-bold text-blue-50 tracking-tight">
                    {day}
                  </p>

                  <div className="h-1 w-12 mt-2 bg-blue-50 rounded-full"></div>

                  </div>
                </li>
              ))}
          </div>
        </ul>
      </div>
    </>
  );
}
export default MarineComponent;
