import type { User, UserFormValues } from "../types/user";

const BASE_URL = "https://jsonplaceholder.typicode.com";

// Custom error so the UI can show a clear, specific message instead of
// a generic "something went wrong" for every failure mode.
export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// Every JSONPlaceholder call funnels through here so response-checking
// and error-wrapping only has to be written once.
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    // fetch itself throws on network failure (offline, DNS, CORS, etc.)
    throw new ApiError(
      "Couldn't reach the server. Check your connection and try again."
    );
  }

  if (!response.ok) {
    throw new ApiError(
      `Request failed with status ${response.status}.`,
      response.status
    );
  }

  // 204 No Content (some DELETE responses) has no body to parse.
  if (response.status === 204) {
    return undefined as T;
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new ApiError("The server sent back a response we couldn't read.");
  }
}

// Builds the nested User shape the API expects from the flat form values.
function formValuesToPayload(values: UserFormValues) {
  return {
    name: values.name,
    username: values.username,
    email: values.email,
    phone: values.phone,
    website: values.website,
    address: {
      street: values.street,
      city: values.city,
      suite: "",
      zipcode: "",
    },
    company: {
      name: values.companyName,
    },
  };
}

export const usersApi = {
  // GET /users — list everyone
  getAll: () => request<User[]>("/users"),

  // GET /users/:id — single user, used by the detail view
  getById: (id: number) => request<User>(`/users/${id}`),

  // POST /users — JSONPlaceholder doesn't persist this, it just echoes
  // back the payload with a generated id so we can simulate creation.
  create: (values: UserFormValues) =>
    request<User>("/users", {
      method: "POST",
      body: JSON.stringify(formValuesToPayload(values)),
    }),

  // PUT /users/:id — same simulation idea: echoes back what we sent.
  update: (id: number, values: UserFormValues) =>
    request<User>(`/users/${id}`, {
      method: "PUT",
      body: JSON.stringify({ id, ...formValuesToPayload(values) }),
    }),

  // DELETE /users/:id
  remove: (id: number) =>
    request<void>(`/users/${id}`, {
      method: "DELETE",
    }),
};
