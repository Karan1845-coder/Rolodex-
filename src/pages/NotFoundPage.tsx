import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import "./NotFoundPage.css";

export function NotFoundPage() {
  return (
    <div className="page">
      <Header />
      <main className="not-found">
        <span className="not-found__mark" aria-hidden="true">
          ⌗
        </span>
        <h1>Page not found</h1>
        <p>There's no entry at this address.</p>
        <Link to="/" className="not-found__link">
          ← Back to directory
        </Link>
      </main>
    </div>
  );
}
