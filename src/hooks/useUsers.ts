import { useCallback, useEffect, useState } from "react";
import { usersApi, ApiError } from "../api/users";
import type { User, UserFormValues } from "../types/user";

interface UseUsersResult {
  users: User[];
  isLoading: boolean;
  error: string | null;
  // A short-lived message for things like "User created" — separate
  // from `error` because it's good news, not a problem to surface as one.
  notice: string | null;
  clearNotice: () => void;
  refetch: () => void;
  createUser: (values: UserFormValues) => Promise<User>;
  updateUser: (id: number, values: UserFormValues) => Promise<User>;
  deleteUser: (id: number) => Promise<void>;
}

// Centralizes all user data + CRUD logic in one hook so pages stay
// focused on layout and don't each re-implement loading/error handling.
//
// Important quirk of JSONPlaceholder: POST/PUT/DELETE are simulated.
// The fake API echoes back data but never actually stores it server-side,
// and DELETE doesn't remove anything from future GETs. So after a
// successful mutation we update our own local `users` state to reflect
// the change — that's what makes the UI feel like a real CRUD app.
export function useUsers(): UseUsersResult {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await usersApi.getAll();
      setUsers(data);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : "Something went wrong while loading users.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const createUser = useCallback(async (values: UserFormValues) => {
    const created = await usersApi.create(values);
    // JSONPlaceholder always returns id: 11 for new users regardless of
    // how many already exist, since it never really tracks state. We
    // assign a safe local id so it doesn't collide with an existing row.
    const nextId = Math.max(0, ...users.map((u) => u.id)) + 1;
    const userWithSafeId: User = { ...created, id: created.id ?? nextId };
    setUsers((prev) => [userWithSafeId, ...prev]);
    setNotice(`${userWithSafeId.name} was added.`);
    return userWithSafeId;
  }, [users]);

  const updateUser = useCallback(async (id: number, values: UserFormValues) => {
    const updated = await usersApi.update(id, values);
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updated, id } : u))
    );
    setNotice(`${updated.name ?? values.name} was updated.`);
    return updated;
  }, []);

  const deleteUser = useCallback(async (id: number) => {
    const target = users.find((u) => u.id === id);
    await usersApi.remove(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setNotice(`${target?.name ?? "User"} was removed.`);
  }, [users]);

  return {
    users,
    isLoading,
    error,
    notice,
    clearNotice: () => setNotice(null),
    refetch: fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}
