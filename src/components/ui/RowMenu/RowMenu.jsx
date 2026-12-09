import { useEffect, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";
import "./RowMenu.css";

export default function RowMenu({ items, label = "Row actions" }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, right: 0 });
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const toggle = () => {
    if (open) {
      setOpen(false);
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();
    const menuHeight = items.length * 44 + 12;
    const flip = rect.bottom + menuHeight > window.innerHeight;

    setPos({
      top: flip ? rect.top - menuHeight - 4 : rect.bottom + 4,
      right: window.innerWidth - rect.right,
    });
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);

    const onPointerDown = (e) => {
      const inMenu = menuRef.current?.contains(e.target);
      const inButton = buttonRef.current?.contains(e.target);
      if (!inMenu && !inButton) close();
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="row-menu__button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
      >
        <MoreVertical size={18} />
      </button>

      {open && (
        <ul
          ref={menuRef}
          className="row-menu__list"
          role="menu"
          style={{ top: pos.top, right: pos.right }}
        >
          {items.map(({ label: itemLabel, icon: Icon, onClick, danger }) => (
            <li key={itemLabel} role="none">
              <button
                type="button"
                role="menuitem"
                className={`row-menu__item ${danger ? "row-menu__item--danger" : ""}`}
                onClick={() => {
                  setOpen(false);
                  onClick?.();
                }}
              >
                {Icon && <Icon size={16} />}
                {itemLabel}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}