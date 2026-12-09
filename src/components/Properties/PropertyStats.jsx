import { Home, Building2, Clock, Pause } from "lucide-react";
import { IconStatCard } from "../ui";
import { propertyStats } from "../../data/propertiesData";
import "./PropertyStats.css";

const icons = {
  total: Home,
  listed: Building2,
  pending: Clock,
  inactive: Pause,
};

export default function PropertyStats() {
  return (
    <div className="property-stats">
      {propertyStats.map((stat) => (
        <IconStatCard
          key={stat.key}
          icon={icons[stat.key]}
          label={stat.label}
          value={stat.value}
          change={stat.change}
        />
      ))}
    </div>
  );
}