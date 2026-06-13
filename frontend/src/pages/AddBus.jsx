import { useState } from "react";
import api from "../services/api";

function AddBus() {
  const [form, setForm] = useState({
    busName: "",
    source: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    seats: "",
    fare: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBus = async (e) => {
    e.preventDefault();

    try {
      await api.post("/buses", form);
      alert("Bus Added Successfully ✅");
      setForm({
        busName: "",
        source: "",
        destination: "",
        departureTime: "",
        arrivalTime: "",
        seats: "",
        fare: "",
      });
    } catch (error) {
      console.log(error);
      alert("Failed to add bus");
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Bus</h2>

      <form onSubmit={addBus}>
        <input name="busName" placeholder="Bus Name" onChange={handleChange} />
        <input name="source" placeholder="Source" onChange={handleChange} />
        <input name="destination" placeholder="Destination" onChange={handleChange} />
        <input name="departureTime" placeholder="Departure Time" onChange={handleChange} />
        <input name="arrivalTime" placeholder="Arrival Time" onChange={handleChange} />
        <input name="seats" placeholder="Seats" type="number" onChange={handleChange} />
        <input name="fare" placeholder="Fare" type="number" onChange={handleChange} />

        <button type="submit">Add Bus</button>
      </form>
    </div>
  );
}

export default AddBus;