import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";
import { Card } from "../ui";
import { propertyTypes, propertyStats } from "../../data/propertiesData";
import "./PropertyByType.css";

ChartJS.register(ArcElement, Tooltip);

const total = propertyStats.find((s) => s.key === "total")?.value ?? "";

export default function PropertyByType() {
  const data = {
    labels: propertyTypes.map((t) => t.label),
    datasets: [
      {
        data: propertyTypes.map((t) => t.value),
        backgroundColor: propertyTypes.map((t) => t.color),
        borderWidth: 3,
        borderColor: "#FFFFFF",
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1E1B3A",
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (item) => `${item.label}: ${item.parsed}%`,
        },
      },
    },
  };

  return (
    <Card title="Property by Type" className="types-card">
      <div className="types">
        <div
          className="types__chart"
          role="img"
          aria-label={`Donut chart of ${total} properties by type`}
        >
          <Doughnut data={data} options={options} />

          <div className="types__center">
            <strong>{total}</strong>
            <span>Total</span>
          </div>
        </div>

        <ul className="types__legend">
          {propertyTypes.map((t) => (
            <li key={t.label}>
              <span className="types__dot" style={{ background: t.color }} />
              <span className="types__name">{t.label}</span>
              <span className="types__percent">{t.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}