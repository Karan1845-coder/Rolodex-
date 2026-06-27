import { Button } from "./Button";
import "./EmptyState.css";

interface EmptyStateProps {
  onAddUser: () => void;
}

export function EmptyState({ onAddUser }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <span className="empty-state__mark" aria-hidden="true">
        ⌗
      </span>
      <h3>No users yet</h3>
      <p>Add the first entry to start building your directory.</p>
      <Button onClick={onAddUser}>+ Add user</Button>
    </div>
  );
}
