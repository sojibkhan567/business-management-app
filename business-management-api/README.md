# Business Management System API

Multi-tenant HR & Organization Management backend — Express.js + Mongoose + Cloudinary + Nodemailer.
Written with ES Modules (`import`/`export`), feature-based modular structure.

## Setup

```bash
npm install
cp .env.example .env   # fill in your real values
npm run dev             # nodemon, auto-restarts on change
```

## Auth Module (built so far)

Base path: `/api/v1/auth`

| Method | Endpoint | Auth required | Description |
|---|---|---|---|
| POST | `/register-organization` | Public | Admin signs up: creates a new Organization (status: `pending`) + its Admin user in one call |
| POST | `/login` | Public | Single login for everyone — auto-detects Super Admin vs. tenant user by email, no role hint needed |
| GET | `/me` | Cookie (any role) | Returns the current user's `role` + `organization.status` — call this on every app load to pick the dashboard |
| POST | `/refresh-token` | Cookie (refresh) | Issues a new access token using the refresh token cookie |
| POST | `/logout` | — | Clears auth cookies |
| POST | `/forgot-password` | Public | Sends a password reset email (tenant users only) |
| POST | `/reset-password` | Public | Resets password using the emailed token |

### The org creation → approval flow
1. **Admin registers** via `POST /auth/register-organization` → creates `Organization(status: 'pending')` + the Admin's `User` account together.
2. **Admin can log in immediately** (`POST /auth/login` → `GET /auth/me`) — the response includes `organization.status: "pending"`. Your Next.js app should check this and render a **"Awaiting Approval"** screen instead of the real dashboard.
3. **Super Admin approves** the org (via the Organization module, built next) → status flips to `approved`.
4. Admin's next `GET /auth/me` call reflects `approved` → frontend now renders the real Admin dashboard, and the Admin can start adding Managers/Employees.
5. Managers/Employees created afterward only ever see `organization.status: "approved"` since their org already passed approval by the time they're added.

**Important:** login itself never blocks on org status — only real business-data routes do, via the `requireApprovedOrg` middleware (`middlewares/orgStatus.middleware.js`), which you attach to attendance/leave/payroll routes once those modules exist. This is what lets the pending-approval screen work at all — if login were blocked outright, the Admin could never even see *why* they're stuck.

### Role-based dashboard routing (frontend)
Every `/login` and `/me` response returns the same shape:
```json
{
  "user": {
    "role": "admin",            // "super_admin" | "admin" | "manager" | "employee"
    "id": "...",
    "name": "...",
    "email": "...",
    "status": "active",
    "organization": {            // null only for super_admin
      "id": "...",
      "name": "Acme Inc",
      "slug": "acme-inc-f3a9c1",
      "status": "pending"        // "pending" | "approved" | "suspended" | "rejected"
    }
  }
}
```
In Next.js, call `GET /auth/me` in a root layout/server component (or on app mount) and route purely off `user.role` + `user.organization?.status` — no separate "which dashboard" logic needed server-side.

### One User model, four roles
`super_admin`, `admin`, `manager`, and `employee` all live in the single `User` collection (`role` field) — there's no separate Super Admin model. `organization` is `null` only for `super_admin`; it's required for the other three roles. `email` is **globally unique** across every role (not just per-organization), since login looks a user up by email alone with no org context — this is also why the same email can't be reused for an employee account in a different organization.

### Creating the first Super Admin
There's no public signup route for Super Admin (by design — it's a platform-owner account, not self-serve). Seed it directly as a `User` document via CLI:
```bash
npm run seed:super-admin -- "Jane Doe" jane@platform.com "StrongPass123!"
```

### How token security works
- On login, the server signs a short-lived **access token** (15 min) and a longer-lived **refresh token** (7 days), both set as **httpOnly cookies** — never exposed to client-side JS, so XSS can't steal them.
- The JWT payload carries `{ id, role, organizationId }`, which `verifyToken` middleware decodes into `req.user` on every protected request.
- `requireRole(['admin','manager'])` middleware (in `middlewares/role.middleware.js`) restricts routes by role; business logic inside each service further scopes data by `organizationId` and, for managers, by `manager_id`.

### Next.js integration reminder
Every request from your Next.js frontend must include:
```js
fetch('http://localhost:5000/api/v1/...', { credentials: 'include' })
```
and `CLIENT_URL` in `.env` must exactly match your frontend's origin (CORS `credentials: true` requires an exact origin, not `*`).

## Scope of this delivery

This build is **Authentication only**, by request — every other module is being added step by step in later steps rather than all at once.

Included:
- `auth` module (full — see above)
- `User` and `Organization` **models only** (Auth needs both to look up and authenticate users; no business routes for them yet)
- Shared infra: middlewares (`verifyToken`, `requireRole`, `requireApprovedOrg`, `validate`, error handler), utils (JWT helpers, `ApiError`, `ApiResponse`, `asyncHandler`), config (DB, Cloudinary, Nodemailer), and the Super Admin seed script

Not included yet (will come back to these one at a time):
- **User module** (Admin creates employees as `role: 'employee'`, promotes to `manager` via a separate `PATCH /:id/role` endpoint restricted to Admin only, assigns which manager an employee reports to, deactivates users) — fully designed already; just needs its routes/controller/service re-added when you're ready for that step
- `organization` module (Super Admin approve/reject/suspend)
- `department` module
- `attendance`, `leave`, `payroll`, `paymentRequest`, `activityLog`, `notification` modules
- Cloudinary upload wiring for profile photos

Say which module to build next when you're ready.
