import { Lock, ShieldCheck } from "lucide-react";
import { Button, Card, Toggle } from "../ui";
import "./SecuritySection.css";

export default function SecuritySection({ values, onChange }) {
  return (
    <Card title="Security" subtitle="Keep your account secure">
      <div className="security">
        <div className="security__item">
          <span className="security__icon">
            <Lock size={22} />
          </span>

          <div className="security__body">
            <Toggle
              label="Two-Factor Authentication"
              description="Add an extra layer of security to your account"
              checked={values.twoFactor}
              onChange={(checked) =>
                onChange({ target: { name: "twoFactor", value: checked } })
              }
            />
          </div>
        </div>

        <div className="security__item security__item--sessions">
          <span className="security__icon">
            <ShieldCheck size={22} />
          </span>

          <div className="security__text">
            <p className="security__title">Active Sessions</p>
            <p className="security__desc">Manage where you're logged in</p>
          </div>

          <Button type="button" variant="outline">
            View Sessions
          </Button>
        </div>
      </div>
    </Card>
  );
}