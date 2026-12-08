import { useState } from "react";
import { Lock } from "lucide-react";
import { Button, Card } from "../ui";
import PasswordField from "../Auth/PasswordField";
import "./PasswordSection.css";

const emptyForm = { current: "", newPassword: "", confirm: "" };

function validate({ current, newPassword, confirm }) {
  const errors = {};

  if (!current) {
    errors.current = "Enter your current password";
  }

  if (!newPassword) {
    errors.newPassword = "Enter a new password";
  } else if (newPassword.length < 8) {
    errors.newPassword = "Use at least 8 characters";
  } else if (newPassword === current) {
    errors.newPassword = "Choose a password different from the current one";
  }

  if (!confirm) {
    errors.confirm = "Confirm your new password";
  } else if (confirm !== newPassword) {
    errors.confirm = "Passwords do not match";
  }

  return errors;
}

export default function PasswordSection() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
    if (success) setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setValues(emptyForm);
      setSuccess(true);
    }, 800);
  };

  return (
    <Card
      title="Change Password"
      subtitle="Update your password regularly for better security"
    >
      <form className="password" onSubmit={handleSubmit} noValidate>
        <div className="password__grid">
          <PasswordField
            label="Current Password"
            name="current"
            autoComplete="current-password"
            placeholder="Enter current password"
            value={values.current}
            onChange={handleChange}
            error={errors.current}
          />

          <PasswordField
            label="New Password"
            name="newPassword"
            autoComplete="new-password"
            placeholder="Enter new password"
            value={values.newPassword}
            onChange={handleChange}
            error={errors.newPassword}
          />

          <PasswordField
            label="Confirm New Password"
            name="confirm"
            autoComplete="new-password"
            placeholder="Confirm new password"
            value={values.confirm}
            onChange={handleChange}
            error={errors.confirm}
          />
        </div>

        <div className="password__actions">
          {success && (
            <p className="password__success" role="status">
              Password updated successfully
            </p>
          )}

          <Button type="submit" disabled={loading}>
            <Lock size={16} />
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </div>
      </form>
    </Card>
  );
}