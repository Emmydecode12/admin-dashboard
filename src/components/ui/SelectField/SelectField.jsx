import { useId } from "react";
import { ChevronDown } from "lucide-react";
import "../../Auth/TextField.css";
import "./SelectField.css";

export default function SelectField({ label, options, icon: Icon, ...rest }) {
  const id = useId();

  return (
    <div className="field">
      <div className="field__top">
        <label htmlFor={id} className="field__label">{label}</label>
      </div>

      <div className="field__box">
        {Icon && <Icon size={18} className="field__icon" />}

        <select id={id} className="field__input field__select" {...rest}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <ChevronDown size={18} className="field__chevron" />
      </div>
    </div>
  );
}