import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

export default function NotFound() {
  return (
    <div className="error-shell">
      <div className="error-card">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>We could not find that page. Return to the dashboard and continue managing hospital operations.</p>
        <Link to="/dashboard" className="btn btn-primary">
          Go home
        </Link>
      </div>
    </div>
  );
}
