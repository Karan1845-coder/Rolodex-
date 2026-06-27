import { Link } from "react-router-dom";
import { Button } from "./Button";
import type { User } from "../types/user";
import "./UserRow.css";

interface UserRowProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

// Derives two initials from a full name for the little colored tab,
// e.g. "Leanne Graham" -> "LG".
function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Picks a deterministic accent color for the tab based on the user's
// id, so each row has a recognizable bit of color without being random
// on every re-render.
const TAB_COLORS = ["#3D5A80", "#5B8C5A", "#C44536", "#8B6F47", "#6B5B95"];
function tabColor(id: number): string {
  return TAB_COLORS[id % TAB_COLORS.length];
}

export function UserRow({ user, onEdit, onDelete }: UserRowProps) {
  return (
    <div className="user-row">
      <div
        className="user-row__tab"
        style={{ background: tabColor(user.id) }}
        aria-hidden="true"
      >
        {initials(user.name)}
      </div>

      <div className="user-row__main">
        <Link to={`/users/${user.id}`} className="user-row__name">
          {user.name}
        </Link>
        <span className="user-row__username">@{user.username}</span>
      </div>

      <div className="user-row__contact">
        <span className="user-row__email">{user.email}</span>
        <span className="user-row__phone">{user.phone}</span>
      </div>

      <div className="user-row__actions">
        <Button variant="secondary" onClick={() => onEdit(user)}>
          Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(user)}>
          Delete
        </Button>
      </div>
    </div>
  );
}
