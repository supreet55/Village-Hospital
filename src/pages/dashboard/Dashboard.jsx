import Card from "../../components/common/Card";

const metrics = [
  { title: "Active Patients", value: "10", detail: "" },
  { title: "Doctors On Duty", value: "10", detail: "" },
  { title: "Appointments", value: "5", detail: "" },
  { title: "Bed Availability", value: "82%", detail: "" },
];

export default function Dashboard() {
  return (
    <section className="dashboard-page">
      <div className="dashboard-hero">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Village Hospital</h1>
          <p className="hero-copy">Hospital Management System</p>
        </div>
        <div className="hero-meta">
          <div>
            <p>Today</p>
            <strong>May 23, 2026</strong>
          </div>
          <div>
            <p>Occupancy</p>
            <strong>78%</strong>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {metrics.map((item) => (
          <Card key={item.title} title={item.title} value={item.value} detail={item.detail} />
        ))}
      </div>


    </section>
  );
}
