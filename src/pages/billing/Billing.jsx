import { useMemo, useState } from "react";
import billing from "../../data/billing.json";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";

const statusColor = {
  Paid: "#059669",
  Pending: "#f59e0b",
};

function statusCount(data, status) {
  return data.filter((item) => item.status === status).length;
}

function currency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Billing() {
  const [query, setQuery] = useState("");

  const filteredBilling = useMemo(() => {
    const lowered = query.trim().toLowerCase();
    return billing.filter((record) => {
      return (
        record.patientName.toLowerCase().includes(lowered) ||
        record.paymentMethod.toLowerCase().includes(lowered) ||
        record.status.toLowerCase().includes(lowered) ||
        record.date.toLowerCase().includes(lowered)
      );
    });
  }, [query]);

  const totalRevenue = billing.reduce((sum, record) => sum + record.amount, 0);

  return (
    <section className="billing-page">
      <div className="page-header">
        <div>
          <h1>Billing</h1>
        </div>
        <div className="billing-search">
          <Input
            placeholder="Search by patient, method, date or status"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="billing-metrics">
        <Card title="Total invoices" value={billing.length} detail="Transactions recorded" />
        <Card title="Total revenue" value={currency(totalRevenue)} detail="Collected amount" />
        <Card title="Paid" value={statusCount(billing, "Paid")} detail="Completed payments" />
        <Card title="Pending" value={statusCount(billing, "Pending")} detail="Awaiting collection" />
      </div>

      <div className="billing-table-card">
        <div className="table-card-header">
          <div>
            <h2>Payment transactions</h2>
            <p>{filteredBilling.length} records found</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="billing-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredBilling.map((record) => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td>{record.patientName}</td>
                  <td>{currency(record.amount)}</td>
                  <td>{record.paymentMethod}</td>
                  <td>{record.date}</td>
                  <td>
                    <span
                      className="status-pill"
                      style={{
                        backgroundColor: `${statusColor[record.status]}22`,
                        color: statusColor[record.status],
                      }}
                    >
                      {record.status}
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
