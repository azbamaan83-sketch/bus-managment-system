import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Booking() {
  const { id } = useParams();
  const [seatNumber, setSeatNumber] = useState("");

  const bookSeat = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/bookings",
        {
          busId: id,
          seatNumber,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Booking Successful 🎉");
    } catch (error) {
      alert(error.response?.data?.message || "Booking Failed");
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-card">
        <h1>Reserve Your Seat</h1>

        <input
          type="number"
          placeholder="Enter Seat Number"
          value={seatNumber}
          onChange={(e) => setSeatNumber(e.target.value)}
        />

        <button className="book-btn" onClick={bookSeat}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default Booking;