import { useMemo, useState } from "react";
import appointments from "../../data/appointments.json";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";

const statusColor = {
  Confirmed: "#2563eb",
  Pending: "#f59e0b",
  Completed: "#059669",
  Cancelled: "#dc2626",
};

function statusCount(data, status) {
  return data.filter((item) => item.status === status).length;
}

export default function Appointments() {
  const [query, setQuery] = useState("");

  const filteredAppointments = useMemo(() => {
    const lowered = query.trim().toLowerCase();
    return appointments.filter((appointment) => {
      return (
        appointment.patientName.toLowerCase().includes(lowered) ||
        appointment.doctorName.toLowerCase().includes(lowered) ||
        appointment.department.toLowerCase().includes(lowered) ||
        appointment.status.toLowerCase().includes(lowered) ||
        appointment.date.toLowerCase().includes(lowered)
      );
    });
  }, [query]);

  return (
    <section className="appointments-page">
      <div className="page-header">
        <div>
          <h1>Appointments</h1>
        </div>
        <div className="appointments-search">
          <Input
            placeholder="Search appointments"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="appointments-metrics">
        <Card title="Total appointments" value={appointments.length} detail="Scheduled for the week" />
        <Card title="Confirmed" value={statusCount(appointments, "Confirmed")} detail="Ready to go" />
        <Card title="Pending" value={statusCount(appointments, "Pending")} detail="Awaiting confirmation" />
        <Card title="Completed" value={statusCount(appointments, "Completed")} detail="Already finished" />
      </div>

      <div className="appointments-table-card">
        <div className="table-card-header">
          <div>
            <h2>Appointment schedule</h2>
            <p>{filteredAppointments.length} appointments found</p>
          </div>
        </div>
        <div className="table-wrapper">
          <table className="appointment-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>{appointment.id}</td>
                  <td>{appointment.patientName}</td>
                  <td>{appointment.doctorName}</td>
                  <td>{appointment.department}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>
                  <td>
                    <span
                      className="status-pill"
                      style={{
                        backgroundColor: `${statusColor[appointment.status]}22`,
                        color: statusColor[appointment.status],
                      }}
                    >
                      {appointment.status}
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
