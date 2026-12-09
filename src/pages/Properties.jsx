import { Plus } from "lucide-react";
import PageHeader from "../components/layout/PageHeader/PageHeader";
import PropertyStats from "../components/Properties/PropertyStats";
import PropertyTrends from "../components/Properties/PropertyTrends";
import PropertyByType from "../components/Properties/PropertyByType";
import PropertiesTable from "../components/Properties/PropertiesTable";
import { Button, Card } from "../components/ui";
import "./Properties.css";

export default function Properties() {
  return (
    <>
      <PageHeader
        title="Properties"
        subtitle="Manage and monitor all properties on the platform"
        action={
          <Button variant="outline">
            <Plus size={16} />
            Add Property
          </Button>
        }
      />

            <PropertyStats />

      <div className="properties__row properties__row--charts">
                <PropertyTrends />
                <PropertyByType />
      </div>

      <div className="properties__row properties__row--main">
                <PropertiesTable />

        <div className="properties__side">
          <Card title="Property Status">Status goes here</Card>
          <Card title="Need to add a new property?">Add Property card goes here</Card>
        </div>
      </div>

      <div className="properties__row properties__row--bottom">
        <Card title="Recent Property Activity">Activity goes here</Card>
        <Card title="Top Locations">Locations go here</Card>
      </div>
    </>
  );
}