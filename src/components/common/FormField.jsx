export function FormField({ label, children }) {
  return (
    <div>
      {label && <label className="label">{label}</label>}
      {children}
    </div>
  );
}
