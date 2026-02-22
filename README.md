# Frontend — DurianPay Payment Dashboard

React + TypeScript single-page application built with Vite. Features a protected dashboard with JWT-based authentication, payment table with status filtering, and a summary widget.

---

## Tech Stack

| Library | Purpose |
|---------|---------|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool and dev server |
| Zustand | Global state management |
| React Router v6 | Client-side routing |
| Axios | HTTP client with interceptors |
| CSS Modules | Scoped component styling |
| Vitest + Testing Library | Component testing |

---

## Project Structure

```
frontend/
├── index.html                    # HTML entry point (loads Google Fonts)
├── vite.config.ts                # Vite config — dev proxy, test setup
├── tsconfig.json                 # TypeScript config
├── package.json                  # Dependencies and scripts
├── .env.example                  # Example environment variables
├── Dockerfile                    # Production container (nginx)
├── nginx.conf                    # nginx config for SPA routing + API proxy
└── src/
    ├── main.tsx                  # React app bootstrap
    ├── App.tsx                   # Router setup, protected routes, auth hydration
    ├── index.css                 # Global styles, CSS variables, design tokens
    ├── types/
    │   └── index.ts              # Shared TypeScript interfaces (Payment, User, etc.)
    ├── api/
    │   └── client.ts             # Axios instance — token injection, 401 handling
    ├── store/
    │   ├── auth.ts               # Zustand auth store — user, token, hydrate, logout
    │   └── payments.ts           # Zustand payments store — fetch, filter, summary
    ├── pages/
    │   ├── LoginPage.tsx         # Login form with error handling
    │   ├── LoginPage.module.css
    │   ├── DashboardPage.tsx     # Protected dashboard layout with sidebar
    │   └── DashboardPage.module.css
    ├── components/
    │   ├── SummaryWidget.tsx     # Total / Completed / Processing / Failed stat cards
    │   ├── SummaryWidget.module.css
    │   ├── PaymentTable.tsx      # Payments table with loading and empty states
    │   ├── PaymentTable.module.css
    │   ├── StatusFilter.tsx      # Filter pill buttons (All / Completed / Processing / Failed)
    │   ├── StatusFilter.module.css
    │   ├── StatusBadge.tsx       # Coloured status pill (completed / processing / failed)
    │   └── StatusBadge.module.css
    └── test/
        ├── setup.ts              # Vitest + Testing Library setup
        └── components.test.tsx   # Tests for StatusBadge and StatusFilter
```

---

## Setup

**1. Install dependencies:**

```bash
npm install
```

**2. Copy the environment file:**

```bash
cp .env.example .env
```

**3. Start the dev server:**

```bash
npm run dev
```

Frontend starts at **http://localhost:3000**.

> The backend must be running on port 8080 first. The Vite dev server automatically proxies all `/dashboard/*` requests to `http://localhost:8080` — no CORS issues in development.

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | `` (empty) | Base URL for API calls. Leave empty to use the Vite proxy in development. Set to `http://localhost:8080` if you need to call the backend directly (e.g. in production builds). |

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at http://localhost:3000 |
| `npm run build` | Type-check and build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run component tests with Vitest |
| `npm run lint` | Run ESLint |

---

## Features

### Login Page (`/login`)
- Email and password form
- Shows error message on invalid credentials
- On success: saves JWT token and user info to Zustand store + localStorage
- Redirects to `/dashboard` automatically

### Dashboard Page (`/dashboard`)
- Protected route — redirects to `/login` if not authenticated
- Sidebar with user info (email, role) and logout button
- Loads payments from the API on mount

### Summary Widget
Displays stat cards at the top of the dashboard:
- **Total Payments** — total count currently shown
- **Completed** — count + success rate percentage
- **Processing** — count
- **Failed** — count
- **Total Volume** — sum of all payment amounts in IDR

### Payment Table
Columns: Payment ID · Merchant · Date · Amount · Status

- Shows a spinner while loading
- Shows an empty state when no payments match the filter
- Shows an error state if the API call fails
- Amounts formatted as IDR currency
- Dates formatted as human-readable local time

### Status Filter
Pill buttons to filter the table by payment status:
- All
- Completed
- Processing
- Failed

Clicking a filter calls `GET /dashboard/v1/payments?status=<value>` and updates the table and summary widget.

---

## State Management

Two Zustand stores:

**`store/auth.ts`**
```
user          — logged-in user object (email, role, token)
isAuthenticated — boolean
setUser()     — saves user + token to state and localStorage
logout()      — clears state and localStorage
hydrate()     — restores state from localStorage on page load
```

**`store/payments.ts`**
```
payments      — array of Payment objects
loading       — boolean
error         — error message string or null
filter        — current status filter value
setFilter()   — updates filter and re-fetches from API
load()        — fetches payments from API
summary()     — computed totals derived from current payments array
```

---

## Authentication Flow

1. User submits the login form
2. `POST /dashboard/v1/auth/login` returns a JWT token
3. Token is stored in `localStorage` as `dp_token` and user info as `dp_user`
4. Every subsequent API request includes `Authorization: Bearer <token>` (injected by Axios interceptor)
5. On a `401` response, the Axios interceptor clears localStorage and redirects to `/login`
6. On page reload, `hydrate()` restores the session from localStorage so the user stays logged in

---

## Running Tests

```bash
npm run test
```

Test coverage:
- `StatusBadge` — renders correct text for each status
- `StatusFilter` — renders all options, calls `onChange` with correct value on click

---

## Production Build

```bash
npm run build
```

Output goes to `dist/`. Serve it with any static file host (nginx, Vercel, S3, etc.).

When deploying, set `VITE_API_BASE_URL` to your backend URL:
```env
VITE_API_BASE_URL=https://your-api-domain.com
```

---

## Docker

Build and run with nginx:

```bash
docker build -t durianpay-frontend .
docker run -p 3000:80 durianpay-frontend
```

The included `nginx.conf` handles:
- SPA routing (all routes serve `index.html`)
- API proxy (`/dashboard/*` → backend service)