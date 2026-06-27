import "./ErrorBanner.css";
import { Button } from "./Button";

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

// Shown whenever an API call fails. Explains what happened and, when a
// retry makes sense (like the initial fetch), offers a way to try again.
export function ErrorBanner({
  message,
  onRetry,
  retryLabel = "Try again",
}: ErrorBannerProps) {
  return (
    <div className="error-banner" role="alert">
      <div>
        <strong>Couldn't complete that request.</strong>
        <p>{message}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
