# Express and Preact-cli project
# Workpack QA — Playwright (TypeScript)

Automated **UI + API** tests for a small full-stack app built with **Express (Node/TypeScript)** and **Preact (TypeScript)**.

- Frontend (dev): `http://localhost:8080`
- Backend (dev):  `http://localhost:3000`

---

## 1) Selected GitHub Project (and Why)

**Project:** A minimal full-stack sample using **Express** for the API and **Preact** for the UI.

**Why this project?**
- Runs locally with minimal setup.
- Includes both **frontend** (navigation, forms, search, table) and **backend** (auth, projects) → ideal to demonstrate **UI + API** testing.
- Small enough for a short assessment; rich enough to show **test planning**, **automation**, and **bug reporting**.

**Primary user flows covered**
- **Home `/`** — Header “Workpack”, top-right “Projects” / “Login”, title “Projects”, “NEW PROJECT” button, “Search projects”, projects table (`#`, `Project title`, `Owner`, `Date created`, `Date updated`).
- **Create Project `/project/create`** — Fields: **Owner**, **Title\*** (required), **Description**, and **SUBMIT**.
- **Login `/login`** — Fields: **Email\***, **Password\***; buttons **REGISTER** and **LOG IN**.

> Note: In some builds `/api/register` may not exist; `/api/me` may be protected or may return the SPA HTML (fallback).

---

## 2) Repository Structure

.
├─ frontend/ # Preact dev server (:8080)
├─ backend/ # Express API (:3000)
├─ qa/ # Playwright workspace
│ ├─ playwright.config.ts # two projects: "api" and "ui-chromium"
│ ├─ helpers/
│ │ ├─ api.ts # route discovery + ENV overrides (API_LOGIN, API_ME, API_REGISTER)
│ │ └─ paths.ts # common candidates + probe helpers
│ └─ tests/
│ ├─ api/
│ │ ├─ smoke.api.spec.ts
│ │ └─ auth-smoke.simple.spec.ts
│ └─ ui/
│ ├─ smoke.spec.ts
│ ├─ auth-ui.spec.ts
│ ├─ auth-ui-negative.spec.ts
│ ├─ create-positive.spec.ts
│ ├─ create-negative.spec.ts
│ └─ projects-search.spec.ts
└─ README.md

yaml
Copiar código

---

## 3) Prerequisites

- **Node.js for Playwright tests:** **Node 18+** (recommended **Node 20.16.0**).
- **Node.js for running the app:** If your dev toolchain is older (webpack/OpenSSL), use **Node 16.20.2** and set `NODE_OPTIONS=--openssl-legacy-provider` **for the frontend dev server only**.
- **Browsers:** Playwright’s bundled Chromium.

**Windows (PowerShell) with nvm-windows**
```powershell
# Tests use Node 20
nvm use 20.16.0

# App servers may need Node 16 (if legacy OpenSSL is required)
nvm use 16.20.2
macOS/Linux (nvm)

bash
Copiar código
# Tests
nvm use 20

# App (if needed)
nvm use 16
4) Install & Run — Application
Backend (:3000)
powershell
Copiar código
nvm use 16.20.2
cd backend
npm install
npm start
Frontend (:8080)
powershell
Copiar código
nvm use 16.20.2
cd frontend
npm install
# If you hit the OpenSSL+webpack error:
set NODE_OPTIONS=--openssl-legacy-provider
npm run dev
Make sure both servers are running before launching UI tests.

5) Install & Run — Tests (Playwright)
powershell
Copiar código
nvm use 20.16.0
cd qa
npm install
npx playwright install
Run only API tests
powershell
Copiar código
# Optional ENV overrides if your API paths differ:
# $env:API_LOGIN    = '/api/auth/login'
# $env:API_ME       = '/api/auth/me'
# $env:API_REGISTER = '/api/auth/register'

npx playwright test -p api
Run only UI tests (Chromium)
powershell
Copiar código
npx playwright test -p ui-chromium
Run everything
powershell
Copiar código
npx playwright test
Open the Playwright UI runner
powershell
Copiar código
npx playwright test --ui
6) Configuration Highlights
Playwright projects (qa/playwright.config.ts)

api → baseURL: http://localhost:3000

ui-chromium → baseURL: http://localhost:8080, tracing on first retry

API discovery & overrides

Tests try common endpoints (e.g., /api/auth/login, /api/login, /auth/login).

You can pin paths with environment variables:

API_LOGIN (e.g., /api/auth/login)

API_ME (e.g., /api/auth/me)

API_REGISTER (if registration exists)

This avoids changing the backend while making the tests deterministic.

7) How to Run Quickly (Common Commands)
Windows PowerShell (root)

powershell
Copiar código
# App servers (2 terminals)
npm run dev:back   # backend on :3000 (adjust if your command differs)
npm run dev:front  # frontend on :8080 (includes legacy OpenSSL flag if needed)

# Tests
cd qa
npx playwright test -p api
npx playwright test -p ui-chromium
If your root package.json includes helpers like:

json
Copiar código
{
  "scripts": {
    "dev:front": "set NODE_OPTIONS=--openssl-legacy-provider && cd frontend && preact watch frontend --port 8080",
    "dev:back":  "cd backend && ts-node ./bin/server.ts",
    "test:api":  "cd qa && npx playwright test -p api",
    "test:ui":   "cd qa && npx playwright test -p ui-chromium",
    "test:all":  "cd qa && npx playwright test",
    "pw:ui":     "cd qa && npx playwright test --ui"
  }
}
…then you can just call npm run test:api, npm run test:ui, etc.

8) Assumptions & Modifications
App runs locally with backend on :3000 and frontend on :8080.

Some API routes vary by build:

Login: /api/auth/login (preferred), or /api/login, /auth/login, /api/sessions

Me: /api/auth/me, /api/me, /auth/me, /api/users/me

Register: may be missing; if present: /api/auth/register or /api/register

Tests include route discovery and ENV overrides to avoid backend changes.

If /api/me returns 200 text/html (SPA fallback), tests do not enforce JSON checks and treat it as “not an API endpoint”.

UI dev server may require NODE_OPTIONS=--openssl-legacy-provider with Node 16. Playwright tests always use Node 18+.

9) Troubleshooting
Playwright error: “requires Node.js 18 or higher”
→ Use nvm use 20.16.0 to run tests.

Frontend dev error: error:0308010C:digital envelope routines::unsupported
→ Start frontend with Node 16 and NODE_OPTIONS=--openssl-legacy-provider.

API tests return 404 for login/me
→ Set overrides:

powershell
Copiar código
$env:API_LOGIN = '/api/auth/login'
$env:API_ME    = '/api/auth/me'
npx playwright test -p api
UI tests can’t find elements
→ Ensure frontend is running on :8080 and renders the expected UI (“Projects”, “NEW PROJECT”, etc.).

10) License
For internal assessment/demo purposes only. Please do not publish the task details externally.

pgsql
Copiar código

If you want a shorter version (or Spanish version) for a public repo, tell me and I’ll trim/translate it.
::contentReference[oaicite:0]{index=0}
