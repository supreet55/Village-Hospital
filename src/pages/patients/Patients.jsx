import { useMemo, useState, useEffect } from "react";
import seedPatients from "../../data/patients.json";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";
import authService from "../../services/authService";

const PATIENTS_KEY = "shms_patients";

const statusColors = {
  Admitted: "#2563eb",
  Discharged: "#059669",
  Critical: "#dc2626",
  "Under Observation": "#ca8a04",
  "Surgery Scheduled": "#7c3aed",
  Recovered: "#047857",
};

function statusCount(data, status) {
  return data.filter((item) => item.status === status).length;
}

export default function Patients() {
  const [query, setQuery] = useState("");
  const [patients, setPatients] = useState(() => {
    try {
      const raw = localStorage.getItem(PATIENTS_KEY);
      return raw ? JSON.parse(raw) : seedPatients;
    } catch {
      return seedPatients;
    }
  });
  const { user } = useAuth();

  useEffect(() => {
    localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
  }, [patients]);

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const lowerQuery = query.trim().toLowerCase();
      return (
        patient.name.toLowerCase().includes(lowerQuery) ||
        patient.disease.toLowerCase().includes(lowerQuery) ||
        patient.doctor.toLowerCase().includes(lowerQuery) ||
        patient.status.toLowerCase().includes(lowerQuery)
      );
    });
  }, [query, patients]);

  const [form, setForm] = useState({ name: "", email: "", password: "", age: "", gender: "", disease: "", doctor: "", status: "Admitted" });
  const [error, setError] = useState(null);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      // create auth user for patient
      await authService.signup({ name: form.name, email: form.email, password: form.password, role: "patient" });
      const newPatient = {
        id: Date.now(),
        name: form.name,
        email: form.email,
        age: form.age,
        gender: form.gender,
        disease: form.disease,
        doctor: form.doctor,
        status: form.status,
      };
      const next = [newPatient, ...patients];
      setPatients(next);
      setForm({ name: "", email: "", password: "", age: "", gender: "", disease: "", doctor: "", status: "Admitted" });
    } catch (err) {
      setError(err.message || "Failed to add patient");
    }
  };

  const handleDelete = (id, email) => {
    if (!window.confirm("Delete this patient?")) return;
    const next = patients.filter((p) => p.id !== id);
    setPatients(next);
    if (email) authService.removeUserByEmail(email);
  };

  return (
    <section className="patients-page">
      <div className="page-header">
        <div>
          <h1>Patients</h1>
        </div>
        <div className="patients-search">
          <Input
            placeholder="Search by name, disease, doctor or status"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="patients-metrics">
        <Card title="Total patients" value={patients.length} detail="Full hospital patient list" />
        <Card title="Admitted" value={statusCount(patients, "Admitted")} detail="Currently admitted" />
        <Card title="Discharged" value={statusCount(patients, "Discharged")} detail="Recently released" />
        <Card title="Critical" value={statusCount(patients, "Critical")} detail="Need urgent attention" />
      </div>

      {user?.role === "admin" ? (
        <div className="patient-add-card">
          <h3>Add patient (creates patient account)</h3>
          <form className="patient-form" onSubmit={handleAdd}>
            <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <Input label="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
            <Input label="Gender" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} />
            <Input label="Disease" value={form.disease} onChange={(e) => setForm({ ...form, disease: e.target.value })} />
            <Input label="Doctor" value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} />
            <label className="field">
              <span className="field-label">Status</span>
              <select className="field-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option>Admitted</option>
                <option>Discharged</option>
                <option>Critical</option>
                <option>Under Observation</option>
                <option>Surgery Scheduled</option>
                <option>Recovered</option>
              </select>
            </label>
            {error ? <div className="auth-error">{error}</div> : null}
            <Button type="submit">Add patient</Button>
          </form>
        </div>
      ) : null}

      <div className="patient-table-card">
        <div className="table-card-header">
          <div>
            <h2>Patient list</h2>
            <p>{filteredPatients.length} records found</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Disease</th>
                <th>Doctor</th>
                <th>Status</th>
                {user?.role === "admin" ? <th>Actions</th> : null}
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.disease}</td>
                  <td>{patient.doctor}</td>
                  <td>
                    <span
                      className="status-pill"
                      style={{ backgroundColor: `${statusColors[patient.status]}22`, color: statusColors[patient.status] }}
                    >
                      {patient.status}
                    </span>
                  </td>
                  {user?.role === "admin" ? (
                    <td>
                      <Button onClick={() => handleDelete(patient.id, patient.email)} style={{ marginLeft: 8 }}>Delete</Button>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
