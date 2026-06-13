import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");

  return (
    <nav className="navbar">
      <div className="logo">🚌 BusMaster</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/buses">Buses</Link>
        <Link to="/add-bus">Add Bus</Link>

        {/* ALWAYS SHOW */}
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>

        {token && (
          <Link to="/my-bookings">My Bookings</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;