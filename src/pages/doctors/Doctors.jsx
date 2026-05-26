import { useMemo, useState } from "react";
import doctors from "../../data/doctors.json";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";

const availabilityColor = {
  Available: "#059669",
  Busy: "#dc2626",
  "On Leave": "#f59e0b",
};

const statusCount = (items, status) => items.filter((item) => item.availability === status).length;

export default function Doctors() {
  const [query, setQuery] = useState("");

  const filteredDoctors = useMemo(() => {
    const lowered = query.trim().toLowerCase();
    return doctors.filter((doctor) => {
      return (
        doctor.name.toLowerCase().includes(lowered) ||
        doctor.specialization.toLowerCase().includes(lowered) ||
        doctor.degree.toLowerCase().includes(lowered) ||
        doctor.availability.toLowerCase().includes(lowered)
      );
    });
  }, [query]);

  return (
    <section className="doctors-page">
      <div className="page-header">
        <div>
          <h1>Doctors</h1>
        </div>
        <div className="doctors-search">
          <Input
            placeholder="Search by doctor, specialty, availability"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="doctors-metrics">
        <Card title="Total doctors" value={doctors.length} detail="Active providers" />
        <Card title="Available" value={statusCount(doctors, "Available")} detail="Ready to consult" />
        <Card title="Busy" value={statusCount(doctors, "Busy")} detail="Currently occupied" />
        <Card title="On leave" value={statusCount(doctors, "On Leave")} detail="Out of service" />
      </div>

      <div className="doctor-table-card">
        <div className="table-card-header">
          <div>
            <h2>Doctor list</h2>
            <p>{filteredDoctors.length} professionals found</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="doctor-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Degree</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Availability</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>{doctor.id}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.degree}</td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.experience}</td>
                  <td>
                    <span
                      className="status-pill"
                      style={{
                        backgroundColor: `${availabilityColor[doctor.availability]}22`,
                        color: availabilityColor[doctor.availability],
                      }}
                    >
                      {doctor.availability}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
