export default function Button({ children, onClick, variant = "primary", className = "" }) {
  const variantClass = variant === "primary" ? "btn-primary" : "btn-secondary";
  return (
    <button
      onClick={onClick}
      className={`btn ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}