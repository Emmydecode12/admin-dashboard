import { Globe, Clock, Calendar } from "lucide-react";
import { Card, SelectField, Toggle } from "../ui";
import "./PreferencesSection.css";

const languages = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "yo", label: "Yoruba" },
  { value: "ha", label: "Hausa" },
  { value: "ig", label: "Igbo" },
];

const timezones = [
  { value: "Africa/Lagos", label: "(GMT+1) West Africa Time" },
  { value: "Africa/Accra", label: "(GMT+0) Accra" },
  { value: "Africa/Nairobi", label: "(GMT+3) East Africa Time" },
  { value: "Europe/London", label: "London (GMT/BST)" },
];

const dateFormats = [
  { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
  { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
  { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
];

export default function PreferencesSection({ values, onChange }) {
  return (
    <Card title="Preferences" subtitle="Manage your platform preferences">
      <div className="prefs">
        <SelectField
          label="Language"
          name="language"
          icon={Globe}
          options={languages}
          value={values.language}
          onChange={onChange}
        />

        <SelectField
          label="Time Zone"
          name="timezone"
          icon={Clock}
          options={timezones}
          value={values.timezone}
          onChange={onChange}
        />

        <SelectField
          label="Date Format"
          name="dateFormat"
          icon={Calendar}
          options={dateFormats}
          value={values.dateFormat}
          onChange={onChange}
        />

        <div className="prefs__toggle">
          <Toggle
            label="Receive system updates"
            description="Get notified about new features and updates"
            checked={values.systemUpdates}
            onChange={(checked) =>
              onChange({ target: { name: "systemUpdates", value: checked } })
            }
          />
        </div>
      </div>
    </Card>
  );
}