import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import { Searchfield } from './components/Searchfield';
import Header from './components/Header'; 
import About from './views/About';
import MyPlants from './views/MyPlants';
import Footer from './components/Footer';
import snakePlantImage from './5374.jpg';


// Plant data
const plant = [
  { id: 1, commonname: "Snake Plant", scientificname: "Sansevieria trifasciata", light: "Low to bright indirect light", watering: "two to three times a week", soil: "well-draining potting mix", level: "beginner", image: snakePlantImage},
  { id: 2, commonname: "Spider Plant", scientificname: "Chlorophytum comosum", light: "Bright indirect light", watering: "once a week", soil: "well-draining potting mix", level: "Intermediate"},
  { id: 3, commonname: "Peace Lily", scientificname: "Spathiphyllum", light: "Low to bright indirect light", watering: "once a week", soil: "well-draining potting mix", level: "beginner"},
  { id: 4, commonname: "Pothos", scientificname: "Epipremnum aureum", light: "Low to bright indirect light", watering: "once a week", soil: "well-draining potting mix", level: "beginner"},
  { id: 5, commonname: "Fiddle Leaf Fig", scientificname: "Ficus lyrata", light: "Bright indirect light", watering: "when the top inch of soil is dry", soil: "well-draining potting mix", level: "advanced"}
];

// Home page component
function Home() {
  const [filterText, setFilterText] = useState(() => {
    const saved = localStorage.getItem("filterTextinStorage");
    return saved ? saved : "";
  });

  useEffect(() => {
    localStorage.setItem("filterTextinStorage", filterText)
  }, [filterText]);

  const sortedPlants = [...plant].sort((a, b) => a.commonname.localeCompare(b.commonname));

  const filteredPlants = sortedPlants.filter((p) =>
    p.commonname.toLowerCase().includes(filterText.toLowerCase()) ||
    p.scientificname.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div>
      <Searchfield handleinput={(e) => setFilterText(e.target.value)} filter={filterText} />
      <div className="welcome-intro">
        <h2>Welcome to FlowerPlants!</h2>
        <p>Discover our collection of beautiful and easy-to-care plants. Find the perfect plant for your care and home!</p>
      </div>
      <ul>
        {filteredPlants.map((p) => (
          <li key={p.id}>
            <h3>{p.commonname}</h3>
            {p.image && <img src={p.image} alt={p.commonname} className="plant-image" />}
            <p>{p.scientificname}</p>
            <p>Light: {p.light}</p>
            <p>Watering: {p.watering}</p>
            <p>Soil: {p.soil}</p>
            <p>Level: {p.level}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/myplants" element={<MyPlants />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;