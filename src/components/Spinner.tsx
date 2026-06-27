import "./Spinner.css";

interface SpinnerProps {
  label?: string;
}

// Small spinner + label, used wherever we're waiting on the network.
export function Spinner({ label = "Loading…" }: SpinnerProps) {
  return (
    <div className="spinner-wrap" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span className="spinner-label">{label}</span>
    </div>
  );
}
