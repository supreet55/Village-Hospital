import { useMemo } from "react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import patients from "../../data/patients.json";
import appointments from "../../data/appointments.json";
import billing from "../../data/billing.json";
import doctors from "../../data/doctors.json";
import Card from "../../components/common/Card";

const COLORS = ["#2563eb", "#059669", "#dc2626", "#f59e0b", "#7c3aed", "#ec4899"];

export default function Analytics() {
  const analytics = useMemo(() => {
    // Revenue by date
    const revenueByDate = billing.reduce((acc, item) => {
      const existing = acc.find((i) => i.date === item.date);
      if (existing) {
        existing.amount += item.amount;
      } else {
        acc.push({ date: item.date, amount: item.amount });
      }
      return acc;
    }, []);

    // Disease statistics
    const diseaseStats = patients.reduce((acc, patient) => {
      const existing = acc.find((i) => i.name === patient.disease);
      if (existing) {
        existing.value += 1;
      } else {
        acc.push({ name: patient.disease, value: 1 });
      }
      return acc;
    }, []);

    // Patient status distribution
    const statusDistribution = patients.reduce((acc, patient) => {
      const existing = acc.find((i) => i.name === patient.status);
      if (existing) {
        existing.value += 1;
      } else {
        acc.push({ name: patient.status, value: 1 });
      }
      return acc;
    }, []);

    // Appointment trends
    const appointmentTrends = appointments.reduce((acc, item) => {
      const existing = acc.find((i) => i.date === item.date);
      if (existing) {
        existing.count += 1;
      } else {
        acc.push({ date: item.date, count: 1 });
      }
      return acc;
    }, []);

    // Doctor availability
    const doctorAvailability = doctors.map((doc) => ({
      name: doc.name,
      availability: doc.availability === "Available" ? 1 : 0,
      patientCount: patients.filter((p) => p.doctor === doc.name).length,
    }));

    // Critical patients
    const criticalPatients = patients.filter((p) => p.status === "Critical" || p.status === "Under Observation");

    // Recovery metrics
    const recoveredCount = patients.filter((p) => p.status === "Recovered").length;
    const dischargedCount = patients.filter((p) => p.status === "Discharged").length;
    const admittedCount = patients.filter((p) => p.status === "Admitted").length;

    return {
      revenueByDate,
      diseaseStats,
      statusDistribution,
      appointmentTrends,
      doctorAvailability,
      criticalPatients,
      recoveredCount,
      dischargedCount,
      admittedCount,
    };
  }, []);

  const totalRevenue = billing.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section className="analytics-page">
      <div className="analytics-header">
        <h1>Analytics</h1>
      </div>

      <div className="analytics-summary">
        <Card title="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} detail="Collected this period" />
        <Card title="Total Patients" value={patients.length} detail="In hospital system" />
        <Card title="Total Appointments" value={appointments.length} detail="Scheduled & completed" />
        <Card title="Active Doctors" value={doctors.filter((d) => d.availability === "Available").length} detail="Available for consultation" />
      </div>

      <div className="charts-grid">
        {/* Revenue Chart */}
        <div className="chart-card">
          <h2>Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.revenueByDate}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value}`} />
              <Legend />
              <Line type="monotone" dataKey="amount" stroke="#2563eb" strokeWidth={2} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Disease Statistics */}
        <div className="chart-card">
          <h2>Disease Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics.diseaseStats}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} (${value})`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {analytics.diseaseStats.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Patient Status Distribution */}
        <div className="chart-card">
          <h2>Patient Status Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics.statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} (${value})`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {analytics.statusDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Appointment Trends */}
        <div className="chart-card">
          <h2>Appointment Schedule</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.appointmentTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" name="Appointments" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Doctor Performance */}
        <div className="chart-card">
          <h2>Doctor Workload</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.doctorAvailability}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="patientCount" fill="#7c3aed" name="Patients" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recovery Metrics */}
        <div className="chart-card">
          <h2>Recovery & Discharge</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={[
                { name: "Recovered", value: analytics.recoveredCount },
                { name: "Discharged", value: analytics.dischargedCount },
                { name: "Admitted", value: analytics.admittedCount },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#059669" name="Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Critical Alerts */}
      {analytics.criticalPatients.length > 0 && (
        <div className="critical-alerts">
          <h2>🚨 Critical & Under Observation</h2>
          <div className="alerts-grid">
            {analytics.criticalPatients.map((patient) => (
              <div key={patient.id} className="alert-item">
                <div className="alert-icon">⚠️</div>
                <div className="alert-content">
                  <strong>{patient.name}</strong>
                  <p>{patient.disease}</p>
                  <small>{patient.status}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
