import "./Card.css";

export default function Card({ title, subtitle, children, className = "" }) {
  return (
    <section className={`card ${className}`}>
      {title && (
  <h3 className={`card__title ${subtitle ? "card__title--tight" : ""}`}>
    {title}
  </h3>
)}
{subtitle && <p className="card__subtitle">{subtitle}</p>}
      {children}
    </section>
  );
}