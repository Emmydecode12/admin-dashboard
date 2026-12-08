import { useId } from "react";
import "./Toggle.css";

export default function Toggle({ label, description, checked, onChange }) {
  const id = useId();

  return (
    <div className="toggle">
      <div className="toggle__text">
        <span id={`${id}-label`} className="toggle__label">
          {label}
        </span>
        {description && (
          <span id={`${id}-desc`} className="toggle__desc">
            {description}
          </span>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        aria-describedby={description ? `${id}-desc` : undefined}
        className={`toggle__switch ${checked ? "toggle__switch--on" : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle__thumb" />
      </button>
    </div>
  );
}