import { useState } from "react";
import { Header } from "../components/Header";
import { UserRow } from "../components/UserRow";
import { SkeletonRows } from "../components/SkeletonRow";
import { ErrorBanner } from "../components/ErrorBanner";
import { EmptyState } from "../components/EmptyState";
import { SidePanel } from "../components/SidePanel";
import { UserForm } from "../components/UserForm";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { Toast } from "../components/Toast";
import { useUsers } from "../hooks/useUsers";
import { ApiError } from "../api/users";
import { emptyFormValues, userToFormValues } from "../types/user";
import type { User, UserFormValues } from "../types/user";
import "./HomePage.css";

type PanelState =
  | { mode: "closed" }
  | { mode: "create" }
  | { mode: "edit"; user: User };

export function HomePage() {
  const {
    users,
    isLoading,
    error,
    notice,
    clearNotice,
    refetch,
    createUser,
    updateUser,
    deleteUser,
  } = useUsers();

  const [panel, setPanel] = useState<PanelState>({ mode: "closed" });
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  // Errors from form submissions are shown inside the panel rather than
  // as a page-level banner, since they're tied to that specific action.
  const [formError, setFormError] = useState<string | null>(null);
  // Delete errors get their own page-level banner since the confirm
  // dialog has no slot for inline errors and may already be closed.
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function handleCreate(values: UserFormValues) {
    setIsSubmitting(true);
    setFormError(null);
    try {
      await createUser(values);
      setPanel({ mode: "closed" });
    } catch (err) {
      setFormError(
        err instanceof ApiError
          ? err.message
          : "Couldn't add this user. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdate(id: number, values: UserFormValues) {
    setIsSubmitting(true);
    setFormError(null);
    try {
      await updateUser(id, values);
      setPanel({ mode: "closed" });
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
    if (!userToDelete) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteUser(userToDelete.id);
      setUserToDelete(null);
    } catch (err) {
      // Close the dialog and surface the failure as a page-level
      // banner, since the confirm dialog itself is about to unmount.
      setDeleteError(
        err instanceof ApiError
          ? err.message
          : "Couldn't remove this user. Please try again."
      );
      setUserToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  }

  function closePanel() {
    setPanel({ mode: "closed" });
    setFormError(null);
  }

  return (
    <div className="page">
      <Header onAddUser={() => setPanel({ mode: "create" })} />

      <main className="page__content">
        <div className="home-intro">
          <h1>Directory</h1>
          <p>
            {isLoading
              ? "Pulling up the latest entries…"
              : `${users.length} ${users.length === 1 ? "person" : "people"} on file.`}
          </p>
        </div>

        {error && <ErrorBanner message={error} onRetry={refetch} />}
        {deleteError && (
          <ErrorBanner
            message={deleteError}
            onRetry={() => setDeleteError(null)}
            retryLabel="Dismiss"
          />
        )}

        <div className="user-list">
          {isLoading ? (
            <SkeletonRows count={6} />
          ) : users.length === 0 && !error ? (
            <EmptyState onAddUser={() => setPanel({ mode: "create" })} />
          ) : (
            users.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                onEdit={(u) => setPanel({ mode: "edit", user: u })}
                onDelete={(u) => setUserToDelete(u)}
              />
            ))
          )}
        </div>
      </main>

      <SidePanel
        title={panel.mode === "edit" ? "Edit user" : "Add user"}
        isOpen={panel.mode !== "closed"}
        onClose={closePanel}
      >
        {formError && (
          <p className="panel-error" role="alert">
            {formError}
          </p>
        )}
        {panel.mode === "create" && (
          <UserForm
            mode="create"
            initialValues={emptyFormValues}
            isSubmitting={isSubmitting}
            onSubmit={handleCreate}
            onCancel={closePanel}
          />
        )}
        {panel.mode === "edit" && (
          <UserForm
            mode="edit"
            initialValues={userToFormValues(panel.user)}
            isSubmitting={isSubmitting}
            onSubmit={(values) => handleUpdate(panel.user.id, values)}
            onCancel={closePanel}
          />
        )}
      </SidePanel>

      <ConfirmDialog
        isOpen={userToDelete !== null}
        title="Remove this user?"
        message={
          userToDelete
            ? `${userToDelete.name} will be removed from the directory. This can't be undone.`
            : ""
        }
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setUserToDelete(null)}
      />

      {notice && <Toast message={notice} onDismiss={clearNotice} />}
    </div>
  );
}
