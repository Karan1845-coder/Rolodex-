import { Button } from "./Button";
import "./ConfirmDialog.css";

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel?: string;
  isOpen: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// Generic yes/no confirmation modal. Used before deleting a user so a
// stray click can't remove someone by accident.
export function ConfirmDialog({
  title,
  message,
  confirmLabel = "Confirm",
  isOpen,
  isLoading,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="confirm-overlay">
      <button
        className="confirm-backdrop"
        onClick={onCancel}
        aria-label="Close dialog"
      />
      <div
        className="confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-label={title}
      >
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="confirm-dialog__actions">
          <Button variant="secondary" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} disabled={isLoading}>
            {isLoading ? "Removing…" : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
