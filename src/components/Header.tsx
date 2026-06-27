import { Link } from "react-router-dom";
import "./Header.css";

interface HeaderProps {
  onAddUser?: () => void;
}

// Top bar: brand mark on the left, primary "Add user" action on the
// right. Kept as its own component since it's shared by every page.
export function Header({ onAddUser }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link to="/" className="app-header__brand">
          <span className="app-header__mark" aria-hidden="true">
            ⌗
          </span>
          <span>Rolodex</span>
        </Link>
        {onAddUser && (
          <button className="app-header__add" onClick={onAddUser}>
            + Add user
          </button>
        )}
      </div>
    </header>
  );
}
