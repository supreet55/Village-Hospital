export default function Input({ label, className = "", ...props }) {
  return (
    <label className={`field ${className}`}>
      {label ? <span className="field-label">{label}</span> : null}
      <input className="field-input" {...props} />
    </label>
  );
}
