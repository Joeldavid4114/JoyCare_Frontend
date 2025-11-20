<!-- Copilot / AI agent instructions for JoyCare frontend -->
# JoyCare Frontend — Copilot Instructions

Purpose: Quickly orient coding agents to the app structure, important conventions, and actionable patterns so suggestions and edits are safe and productive.

**Quick Start**
- **Run**: `npm start` (development server, default CRA at `http://localhost:3000`).
- **Build**: `npm run build` (production bundle).
- **Test**: `npm test`.

**Big Picture**
- **Single-page React app**: Entry at `src/index.js` -> `AuthProvider` -> `App` (`src/App.js`) which defines client routes.
- **Routing**: Routes are declared in `src/App.js`. Public pages live under `src/pages/*`. Protected pages are wrapped with `ProtectedRoute` or `AdminRoute` (see `src/components/*Route.js`).
- **API surface**: All HTTP requests go through `src/api/axiosConfig.js` which uses `baseURL: http://localhost:8080/api` and attaches the JWT from `localStorage`.

**Authentication & authorization**
- **Storage keys**: JWT is saved under `localStorage.jwt` and the user object under `localStorage.user`.
- **Context**: `src/context/AuthContext.js` exposes `user`, `token`, `isLoggedIn`, `isAdmin`, `login()` and `logout()`.
- **Role handling**: Roles are normalized to uppercase and stripped of `ROLE_` prefixes in `AuthContext` — expect `user.role` values like `ADMIN` or `USER`.
- **Token expiry**: `AuthContext` parses JWT payload (`atob(token.split('.')[1])`) and auto-logs out expired tokens.

**Network & error handling**
- `axiosConfig` attaches `Authorization: Bearer <jwt>` on requests. On 401 responses it clears auth and redirects to `/login`.
- When adding new API calls, use the default `api` instance: `import api from '../api/axiosConfig';` and call `api.get('/path')` / `api.post('/path', body)`.

**Routing & protection patterns (examples)**
- Protected route wrapping (pattern used in `src/App.js`):

  ```jsx
  <Route path="/bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
  ```

- Admin-only pages use `AdminRoute` or check `user.role === 'ADMIN'` in components (see `src/components/AdminRoute.js` and `src/components/Navbar.js`).

**UI & styling**
- Uses Bootstrap 5 and `bootstrap-icons` throughout. Import locations: `src/index.js` and `src/App.js`.
- Component-specific styles are next to components/pages (e.g., `src/components/Navbar.css`, `src/pages/Home.css`).

**Common data-flow examples**
- `Navbar` fetches services on mount from `GET /services/allServices` and handles response shapes flexibly (array or `{ services: [...] }`). See `src/components/Navbar.js`.
- When linking to detail pages use route parameter `/services/:id` (see `ServiceDetails` route and `Navbar` links).

**Conventions and gotchas**
- Persisted auth uses both `localStorage` and `AuthContext`. When changing auth flow update both places.
- Files use ES modules and React 18 APIs (`ReactDOM.createRoot`). Keep changes aligned with CRA conventions (no custom webpack unless ejected).
- Backend base URL is hard-coded to `http://localhost:8080/api`. If you change that, update `src/api/axiosConfig.js` and any environment docs.
- Prefer `api` instance for HTTP calls; avoid creating ad-hoc `fetch` calls which bypass interceptors and global 401 handling.

**When editing**
- For new pages: add file under `src/pages`, export default component, and add a `Route` in `src/App.js`.
- For new protected pages: wrap in `<ProtectedRoute>` or `<AdminRoute>` depending on restriction.
- Use `AuthContext` methods to change login/logout state (avoid direct `localStorage` edits unless intentionally bypassing context).

**Useful file references**
- `src/index.js` — app bootstrap
- `src/App.js` — routes and high-level layout
- `src/context/AuthContext.js` — auth state and helpers
- `src/api/axiosConfig.js` — API client and interceptors
- `src/components/ProtectedRoute.js`, `src/components/AdminRoute.js` — route guards
- `src/components/Navbar.js` — example data fetching + conditional UI

If anything above is unclear or you want more detail on a specific module (state shape, an API contract, or build/deploy notes), tell me which file or flow to expand and I will update this file.
