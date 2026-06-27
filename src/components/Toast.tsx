import { useEffect } from "react";
import "./Toast.css";

interface ToastProps {
  message: string;
  onDismiss: () => void;
}

// A small confirmation toast for successful create/update/delete actions.
// Auto-dismisses after a few seconds, but can also be closed by hand.
export function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3500);
    return () => clearTimeout(timer);
  }, [onDismiss, message]);

  return (
    <div className="toast" role="status">
      <span className="toast-dot" aria-hidden="true" />
      <span>{message}</span>
      <button
        className="toast-close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}
