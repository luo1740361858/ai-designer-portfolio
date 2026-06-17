export default function ScrollReveal({ children, className = "" }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
