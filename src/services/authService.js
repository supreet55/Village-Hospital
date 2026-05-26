import * as patientDatabase from "./patientDatabase";

const USERS_KEY = "shms_users";
const AUTH_KEY = "shms_auth";

function loadUsers() {
	try {
		return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
	} catch {
		return [];
	}
}

function saveUsers(users) {
	localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function removeUserByEmail(email) {
	const users = loadUsers().filter((u) => u.email !== email);
	saveUsers(users);
}

export async function signup({ name, email, password, role = "user" }) {
	const users = loadUsers();
	if (users.find((u) => u.email === email)) {
		throw new Error("User already exists");
	}
	
	const user = { id: Date.now(), name, email, role };
	users.push({ ...user, password });
	saveUsers(users);
	
	// Save patient credentials to patient database if role is patient
	if (role === "patient") {
		try {
			patientDatabase.addPatient({
				name,
				email,
				password,
				phone: "",
				dateOfBirth: "",
				gender: "",
				address: "",
				medicalHistory: []
			});
		} catch (err) {
			console.error("Error saving patient credentials:", err);
		}
	}
	
	const token = `mock-token-${user.id}`;
	const auth = { token, user };
	localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
	return { user, token };
}

export async function login(email, password) {
	const users = loadUsers();
	const found = users.find((u) => u.email === email && u.password === password);
	if (!found) throw new Error("Invalid credentials");
	const { password: _p, ...user } = found;
	const token = `mock-token-${user.id}`;
	const auth = { token, user };
	localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
	return { user, token };
}

export function logout() {
	localStorage.removeItem(AUTH_KEY);
}

export function getStoredUser() {
	try {
		const auth = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
		return auth ? auth.user : null;
	} catch {
		return null;
	}
}

export function getToken() {
	try {
		const auth = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
		return auth ? auth.token : null;
	} catch {
		return null;
	}
}

// Seed a default admin user for convenience
(function seed() {
	const users = loadUsers();
	if (!users.find((u) => u.email === "admin@hospital.com")) {
		users.push({ id: 1, name: "Admin", email: "admin@hospital.com", password: "admin123", role: "admin" });
	}
	if (!users.find((u) => u.email === "doctor@hospital.com")) {
		users.push({ id: 2, name: "Dr. Smith", email: "doctor@hospital.com", password: "doctor123", role: "doctor" });
	}
	// Seed a patient for testing
	if (!users.find((u) => u.email === "patient@hospital.com")) {
		users.push({ id: 3, name: "John Doe", email: "patient@hospital.com", password: "patient123", role: "patient" });
		// Also add to patient database
		try {
			patientDatabase.addPatient({
				name: "John Doe",
				email: "patient@hospital.com",
				password: "patient123",
				phone: "+91 9876543210",
				dateOfBirth: "1990-05-15",
				gender: "Male",
				address: "123 Main Street, Village City",
				medicalHistory: []
			});
		} catch (err) {
			console.error("Error seeding patient:", err);
		}
	}
	saveUsers(users);
})();

export default {
	signup,
	login,
	logout,
	getStoredUser,
	getToken,
	removeUserByEmail,
};

