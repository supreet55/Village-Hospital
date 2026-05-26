import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">
      <header className="home-hero">
        <div className="hero-left">
          <p className="eyebrow">Comprehensive Care</p>
          <h1>Village Hospital — Multispecialty Hospital Care</h1>
          <p className="hero-copy">Quality care, advanced diagnostics, and compassionate staff — all in one place. Book appointments, access health records, and manage billing seamlessly.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <Link to="/auth/signup" className="btn btn-primary">Get Started</Link>
            <Link to="/auth/login" className="btn btn-secondary">Sign in</Link>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-card">
            <h3>24/7 Emergency</h3>
            <p>Experienced ER team ready for critical care.</p>
          </div>
          <div className="hero-card">
            <h3>Expert Doctors</h3>
            <p>Specialists across all major fields.</p>
          </div>
        </div>
      </header>

      <section className="home-features">
        <div className="feature">
          <h4>Book Appointments</h4>
          <p>Quickly schedule visits with specialists.</p>
        </div>
        <div className="feature">
          <h4>View Bills</h4>
          <p>Transparent billing and easy payments.</p>
        </div>
        <div className="feature">
          <h4>Health Records</h4>
          <p>Secure access to your medical history.</p>
        </div>
      </section>

      <footer className="home-footer">
        <p>© {new Date().getFullYear()} Village Hospital — Built with care.</p>
      </footer>
    </div>
  );
}
