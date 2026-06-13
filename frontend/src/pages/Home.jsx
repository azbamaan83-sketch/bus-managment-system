import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Travel Smarter With BusMaster</h1>

          <p>
            Book your bus tickets online, manage bookings,
            and enjoy a comfortable journey across Pakistan.
          </p>

          <div className="hero-buttons">
            <Link to="/buses">
              <button className="primary-btn">
                Find Buses
              </button>
            </Link>

            <Link to="/signup">
              <button className="secondary-btn">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Us?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>🚌 Easy Booking</h3>
            <p>
              Reserve your seat in seconds.
            </p>
          </div>

          <div className="feature-card">
            <h3>💳 Secure Payments</h3>
            <p>
              Safe and secure transactions.
            </p>
          </div>

          <div className="feature-card">
            <h3>⚡ Fast Service</h3>
            <p>
              Instant confirmation and support.
            </p>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h2>500+</h2>
          <p>Buses</p>
        </div>

        <div className="stat-card">
          <h2>10K+</h2>
          <p>Customers</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Routes</p>
        </div>
      </section>
    </>
  );
}

export default Home;