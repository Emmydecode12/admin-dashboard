import { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
} from "chart.js";
import { Card } from "../ui";
import { trendRanges } from "../../data/propertiesData";
import "./PropertyTrends.css";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip
);

const TOTAL_COLOR = "#5B4FE0";
const ACTIVE_COLOR = "#A78BFA";
const ranges = Object.keys(trendRanges);

const series = [
  { label: "Total Properties", color: TOTAL_COLOR },
  { label: "Active Listings", color: ACTIVE_COLOR },
];

function fadeFill(color) {
  return (context) => {
    const { ctx, chartArea } = context.chart;
    if (!chartArea) return "transparent";
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, color + "33");
    gradient.addColorStop(1, color + "00");
    return gradient;
  };
}

function formatTick(value) {
  return value >= 1000 ? `${value / 1000}K` : value;
}

export default function PropertyTrends() {
  const [range, setRange] = useState("12 Months");
  const { labels, total, active } = trendRanges[range];

  const lineStyle = {
    borderWidth: 2.5,
    tension: 0.35,
    fill: true,
    pointRadius: 4,
    pointHoverRadius: 6,
  };

  const data = {
    labels,
    datasets: [
      {
        ...lineStyle,
        label: "Total Properties",
        data: total,
        borderColor: TOTAL_COLOR,
        pointBackgroundColor: TOTAL_COLOR,
        backgroundColor: fadeFill(TOTAL_COLOR),
      },
      {
        ...lineStyle,
        label: "Active Listings",
        data: active,
        borderColor: ACTIVE_COLOR,
        pointBackgroundColor: ACTIVE_COLOR,
        backgroundColor: fadeFill(ACTIVE_COLOR),
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1E1B3A",
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (item) =>
            `${item.dataset.label}: ${item.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: "#6B6890", font: { size: 12 }, maxRotation: 0 },
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: { color: "#EEEDF8" },
        ticks: {
          color: "#6B6890",
          font: { size: 12 },
          maxTicksLimit: 6,
          callback: formatTick,
        },
      },
    },
  };

  return (
    <Card>
      <div className="trends__header">
        <h3 className="trends__title">Property Trends</h3>

        <div className="trends__tabs" role="group" aria-label="Time range">
          {ranges.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={r === range}
              className={`trends__tab ${r === range ? "trends__tab--active" : ""}`}
              onClick={() => setRange(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <ul className="trends__legend">
        {series.map((s) => (
          <li key={s.label}>
            <span className="trends__dot" style={{ background: s.color }} />
            {s.label}
          </li>
        ))}
      </ul>

      <div className="trends__chart">
        <Line data={data} options={options} />
      </div>
    </Card>
  );
}