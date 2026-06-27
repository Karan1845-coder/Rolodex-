# Rolodex — User Management App

A CRUD application for browsing, adding, editing, and removing users, built with React, TypeScript, and react-router. Data comes from [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a fake REST API for testing.

**Live demo:** _add your deployed URL here_
**Repo:** _add your GitHub URL here_

## Features

- **List view** — fetches all users from `GET /users` and displays them as directory entries (name, username, email, phone), with a responsive layout that collapses from a table-like row to a stacked card on small screens.
- **Detail view** — `/users/:id`, a dedicated react-router route showing full contact info, fetched independently via `GET /users/:id` so the page also works from a direct link.
- **Create** — a slide-in form posts to `POST /users`. JSONPlaceholder doesn't really persist new rows, so the app adds the returned (simulated) user into local state so the directory reflects the change immediately.
- **Update** — the same form, pre-filled, sends `PUT /users/:id` and merges the response into local state.
- **Delete** — a confirmation dialog guards against accidental clicks, then sends `DELETE /users/:id` and removes the row locally.
- **Error handling** — failed requests show a banner with a retry/dismiss action instead of failing silently; form-level errors surface inside the panel they belong to.
- **Loading states** — skeleton rows on the list view, a spinner on the detail view, both shown only while a request is in flight.
- **Success toasts** — a small confirmation after create/update/delete.

## Tech stack

- React 19 + TypeScript
- react-router-dom (BrowserRouter, route params, programmatic navigation)
- Vite
- Plain CSS with design tokens (no UI framework) — see `src/styles/tokens.css`

## Project structure

```
src/
  api/users.ts            # fetch wrapper + all JSONPlaceholder calls
  hooks/useUsers.ts        # list state + create/update/delete logic
  types/user.ts            # User / UserFormValues types + helpers
  components/              # Button, UserRow, UserForm, SidePanel, ConfirmDialog, etc.
  pages/
    HomePage.tsx           # the directory / list view
    UserDetailPage.tsx     # /users/:id detail view
    NotFoundPage.tsx       # 404 fallback
  styles/tokens.css        # color, type, and spacing variables
```

## Running locally

Requires Node 18+.

```bash
npm install
npm run dev
```

The dev server prints a local URL (typically `http://localhost:5173`).

To type-check and build a production bundle:

```bash
npm run build
npm run preview   # serve the built dist/ folder locally
```

## A note on JSONPlaceholder

JSONPlaceholder simulates writes: `POST`, `PUT`, and `DELETE` all return a successful, realistic-looking response, but nothing is actually saved server-side, and a subsequent `GET` would show the old data. To make the app feel like real CRUD despite that, the app treats a successful response as the source of truth and updates its own local state to match — that's standard practice when prototyping against a mock API, and the comments in `useUsers.ts` and `api/users.ts` call out the spots where this matters.

## Deploying

This is a static Vite build, so it deploys cleanly to either Vercel or Netlify.

**Vercel**
1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. (A `vercel.json` is included with a rewrite rule so refreshing `/users/3` doesn't 404.)

**Netlify**
1. Push this repo to GitHub.
2. "Add new site" → "Import an existing project" at [app.netlify.com](https://app.netlify.com).
3. Build command: `npm run build`. Publish directory: `dist`.
4. A `public/_redirects` file is included so client-side routes work after a refresh.

## Possible next steps

- Add pagination or search/filter on the list view.
- Optimistic UI updates (update local state before the request resolves, roll back on failure).
- Persist changes to a real backend or `localStorage` since JSONPlaceholder doesn't save anything.
- Unit tests for the form validation and the `useUsers` hook.
