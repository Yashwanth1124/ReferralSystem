# Go Business — Referral Dashboard

A secure, responsive referral management system for Go Business. Users sign in,
view overview metrics and service summaries, share their referral link/code, and
search, sort, and paginate their referrals — with a dedicated detail page per
referral.

Built with **React + Vite + React Router**, authenticated with a JWT stored in a
cookie.

## Features

- **Authentication** — email/password sign-in against a secure endpoint; the JWT
  is stored in a `jwt_token` cookie and sent as `Authorization: Bearer <token>`
  on every subsequent request.
- **Protected routing** — `/` and `/referral/:id` require the cookie; missing
  token redirects to `/login`. Authenticated users on `/login` are sent to `/`.
  The 404 route is reachable without a token.
- **Overview** — every metric from the API rendered with its label and value.
- **Service summary** — Service, Your Referrals, Active Referrals, Total Ref.
  Earnings.
- **Share referral** — read-only link and code, each with a Copy button.
- **All referrals table** — server-driven search (by name or service) and sort
  (newest/oldest first), with **client-side pagination at 10 rows per page**.
- **Referral detail** — deep-linkable `/referral/:id`, with a graceful
  "Referral not found" fallback.
- **404 page** — clean Not Found with a Back to dashboard link.
- **Accessibility** — labelled inputs, landmark regions, `role="alert"` error
  regions, keyboard-activatable table rows.

## Tech stack

- React 18, React Router 7
- Vite 8 (`@vitejs/plugin-react`)
- axios (HTTP), js-cookie (token storage), react-icons (metric icons)

## Project structure

```
src/
  main.jsx               # renders <App /> only (no router here)
  App.jsx                # <BrowserRouter> wrapping all <Routes>
  index.css              # styles
  api/client.js          # auth + referrals API, token cookie helpers
  utils/format.js        # date (YYYY/MM/DD) and USD profit formatting
  components/
    ProtectedRoute.jsx   # cookie gate -> redirects to /login
    Navbar.jsx           # brand, Home, Log out
    Footer.jsx           # brand, nav links, copyright
    Overview.jsx         # metric cards
    ServiceSummary.jsx   # service summary grid
    ShareReferral.jsx    # link/code with Copy buttons
    ReferralsTable.jsx   # search, sort, table, client-side pagination
  pages/
    Login.jsx
    Dashboard.jsx
    ReferralDetail.jsx
    NotFound.jsx
```

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Test credentials

```
Email:    admin@example.com
Password: admin123
```

## API

All requests use the same gateway base URL.

| Purpose            | Request                                  |
| ------------------ | ---------------------------------------- |
| Sign in            | `POST /api/auth/signin`                  |
| Full list          | `GET /api/referrals`                     |
| Search             | `GET /api/referrals?search=<term>`       |
| Sort               | `GET /api/referrals?sort=asc|desc`       |
| Single referral    | `GET /api/referrals?id=<id>`             |

The token is read from `data.token` on sign-in and reused from the `jwt_token`
cookie for every referrals request. The API returns the full matching set;
pagination (10 rows/page) is applied on the client.

## Deployment (Vercel)

This is a static Vite SPA. `vercel.json` rewrites all paths to `index.html` so
client-side routes (`/referral/:id`, deep links) work on refresh.

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

See the deploy steps below / in the submission notes.
