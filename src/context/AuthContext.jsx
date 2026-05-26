import React, { createContext, useContext, useEffect, useState } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext(null);

export function useAuth() {
	return useContext(AuthContext);
}

export function AuthProvider({ children }) {
	const [user, setUser] = useState(() => authService.getStoredUser());

	useEffect(() => {
		// keep user in sync with storage (simple sync for this mock)
		const onStorage = () => setUser(authService.getStoredUser());
		window.addEventListener("storage", onStorage);
		return () => window.removeEventListener("storage", onStorage);
	}, []);

	const login = async (email, password) => {
		const res = await authService.login(email, password);
		setUser(res.user);
		return res;
	};

	const signup = async (name, email, password, role = "user") => {
		const res = await authService.signup({ name, email, password, role });
		setUser(res.user);
		return res;
	};

	const logout = () => {
		authService.logout();
		setUser(null);
	};

	const value = {
		user,
		login,
		signup,
		logout,
		isAuthenticated: !!user,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
