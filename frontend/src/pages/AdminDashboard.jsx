import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [buses, setBuses] = useState([]);
  const [form, setForm] = useState({
    busName: "",
    source: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    seats: "",
    fare: "",
  });

  const fetchBuses = async () => {
    const res = await api.get("/buses");
    setBuses(res.data);
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBus = async (e) => {
    e.preventDefault();
    await api.post("/buses", form);
    alert("Bus Added ✅");
    fetchBuses();
  };

  const deleteBus = async (id) => {
    await api.delete(`/buses/${id}`);
    alert("Deleted ❌");
    fetchBuses();
  };

  return (
    <div className="admin-page">

      <h1>Admin Dashboard</h1>

      {/* ADD BUS FORM */}
      <form onSubmit={addBus} className="admin-form">
        <input name="busName" placeholder="Bus Name" onChange={handleChange} />
        <input name="source" placeholder="Source" onChange={handleChange} />
        <input name="destination" placeholder="Destination" onChange={handleChange} />
        <input name="departureTime" placeholder="Departure Time" onChange={handleChange} />
        <input name="arrivalTime" placeholder="Arrival Time" onChange={handleChange} />
        <input name="seats" placeholder="Seats" type="number" onChange={handleChange} />
        <input name="fare" placeholder="Fare" type="number" onChange={handleChange} />

        <button type="submit">Add Bus</button>
      </form>

      {/* BUS LIST */}
      <div className="admin-grid">
        {buses.map((bus) => (
          <div key={bus._id} className="admin-card">

            <h3>{bus.busName}</h3>
            <p>{bus.source} → {bus.destination}</p>
            <p>Seats: {bus.seats}</p>
            <p>Fare: {bus.fare}</p>

            <button
              onClick={() => deleteBus(bus._id)}
              className="delete-btn"
            >
              Delete
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}

export default AdminDashboard;