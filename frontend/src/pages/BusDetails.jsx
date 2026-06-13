import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function BusDetails() {
  const { id } = useParams();
  const [bus, setBus] = useState(null);

  useEffect(() => {
    fetchBus();
  }, []);

  const fetchBus = async () => {
    try {
      const res = await api.get(`/buses/${id}`);
      setBus(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!bus) {
    return (
      <div className="loading">
        <h2>Loading Bus Details...</h2>
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="details-card">
        <h1>{bus.busName}</h1>

        <div className="route-box">
          <div>
            <h3>{bus.source}</h3>
            <p>Departure</p>
          </div>

          <span>🚌</span>

          <div>
            <h3>{bus.destination}</h3>
            <p>Arrival</p>
          </div>
        </div>

        <div className="info-grid">
          <div className="info-item">
            <h4>Fare</h4>
            <p>Rs {bus.fare}</p>
          </div>

          <div className="info-item">
            <h4>Seats</h4>
            <p>{bus.seats}</p>
          </div>
        </div>

        <Link to={`/booking/${bus._id}`}>
          <button className="book-btn">
            Book Your Seat
          </button>
        </Link>
      </div>
    </div>
  );
}

export default BusDetails;