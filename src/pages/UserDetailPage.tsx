import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Header } from "../components/Header";
import { Spinner } from "../components/Spinner";
import { ErrorBanner } from "../components/ErrorBanner";
import { Button } from "../components/Button";
import { SidePanel } from "../components/SidePanel";
import { UserForm } from "../components/UserForm";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { Toast } from "../components/Toast";
import { usersApi, ApiError } from "../api/users";
import { userToFormValues } from "../types/user";
import type { User, UserFormValues } from "../types/user";
import "./UserDetailPage.css";

// Detail view for a single user, reached via /users/:id. Demonstrates
// react-router params + its own independent fetch (separate from the
// list page's data) so this view also works if someone lands here
// directly via a shared link.
export function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await usersApi.getById(Number(id));
        if (isMounted) setUser(data);
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof ApiError
              ? err.message
              : "Couldn't load this user."
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, [id]);

  async function handleUpdate(values: UserFormValues) {
    if (!user) return;
    setIsSubmitting(true);
    setFormError(null);
    try {
      const updated = await usersApi.update(user.id, values);
      setUser((prev) => (prev ? { ...prev, ...updated, id: prev.id } : prev));
      setIsEditOpen(false);
      setNotice("Changes saved.");
    } catch (err) {
      setFormError(
        err instanceof ApiError
          ? err.message
          : "Couldn't save these changes. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!user) return;
    setIsDeleting(true);
    setActionError(null);
    try {
      await usersApi.remove(user.id);
      navigate("/", { replace: true });
    } catch (err) {
      setIsConfirmOpen(false);
      setActionError(
        err instanceof ApiError
          ? err.message
          : "Couldn't remove this user. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="page">
      <Header />
      <main className="page__content detail-content">
        <Link to="/" className="detail-back">
          ← Back to directory
        </Link>

        {isLoading && <Spinner label="Loading user…" />}

        {!isLoading && error && (
          <ErrorBanner message={error} onRetry={() => navigate(0)} />
        )}

        {!isLoading && !error && user && (
          <>
            {actionError && (
              <ErrorBanner
                message={actionError}
                onRetry={() => setActionError(null)}
                retryLabel="Dismiss"
              />
            )}
            <article className="detail-card">
              <div className="detail-card__head">
                <div>
                  <h1>{user.name}</h1>
                  <p className="detail-card__username">@{user.username}</p>
                </div>
                <div className="detail-card__actions">
                  <Button variant="secondary" onClick={() => setIsEditOpen(true)}>
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>
                    Delete
                  </Button>
                </div>
              </div>

              <dl className="detail-card__grid">
                <Detail label="Email" value={user.email} mono />
                <Detail label="Phone" value={user.phone} mono />
                <Detail label="Website" value={user.website} mono />
                <Detail label="Company" value={user.company?.name} />
                <Detail
                  label="Address"
                  value={
                    user.address
                      ? `${user.address.street}, ${user.address.city}`
                      : undefined
                  }
                />
              </dl>
            </article>
          </>
        )}
      </main>

      {user && (
        <SidePanel
          title="Edit user"
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setFormError(null);
          }}
        >
          {formError && (
            <p className="panel-error" role="alert">
              {formError}
            </p>
          )}
          <UserForm
            mode="edit"
            initialValues={userToFormValues(user)}
            isSubmitting={isSubmitting}
            onSubmit={handleUpdate}
            onCancel={() => setIsEditOpen(false)}
          />
        </SidePanel>
      )}

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Remove this user?"
        message={
          user ? `${user.name} will be removed from the directory. This can't be undone.` : ""
        }
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setIsConfirmOpen(false)}
      />

      {notice && <Toast message={notice} onDismiss={() => setNotice(null)} />}
    </div>
  );
}

function Detail({
  label,
  value,
  mono,
}: {
  label: string;
  value?: string;
  mono?: boolean;
}) {
  if (!value) return null;
  return (
    <div className="detail-item">
      <dt>{label}</dt>
      <dd className={mono ? "mono" : ""}>{value}</dd>
    </div>
  );
}
