# IAM Dissertation Web App

This repository contains a full-stack Identity and Access Management (IAM) web application built for an enterprise systems dissertation-style project. It demonstrates secure login, role-based access control, multi-factor authentication, audit logging, and an admin governance console.

## Features

- user registration and login
- JWT-based authentication
- role-based access control with `user` and `admin` roles
- TOTP-based multi-factor authentication
- QR-based MFA enrollment
- audit logging for key security events
- admin dashboard for user management
- admin activation and deactivation of user accounts
- paginated, searchable, filterable admin and audit views
- responsive MUI application shell with sidebar, breadcrumbs, dialogs, and shared cards
- protected frontend routes
- SQLite-backed persistence with SQLAlchemy

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Material UI

### Backend

- FastAPI
- SQLAlchemy
- Pydantic
- Passlib + bcrypt
- python-jose
- pyotp
- qrcode
- SQLite

## High-Level Architecture

```text
React Frontend
    |
    | HTTP/JSON + Bearer Token
    v
FastAPI Backend
    |
    | SQLAlchemy ORM
    v
SQLite Database
```

## Project Structure

```text
IMS_Project/
├─ backend/
│  ├─ app/
│  │  ├─ routers/
│  │  │  ├─ auth_routes.py
│  │  │  ├─ user_routes.py
│  │  │  ├─ admin_routes.py
│  │  │  └─ audit_routes.py
│  │  ├─ auth.py
│  │  ├─ database.py
│  │  ├─ deps.py
│  │  ├─ main.py
│  │  ├─ models.py
│  │  ├─ schemas.py
│  │  └─ seed.py
│  ├─ requirements.txt
│  └─ run.py
├─ frontend/
│  ├─ src/
│  │  ├─ components/
│  │  ├─ context/
│  │  ├─ pages/
│  │  ├─ api.js
│  │  ├─ App.jsx
│  │  ├─ main.jsx
│  │  └─ styles.css
│  ├─ package.json
│  └─ vite.config.js
├─ CODEX.md
└─ README.md
```

## System Modules

### Authentication Module

Handles:

- login
- password hashing
- JWT creation and validation
- authenticated session restoration

Main files:

- `backend/app/auth.py`
- `backend/app/routers/auth_routes.py`
- `frontend/src/context/AuthContext.jsx`
- `frontend/src/api.js`

### Authorization Module

Handles:

- role checks
- protected routes
- admin-only API access

Main files:

- `backend/app/deps.py`
- `backend/app/routers/admin_routes.py`
- `backend/app/routers/audit_routes.py`
- `frontend/src/components/ProtectedRoute.jsx`
- `frontend/src/components/RoleRoute.jsx`

### MFA Module

Handles:

- TOTP secret generation
- QR code generation for authenticator enrollment
- OTP verification
- enforced MFA during login

Main files:

- `backend/app/auth.py`
- `backend/app/routers/auth_routes.py`
- `frontend/src/pages/MfaSetupPage.jsx`

### Audit Module

Handles:

- registration event logging
- login event logging
- MFA event logging
- admin role and status change logging
- audit log retrieval for admins

Main files:

- `backend/app/models.py`
- `backend/app/routers/audit_routes.py`

### User Management Module

Handles:

- registration
- current-user lookup
- admin role updates
- admin account status updates
- admin user listing

Main files:

- `backend/app/models.py`
- `backend/app/schemas.py`
- `backend/app/routers/auth_routes.py`
- `backend/app/routers/admin_routes.py`

### Presentation Module

Handles:

- user-facing pages
- responsive application shell
- shared cards, forms, dialogs, filters, and tables

Main files:

- `frontend/src/App.jsx`
- `frontend/src/components/AppShell.jsx`
- `frontend/src/components/AppDataTable.jsx`
- `frontend/src/components/TableFilters.jsx`
- `frontend/src/pages/*.jsx`

## Detailed Module Responsibilities

### Backend Entry Module

`backend/app/main.py` is the API composition layer. It:

- creates database tables on startup
- configures CORS for the frontend
- registers all routers
- exposes the root health endpoint

### Database Module

`backend/app/database.py` is responsible for:

- creating the SQLAlchemy engine
- creating the session factory
- defining the declarative base
- exposing `get_db()` for request-scoped database access

### Data Model Module

`backend/app/models.py` defines:

#### `User`

Fields:

- `id`
- `full_name`
- `email`
- `password_hash`
- `role`
- `is_active`
- `mfa_enabled`
- `mfa_secret`
- `created_at`

#### `AuditLog`

Fields:

- `id`
- `user_id`
- `action`
- `details`
- `ip_address`
- `timestamp`

Relationship:

- one user can have many audit logs

### Schema Module

`backend/app/schemas.py` defines the API contracts used for input validation and response serialization.

Primary models:

- `UserCreate`
- `UserLogin`
- `TokenResponse`
- `UserOut`
- `MFASetupResponse`
- `MFAVerifyRequest`
- `RoleUpdateRequest`
- `UserStatusUpdateRequest`
- `AuditOut`
- `PaginationMeta`
- `UserListResponse`
- `AuditListResponse`

### Dependency Module

`backend/app/deps.py` contains shared authorization dependencies.

Primary functions:

- `get_current_user()`: validates bearer token and loads the user
- `require_admin()`: enforces admin role access

### Seed Module

`backend/app/seed.py` is the bootstrap utility for local development.

Responsibilities:

- create tables if missing
- create the default admin account if it does not exist

## Backend Architecture

### `database.py`

Defines:

- SQLAlchemy engine
- session factory
- declarative base
- `get_db()` dependency

### `models.py`

Defines database entities:

- `User`
- `AuditLog`

### `schemas.py`

Defines request and response models:

- `UserCreate`
- `UserLogin`
- `TokenResponse`
- `UserOut`
- `MFASetupResponse`
- `MFAVerifyRequest`
- `RoleUpdateRequest`
- `UserStatusUpdateRequest`
- `AuditOut`
- `PaginationMeta`
- `UserListResponse`
- `AuditListResponse`

### `auth.py`

Defines security helpers:

- `hash_password()`
- `verify_password()`
- `create_access_token()`
- `decode_access_token()`
- `generate_mfa_secret()`
- `get_totp()`
- `generate_qr_code_data_url()`

### `deps.py`

Defines shared FastAPI dependencies:

- `get_current_user()`
- `require_admin()`

### Routers

#### `auth_routes.py`

Endpoints:

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `POST /auth/mfa/setup`
- `POST /auth/mfa/verify`

#### `user_routes.py`

Endpoints:

- `GET /users/dashboard`

#### `admin_routes.py`

Endpoints:

- `GET /admin/users`
- `PATCH /admin/users/{user_id}/role`
- `PATCH /admin/users/{user_id}/status`

`GET /admin/users` supports:

- pagination via `page` and `page_size`
- global search via `search`
- filtering via `role`, `is_active`, and `mfa_enabled`

#### `audit_routes.py`

Endpoints:

- `GET /audit/logs`

`GET /audit/logs` supports:

- pagination via `page` and `page_size`
- global search via `search`
- filtering via `action`

## Frontend Architecture

### `api.js`

Creates the Axios client and injects the JWT token into outgoing requests.

### Application Shell

The authenticated UI is built around a shared MUI shell that provides:

- responsive sidebar navigation
- global breadcrumbs
- a shared top bar
- consistent page spacing and layout

Main files:

- `frontend/src/components/AppShell.jsx`
- `frontend/src/components/GlobalBreadcrumbs.jsx`
- `frontend/src/theme.js`

### `AuthContext.jsx`

Tracks:

- current user
- loading state
- login
- logout

### Route Guards

- `ProtectedRoute.jsx`: blocks unauthenticated access
- `RoleRoute.jsx`: blocks users without the required role

### Shared UI Components

- `AppDataTable.jsx`: shared paginated table wrapper
- `TableFilters.jsx`: shared global search and filter toolbar
- `StatCard.jsx`: shared summary card
- `ConfirmDialogContext.jsx`: shared confirmation dialog for admin actions

### Pages

- `LoginPage.jsx`
- `RegisterPage.jsx`
- `DashboardPage.jsx`
- `MfaSetupPage.jsx`
- `AdminPage.jsx`
- `AuditPage.jsx`

## Database Design

### `users`

Stores:

- identity details
- password hash
- role
- MFA state
- created timestamp

### `audit_logs`

Stores:

- user reference
- action name
- details
- IP address
- timestamp

## Request Flow

### Registration

1. Frontend sends registration data to `POST /auth/register`.
2. Backend validates input and hashes the password.
3. User is inserted with role `user`.
4. Audit event is recorded.
5. Frontend redirects user to login.

### Login

1. Frontend submits email and password.
2. Backend verifies the password hash.
3. If MFA is enabled, backend requires a valid OTP code.
4. Backend returns a JWT token and user details.
5. Frontend stores the token in `localStorage`.

### Authenticated Access

1. Frontend loads saved token on startup.
2. `AuthContext` calls `GET /auth/me`.
3. Backend validates the token and returns user data.
4. Frontend unlocks protected routes.

### Admin Access

1. Frontend requests an admin endpoint.
2. Backend resolves the current user from the JWT.
3. Backend checks role using `require_admin()`.
4. Backend applies any pagination, search, or filter parameters.
5. If authorized, data is returned.

## Authentication and Authorization Flow

### Registration Flow

1. User fills the registration form in the frontend.
2. Frontend sends `POST /auth/register`.
3. Backend validates the payload with `UserCreate`.
4. Password is hashed through `auth.py`.
5. User is stored with role `user`.
6. Audit log entry is created with action `REGISTER`.
7. A safe user response is returned.

### Login Flow

1. User submits email and password.
2. Backend verifies credentials against the stored password hash.
3. If MFA is enabled, backend also requires a valid OTP code.
4. Backend creates a JWT token with user identity and role.
5. Audit log entry is created with action `LOGIN`.
6. Frontend stores the token in `localStorage`.
7. Future API requests include the token through the Axios interceptor.

### Session Restoration Flow

1. Application starts in the browser.
2. `AuthContext` checks for a stored token.
3. If a token exists, frontend calls `GET /auth/me`.
4. Backend validates and decodes the token.
5. Backend loads the current user.
6. Frontend stores that user in context state.

## RBAC Model

The system uses role-based access control with two roles:

- `user`
- `admin`

Rules:

- any authenticated user can access the user dashboard
- any authenticated user can configure their own MFA
- only admins can list users
- only admins can update user roles
- only admins can activate or deactivate user accounts
- only admins can view audit logs

Enforcement layers:

- backend is the real security boundary through `require_admin()`
- frontend route guards mirror the rules for navigation and UX

## MFA Model

The system uses TOTP-based MFA.

Flow:

1. Logged-in user requests MFA setup.
2. Backend generates a secret using `pyotp`.
3. Secret is stored in the user record.
4. Backend generates a provisioning URI and QR code.
5. Frontend displays the secret, URI, and QR code for enrollment in an authenticator app.
6. User enters the OTP code from the authenticator app.
7. Backend verifies the OTP code.
8. Backend sets `mfa_enabled = True`.

After activation:

- login requires email, password, and OTP code

## Audit Logging Model

Audit logs capture security-relevant events.

Currently implemented actions:

- `REGISTER`
- `LOGIN`
- `MFA_SETUP_INITIATED`
- `MFA_ENABLED`
- `ROLE_UPDATED`
- `USER_STATUS_UPDATED`

Each entry stores:

- acting user
- action
- details
- client IP address
- timestamp

Audit review is restricted to administrators.

## Security Model

### Authentication

- passwords are hashed before storage
- JWT is used for session access
- bearer token is required for protected endpoints

### Authorization

- backend enforces admin-only access
- inactive users are blocked from login and protected API access
- frontend mirrors access rules for user experience only

### MFA

- TOTP secret is generated per user
- OTP is verified before enabling MFA
- login requires OTP once MFA is active

### Audit Logging

- registration is logged
- login is logged
- audit review is admin-only

## Example Request Lifecycle

### Admin Listing Users

1. Admin logs in and receives a JWT token.
2. Frontend stores the token in `localStorage`.
3. Frontend calls `GET /admin/users`.
4. Axios attaches the bearer token automatically.
5. Backend decodes the token in `get_current_user()`.
6. Backend checks the role in `require_admin()`.
7. Backend applies pagination, search, and active/role/MFA filters.
8. Backend returns `items` plus pagination metadata.
9. Frontend renders the result in the shared admin table.

## Default Admin Account

- email: `admin@example.com`
- password: `Admin@123`

## Setup

## Backend

> **Python version:** this project requires **Python 3.14**. Create the virtual environment with the version locked so the correct interpreter is used regardless of your system default.

```powershell
cd backend
py -3.14 -m venv venv
venv\Scripts\pip.exe install -r requirements.txt
venv\Scripts\python.exe -m app.seed
venv\Scripts\python.exe run.py
```

Backend runs on:

- `http://localhost:8000`

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on:

- `http://localhost:5173`

## Validation Status

The current scaffold was validated in this environment with:

- backend dependency installation
- admin seed execution
- live backend smoke test for register/login/MFA/admin/audit behavior
- live backend smoke test for paginated `/admin/users` and `/audit/logs`
- frontend production build via `npm run build`

## Manual Test Checklist

1. Start the backend and frontend with the commands in the setup section.
2. Open `http://localhost:5173`.
3. Log in as `admin@example.com` with password `Admin@123`.
4. Open `Admin` and verify that role changes and active/inactive status changes work.
5. Verify admin table pagination, search, and filters work.
6. Register a new user and log in with that account.
7. Open `MFA`, generate the QR code, scan it with an authenticator app, and verify the OTP.
8. Log out and log back in with email, password, and the current OTP code.
9. Log back in as admin, deactivate the test user, and confirm that login is denied for that account.
10. Open `Audit`, verify pagination/search/filter behavior, and confirm the new register, login, MFA, role, and status events are present.

## Notes

- the backend dependency versions were adjusted to work correctly on the current local Python `3.14` environment
- the PDF starter had formatting issues that were corrected during implementation
- the shared chat link was not readable from this environment, so the implementation was based on the PDF content
- `README.md` is now the single canonical documentation file for the project

## Next Improvements

Recommended extensions for a stronger production or dissertation version:

- refresh tokens
- password reset
- account lockout policy
- PostgreSQL
- Docker deployment
- broader audit events
- cloud IAM integration with AWS or Azure
