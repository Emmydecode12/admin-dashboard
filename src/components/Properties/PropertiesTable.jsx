import { Home } from "lucide-react";
import { Badge, Card, DataTable } from "../ui";
import { properties } from "../../data/propertiesData";
import "./PropertiesTable.css";

const typeTone = {
  Apartment: "purple",
  Duplex: "blue",
  Flat: "lilac",
  Terrace: "sky",
  Studio: "indigo",
};

const statusTone = {
  Active: "success",
  Pending: "warning",
  Inactive: "neutral",
};

const formatPrice = (amount) => `₦${amount.toLocaleString("en-US")}`;

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const columns = [
  {
    key: "title",
    label: "Property",
    render: (row) => (
      <div className="prop">
        <span className="prop__thumb" aria-hidden="true">
          <Home size={18} />
        </span>
        <div className="prop__text">
          <p className="prop__title">{row.title}</p>
          <p className="prop__area">{row.area}</p>
        </div>
      </div>
    ),
  },
  {
    key: "type",
    label: "Type",
    render: (row) => <Badge tone={typeTone[row.type]}>{row.type}</Badge>,
  },
  { key: "location", label: "Location" },
  {
    key: "price",
    label: "Price",
    render: (row) => <strong>{formatPrice(row.price)}</strong>,
  },
  {
    key: "status",
    label: "Status",
    render: (row) => <Badge tone={statusTone[row.status]}>{row.status}</Badge>,
  },
  {
    key: "listedOn",
    label: "Listed On",
    render: (row) => formatDate(row.listedOn),
  },
];

export default function PropertiesTable() {
  return (
    <Card title="All Properties">
      <DataTable columns={columns} rows={properties} />
    </Card>
  );
}