import { useState } from "react";
import { Save } from "lucide-react";
import PageHeader from "../components/layout/PageHeader/PageHeader";
import ProfileSection from "../components/Settings/ProfileSection";
import AccountSection from "../components/Settings/AccountSection";
import PreferencesSection from "../components/Settings/PreferencesSection";
import SecuritySection from "../components/Settings/SecuritySection";
import PasswordSection from "../components/Settings/PasswordSection";
import { Button } from "../components/ui";
import { useAuth } from "../context/AuthContext";
import "./Settings.css";

export default function Settings() {
    const { user } = useAuth();

  const [values, setValues] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    role: "administrator",
    bio: "",
    photo: "",
     username: "",
    department: "platform-management",
     language: "en",
    timezone: "Africa/Lagos",
    dateFormat: "DD/MM/YYYY",
    systemUpdates: true,
  
    twoFactor: false,
  
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  const handlePhotoChange = (photo) => {
    setValues({ ...values, photo });
  };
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
                <ProfileSection
          values={values}
          onChange={handleChange}
          onPhotoChange={handlePhotoChange}
        />

                <AccountSection values={values} onChange={handleChange} />
                <PreferencesSection values={values} onChange={handleChange} />
                <SecuritySection values={values} onChange={handleChange} />
                <PasswordSection />
      </div>
    </>
  );
}