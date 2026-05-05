export function Spinner({ dark = false, size = 20 }) {
  return (
    <span
      className={`spinner${dark ? ' dark' : ''}`}
      style={{ width: size, height: size }}
    />
  );
}
