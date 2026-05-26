import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import Patients from "../pages/patients/Patients";
import Doctors from "../pages/doctors/Doctors";
import Appointments from "../pages/appointments/Appointments";
import Billing from "../pages/billing/Billing";
import Pharmacy from "../pages/pharmacy/Pharmacy";
import Analytics from "../pages/analytics/Analytics";
import Settings from "../pages/settings/Settings";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import Home from "../pages/Home";
import NotFound from "../pages/errors/NotFound";
import ProtectedRoute from "./ProtectedRoutes";
import RoleBasedRoute from "./RoleBasedRoutes";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth">
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route index element={<Navigate to="login" replace />} />
      </Route>
      <Route path="/app" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="patients" element={<Patients />} />
        <Route path="doctors" element={<RoleBasedRoute allowedRoles={["admin","doctor"]}><Doctors /></RoleBasedRoute>} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="billing" element={<RoleBasedRoute allowedRoles={["admin","billing"]}><Billing /></RoleBasedRoute>} />
        <Route path="pharmacy" element={<Pharmacy />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<RoleBasedRoute allowedRoles={["admin"]}><Settings /></RoleBasedRoute>} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
