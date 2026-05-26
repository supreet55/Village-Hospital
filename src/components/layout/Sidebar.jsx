import { NavLink } from "react-router-dom";
import { FiHome, FiUsers, FiUserCheck, FiCalendar, FiCreditCard, FiPackage, FiBarChart2, FiSettings } from "react-icons/fi";

const links = [
  { label: "Dashboard", path: "/app/dashboard", icon: FiHome },
  { label: "Patients", path: "/app/patients", icon: FiUsers },
  { label: "Doctors", path: "/app/doctors", icon: FiUserCheck },
  { label: "Appointments", path: "/app/appointments", icon: FiCalendar },
  { label: "Billing", path: "/app/billing", icon: FiCreditCard },
  { label: "Pharmacy", path: "/app/pharmacy", icon: FiPackage },
  { label: "Analytics", path: "/app/analytics", icon: FiBarChart2 },
  { label: "Settings", path: "/app/settings", icon: FiSettings },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">VH</span>
        <div>
          <p>Village Hospital</p>
          <small>Management System</small>
        </div>
      </div>
      <nav>
        {links.map(({ label, path, icon: Icon }) => (
          <NavLink key={path} to={path} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <Icon className="nav-icon" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
