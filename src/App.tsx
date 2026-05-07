import "./style/App.css";
import CountryMeteo from "./pages/CountryMeteo";
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home";
import "./style/fond.css";
import "./style/widget.css"


function App(){
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/weather" element={<CountryMeteo />} />
      </Routes>
    </>
  );
}

export default App;
