import { useState, useEffect } from "react";
import { Country } from "../data/Country";
import { useNavigate, useLocation } from "react-router-dom";



function SearchComponent({ onSelectCity }: {onSelectCity: string}) {
  
  const [search, setSearch] = useState("");
  const [data, setData] = useState(null);
  const [focus, setFocus] = useState(false)
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation()
  useEffect(() => {
          const fetchData = async () => {
          try {
              const res = await fetch("https://api.opencagedata.com/geocode/v1/json?q=-22.6792%2C+14.5272&key=a86d735ed74f4708bffb505cd34152ca&pretty=1"); 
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
    //Liste des pays 
    const filtered = search
    ? Country.filter((pays) =>
        pays.name.toLowerCase().includes(search.toLowerCase())
      )
    : Country;

  return (
    <div style={{ width: "300px", margin: "15px", paddingTop: "15px", marginRight:"50px", position: "relative" }}>
    <div style={{display: "flex", flexDirection:"row"}}>
    <input
      type="search"
      placeholder="Rechercher une ville française..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      onFocus={() => setFocus(true)}
      onBlur={() => setTimeout(() => setFocus(false), 150)}
      className="
        w-full md:w-105
        px-5 py-3

        rounded-xl

        text-blue-700 placeholder-blue-700/50

        bg-white/10 backdrop-blur-md
        border border-white/20

        shadow-lg shadow-cyan-500/10

        outline-none

        focus:w-full
        focus:border-blue-700
        focus:ring-2 focus:ring-blue-700/40
        focus:bg-white/15
        focus:shadow-blue-400/30

        hover:bg-white/15
      "
      />
     
      {location.pathname === "/weather" &&<div
      onClick={() => navigate("/")}
      className="
        cursor-pointer
        text-5xl
        transition-transform
        duration-300
        ease-out
        hover:scale-125
        active:scale-95
        animate-pulse
        hover:animate-none
        select-none
      "
      >
      🌐
      </div>}
      </div>
      
      {(search || focus) && (
        <ul
          style={{listStyle: "none", padding: 0, marginTop: "10px",  border: "1px solid #ddd", borderRadius: "8px", maxHeight: "200px",overflowY: "auto", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", color:"#3A6EA5", position: "absolute", zIndex: 1000 }}
        >
          {filtered.length > 0 ? (
            filtered.map((pays, index) => (
              <li
                key={index}
                style={{padding: "10px", cursor: "pointer",borderBottom: "1px solid #eee",backgroundColor:"white"}}
               
                onClick={() => {
                setSearch(pays.name);
                navigate("/weather", { state: pays });
              }}
              >
                <strong>{pays.name}</strong>
                <br />
                <small>
                  {pays.latitude}, {pays.longitude}
                </small>
              </li>
            ))
          ) : (
            <li style={{ padding: "10px", color: "gray" }}>
              Aucun résultat
            </li>
          )}
        </ul>
      )}
    </div>
  );
    
}

export default SearchComponent;