import { Link } from "react-router-dom";

function BusCard({ bus }) {
  return (
    <div className="bus-card">

      <img
  src={
    bus?.image
      ? bus.image
      : "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800"
  }
  alt={bus?.busName || "Bus"}
  className="bus-image"
/>

      <div className="bus-card-header">
        <h2>{bus.busName}</h2>
        <span className="bus-badge">Available</span>
      </div>

      <div className="route-section">
        <div>
          <h3>{bus.source}</h3>
          <p>Departure</p>
        </div>

        <div className="bus-icon">🚌</div>

        <div>
          <h3>{bus.destination}</h3>
          <p>Arrival</p>
        </div>
      </div>

      <div className="bus-info">
        <div>
          <span>Fare</span>
          <h4>Rs {bus.fare}</h4>
        </div>

        <div>
          <span>Seats</span>
          <h4>{bus.seats}</h4>
        </div>
      </div>

      <Link to={`/bus/${bus._id}`}>
        <button className="details-btn">
          View Details
        </button>
      </Link>

    </div>
  );
}

export default BusCard;