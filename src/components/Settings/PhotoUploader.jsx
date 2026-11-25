import { useRef, useState } from "react";
import { Camera, Pencil } from "lucide-react";
import { Button } from "../ui";
import "./PhotoUploader.css";

const MAX_SIZE = 2 * 1024 * 1024; // 2MB in bytes
const ALLOWED_TYPES = ["image/jpeg", "image/png"];

function getInitials(name) {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || "?"
  );
}

export default function PhotoUploader({ name = "", photo, onChange }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  const openPicker = () => inputRef.current?.click();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Use a JPG or PNG image");
    } else if (file.size > MAX_SIZE) {
      setError("Image must be 2MB or smaller");
    } else {
      setError("");
      if (photo?.startsWith("blob:")) URL.revokeObjectURL(photo);
      onChange(URL.createObjectURL(file));
    }

    e.target.value = "";
  };

  return (
    <div className="photo">
      <div className="photo__avatar">
        {photo ? (
          <img className="photo__image" src={photo} alt="Profile" />
        ) : (
          <div className="photo__initials" aria-hidden="true">
            {getInitials(name)}
          </div>
        )}

        <button
          type="button"
          className="photo__edit"
          aria-label="Change photo"
          onClick={openPicker}
        >
          <Pencil size={18} />
        </button>
      </div>

      <Button type="button" variant="outline" onClick={openPicker}>
        <Camera size={16} />
        Change Photo
      </Button>

      <p className="photo__hint">JPG, PNG up to 2MB</p>
      {error && <p className="photo__error" role="alert">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/png, image/jpeg"
        hidden
        onChange={handleFile}
      />
    </div>
  );
}