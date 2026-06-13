import { useEffect, useState } from "react";
import api from "../services/api";
import BusCard from "../components/BusCard";

function Buses() {
  const [buses, setBuses] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBuses();
  }, []);

  const fetchBuses = async () => {
    try {
      const res = await api.get("/buses");
      setBuses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredBuses = buses.filter(
    (bus) =>
      bus.source?.toLowerCase().includes(search.toLowerCase()) ||
      bus.destination?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="buses-page">
      <div className="buses-header">
        <h1>🚌 Available Buses</h1>

        <input
          type="text"
          placeholder="Search by city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bus-grid">
        {filteredBuses.map((bus) => (
          <BusCard key={bus._id} bus={bus} />
        ))}
      </div>
    </div>
  );
}

export default Buses;