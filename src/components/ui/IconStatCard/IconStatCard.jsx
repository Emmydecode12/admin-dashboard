import { ArrowUp, ArrowDown } from "lucide-react";
import Card from "../Card/Card";
import "./IconStatCard.css";

export default function IconStatCard({
  icon: Icon,
  label,
  value,
  change,
  direction = "up",
}) {
  const Arrow = direction === "down" ? ArrowDown : ArrowUp;

  return (
    <Card className="icon-stat">
      <span className="icon-stat__icon">
        <Icon size={26} />
      </span>

      <div className="icon-stat__body">
        <p className="icon-stat__value">{value}</p>
        <p className="icon-stat__label">{label}</p>

        {change && (
          <p
            className={`icon-stat__change icon-stat__change--${direction}`}
            aria-label={`${direction === "down" ? "Down" : "Up"} ${change}`}
          >
            <Arrow size={14} />
            {change}
          </p>
        )}
      </div>
    </Card>
  );
}