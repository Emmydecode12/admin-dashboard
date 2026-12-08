import { Card, SelectField, TextAreaField } from "../ui";
import TextField from "../Auth/TextField";
import PhotoUploader from "./PhotoUploader";
import "./ProfileSection.css";

const roles = [
  { value: "administrator", label: "Administrator" },
  { value: "moderator", label: "Moderator" },
  { value: "support", label: "Support" },
];

export default function ProfileSection({
  values,
  errors = {},
  onChange,
  onPhotoChange,
}) {
  return (
    <Card
      title="Profile Settings"
      subtitle="Update your personal information and profile photo"
    >
      <div className="profile">
        <PhotoUploader
          name={values.name}
          photo={values.photo}
          onChange={onPhotoChange}
        />

        <div className="profile__form">
          <TextField
            label="Full Name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={onChange}
            error={errors.name}
          />

          <TextField
            label="Email Address"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            error={errors.email}
          />

          <TextField
            label="Phone Number"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234 801 234 5678"
            value={values.phone}
            onChange={onChange}
            error={errors.phone}
          />

          <SelectField
            label="Role"
            name="role"
            options={roles}
            value={values.role}
            onChange={onChange}
          />

          <div className="profile__bio">
            <TextAreaField
              label="Bio"
              name="bio"
              maxLength={200}
              value={values.bio}
              onChange={onChange}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}