import { Card, SelectField } from "../ui";
import TextField from "../Auth/TextField";
import "./AccountSection.css";

const departments = [
  { value: "platform-management", label: "Platform Management" },
  { value: "support", label: "Customer Support" },
  { value: "operations", label: "Operations" },
  { value: "finance", label: "Finance" },
];

export default function AccountSection({ values, errors = {}, onChange }) {
  return (
    <Card title="Account Details" subtitle="Update your account information">
      <div className="account">
        <TextField
          label="Username"
          name="username"
          autoComplete="username"
          placeholder="Choose a username"
          value={values.username}
          onChange={onChange}
          error={errors.username}
        />

        <SelectField
          label="Department"
          name="department"
          options={departments}
          value={values.department}
          onChange={onChange}
        />
      </div>
    </Card>
  );
}