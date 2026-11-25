import { useId } from "react";
import "../../Auth/TextField.css";
import "./TextAreaField.css";

export default function TextAreaField({
  label,
  error,
  maxLength,
  value = "",
  ...rest
}) {
  const id = useId();

  return (
    <div className="field">
      <div className="field__top">
        <label htmlFor={id} className="field__label">{label}</label>
      </div>

      <div className={`field__box field__box--area ${error ? "field__box--error" : ""}`}>
        <textarea
          id={id}
          className="field__input field__textarea"
          maxLength={maxLength}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
      </div>

      <div className="field__meta">
        {error && <p id={`${id}-error`} className="field__error">{error}</p>}
        {maxLength && (
          <span className="field__count">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}