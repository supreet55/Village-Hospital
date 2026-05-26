export default function Card({ title, value, detail, children }) {
  return (
    <article className="card">
      <div className="card-head">
        <p className="card-title">{title}</p>
        <strong className="card-value">{value}</strong>
      </div>
      {detail && <p className="card-detail">{detail}</p>}
      {children}
    </article>
  );
}
