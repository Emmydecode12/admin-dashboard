import { Save } from "lucide-react";
import PageHeader from "../components/layout/PageHeader/PageHeader";
import { Button, Card } from "../components/ui";
import "./Settings.css";

export default function Settings() {
  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage your account and platform preferences"
        action={
          <Button>
            <Save size={16} />
            Save Changes
          </Button>
        }
      />

      <div className="settings">
        <Card
  title="Profile Settings"
  subtitle="Update your personal information and profile photo"
>
  Profile goes here
</Card>
        <Card title="Account Details">Account goes here</Card>
        <Card title="Preferences">Preferences go here</Card>
        <Card title="Security">Security goes here</Card>
        <Card title="Change Password">Password goes here</Card>
      </div>
    </>
  );
}