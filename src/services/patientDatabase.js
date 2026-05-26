const PATIENTS_KEY = "shms_patients";

export function loadPatients() {
	try {
		return JSON.parse(localStorage.getItem(PATIENTS_KEY) || "[]");
	} catch {
		return [];
	}
}

function savePatients(patients) {
	localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
}

export function addPatient(patientData) {
	const patients = loadPatients();
	
	// Check if patient with same email already exists
	if (patients.find((p) => p.email === patientData.email)) {
		throw new Error("Patient with this email already exists");
	}

	const newPatient = {
		id: Date.now(),
		createdAt: new Date().toISOString(),
		status: "active",
		...patientData
	};

	patients.push(newPatient);
	savePatients(patients);
	return newPatient;
}

export function getPatientByEmail(email) {
	const patients = loadPatients();
	return patients.find((p) => p.email === email);
}

export function getPatientById(id) {
	const patients = loadPatients();
	return patients.find((p) => p.id === id);
}

export function updatePatient(id, updates) {
	const patients = loadPatients();
	const index = patients.findIndex((p) => p.id === id);

	if (index === -1) {
		throw new Error("Patient not found");
	}

	patients[index] = {
		...patients[index],
		...updates,
		updatedAt: new Date().toISOString()
	};

	savePatients(patients);
	return patients[index];
}

export function deletePatient(id) {
	const patients = loadPatients();
	const filtered = patients.filter((p) => p.id !== id);
	savePatients(filtered);
}

export function getAllPatients() {
	return loadPatients();
}

export function verifyPatientCredentials(email, password) {
	const patient = getPatientByEmail(email);
	if (patient && patient.password === password) {
		const { password: _, ...patientWithoutPassword } = patient;
		return patientWithoutPassword;
	}
	return null;
}

export default {
	addPatient,
	getPatientByEmail,
	getPatientById,
	updatePatient,
	deletePatient,
	getAllPatients,
	loadPatients,
	verifyPatientCredentials
};
