import type { ReactNode } from "react";
import { useEffect } from "react";
import "./SidePanel.css";

interface SidePanelProps {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

// A right-side drawer used for the create/edit forms, so adding or
// editing a user doesn't yank the person away to a whole new page.
// Closes on Escape and on backdrop click.
export function SidePanel({ title, isOpen, onClose, children }: SidePanelProps) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="side-panel-overlay">
      <button
        className="side-panel-backdrop"
        onClick={onClose}
        aria-label="Close panel"
      />
      <div className="side-panel" role="dialog" aria-modal="true" aria-label={title}>
        <div className="side-panel__header">
          <h2>{title}</h2>
          <button
            className="side-panel__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="side-panel__body">{children}</div>
      </div>
    </div>
  );
}
