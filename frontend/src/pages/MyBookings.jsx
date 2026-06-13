import { useEffect, useState } from "react";
import api from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/bookings/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bookings-page">
      <h1 className="page-title">
        My Bookings
      </h1>

      <div className="booking-grid">
        {bookings.length === 0 ? (
          <h3>No Bookings Found</h3>
        ) : (
          bookings.map((booking) => (
            <div
              key={booking._id}
              className="booking-card-item"
            >
              <h2>
                🚌 {booking.busId?.busName}
              </h2>

              <p>
                Seat Number:
                <strong>
                  {" "}
                  {booking.seatNumber}
                </strong>
              </p>

              <span className="status">
                Confirmed
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyBookings;