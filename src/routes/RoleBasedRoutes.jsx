import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RoleBasedRoute({ allowedRoles = [], children }) {
	const { user, isAuthenticated } = useAuth();
	if (!isAuthenticated) return <Navigate to="/auth/login" replace />;
	if (allowedRoles.length === 0) return <>{children}</>;
	const role = user?.role || "user";
	if (allowedRoles.includes(role)) return <>{children}</>;
	return <Navigate to="/" replace />;
}
