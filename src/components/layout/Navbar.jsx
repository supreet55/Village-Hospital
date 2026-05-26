import { FiSearch, FiBell } from "react-icons/fi";
import Input from "../common/Input";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-search">
        <Input placeholder="Search patients, doctors, records..." type="search" />
        <FiSearch className="navbar-search-icon" />
      </div>
      <div className="navbar-actions">
        <button type="button" className="icon-button" aria-label="Notifications">
          <FiBell />
        </button>
        <div className="user-badge">
          <span>AH</span>
          <div>
            <strong>Admin</strong>
            <small>Hospital Manager</small>
          </div>
        </div>
      </div>
    </header>
  );
}
