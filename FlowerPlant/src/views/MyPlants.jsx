import { useState, useEffect } from "react";

export default function MyPlants() {
  // Alle planten in state, laden vanuit localStorage
  const [plants, setPlants] = useState(() => {
    const savedPlants = localStorage.getItem("myPlants");
    return savedPlants ? JSON.parse(savedPlants) : [];
  });

  // Form state
  const [commonName, setCommonName] = useState("");
  const [specificName, setSpecificName] = useState("");
  const [light, setLight] = useState("");
  const [watering, setWatering] = useState("");
  const [soil, setSoil] = useState("");
  const [level, setLevel] = useState("");

  // Edit state
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // LocalStorage updaten wanneer plants verandert
  useEffect(() => {
    localStorage.setItem("myPlants", JSON.stringify(plants));
  }, [plants]);

  // Form submit handler (add/update plant)
  const handleSubmit = (e) => {
    e.preventDefault();
    const newPlant = { commonName, specificName, light, watering, soil, level };

    if (isEditing) {
      const updatedPlants = [...plants];
      updatedPlants[editIndex] = newPlant;
      setPlants(updatedPlants);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setPlants([...plants, newPlant]);
    }

    // Form reset
    setCommonName("");
    setSpecificName("");
    setLight("");
    setWatering("");
    setSoil("");
    setLevel("");
  };

  // Edit knop
  const handleEdit = (index) => {
    const plant = plants[index];
    setCommonName(plant.commonName);
    setSpecificName(plant.specificName);
    setLight(plant.light);
    setWatering(plant.watering);
    setSoil(plant.soil);
    setLevel(plant.level);
    setIsEditing(true);
    setEditIndex(index);
  };

  // Delete knop
  const handleDelete = (index) => {
    const updatedPlants = plants.filter((_, i) => i !== index);
    setPlants(updatedPlants);
  };

  // Filtered plants voor search
  const filteredPlants = plants.filter(
    (plant) =>
      plant.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.specificName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: "flex", gap: "2rem", padding: "1rem" }}>
      {/* Formulier links */}
      <div style={{ flex: 1, border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
        <h2>{isEditing ? "Edit Plant" : "Add New Plant"}</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Common Name:</label>
            <input type="text" value={commonName} required onChange={(e) => setCommonName(e.target.value)} />
          </div>
          <div>
            <label>Specific Name:</label>
            <input type="text" value={specificName} required onChange={(e) => setSpecificName(e.target.value)} />
          </div>
          <div>
            <label>Light:</label>
            <input type="text" value={light} required onChange={(e) => setLight(e.target.value)} />
          </div>
          <div>
            <label>Watering:</label>
            <input type="text" value={watering} required onChange={(e) => setWatering(e.target.value)} />
          </div>
          <div>
            <label>Soil:</label>
            <input type="text" value={soil} required onChange={(e) => setSoil(e.target.value)} />
          </div>
          <div>
            <label>Level:</label>
            <input type="text" value={level} required onChange={(e) => setLevel(e.target.value)} />
          </div>
          <button type="submit">{isEditing ? "Update Plant" : "Add Plant"}</button>
        </form>
      </div>

      {/* Lijst rechts */}
      <div style={{ flex: 1, border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
        <h2>All Plants</h2>

        {/* Search input */}
        <input
          type="text"
          placeholder="Search by common or specific name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
        />

        {filteredPlants.length === 0 ? (
          <p>No plants found.</p>
        ) : (
          <ul>
            {filteredPlants.map((plant, index) => (
              <li key={index} style={{ marginBottom: "1rem" }}>
                <strong>{plant.commonName}</strong> ({plant.specificName}) — Light: {plant.light}, Watering: {plant.watering}, Soil: {plant.soil}, Level: {plant.level}
                <br />
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}