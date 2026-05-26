import { useMemo, useState } from "react";
import medicines from "../../data/pharmacy.json";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";

const lowStockThreshold = 60;

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function Pharmacy() {
  const [query, setQuery] = useState("");

  const filteredMedicines = useMemo(() => {
    const lowered = query.trim().toLowerCase();
    return medicines.filter((item) => {
      return (
        item.medicineName.toLowerCase().includes(lowered) ||
        item.category.toLowerCase().includes(lowered) ||
        item.expiryDate.toLowerCase().includes(lowered)
      );
    });
  }, [query]);

  const totalStock = medicines.reduce((sum, item) => sum + item.stock, 0);
  const lowStockCount = medicines.filter((item) => item.stock <= lowStockThreshold).length;

  return (
    <section className="pharmacy-page">
      <div className="page-header">
        <div>
          <h1>Pharmacy</h1>
        </div>

        <div className="pharmacy-search">
          <Input
            placeholder="Search by medicine, category or expiry date"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="pharmacy-metrics">
        <Card title="Total medicines" value={medicines.length} detail="Unique items" />
        <Card title="Total stock" value={totalStock} detail="Units available" />
        <Card title="Low stock" value={lowStockCount} detail="Need reorder" />
        <Card title="Categories" value={new Set(medicines.map((item) => item.category)).size} detail="Medicine types" />
      </div>

      <div className="pharmacy-table-card">
        <div className="table-card-header">
          <div>
            <h2>Medicine inventory</h2>
            <p>{filteredMedicines.length} records found</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="pharmacy-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Medicine</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Expiry</th>
              </tr>
            </thead>
            <tbody>
              {filteredMedicines.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.medicineName}</td>
                  <td>{item.category}</td>
                  <td>{item.stock}</td>
                  <td>{formatPrice(item.price)}</td>
                  <td>{item.expiryDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
