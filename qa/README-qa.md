# QA subproject (Playwright + TypeScript)

This `qa/` subproject lets you run E2E/UI and API tests against the `express-preact` app without touching the app's dependencies.

- **Node for app:** 16.20.2 (via nvm-windows)
- **Node for tests:** 20.x LTS (via nvm-windows)

## 1) Requirements
- nvm-windows installed.
- App running locally:
  - Backend: `npm run start` at `C:/proyectos/express-preact` (`http://localhost:3000`, serves `/api`).
  - Frontend: `npm run dev` at `C:/proyectos/express-preact` (`http://localhost:8080`).

## 2) Install QA dependencies
```powershell
# Terminal C (Node 20)
nvm use 20.16.0
cd C:\proyectos\express-preact\qa
npm install
npx playwright install
```

## 3) Run tests
```powershell
npx playwright test        # run all
npx playwright test --ui   # UI mode
npx playwright show-report # open HTML report
```

## 4) Configuration
- `playwright.config.ts` uses `baseURL = http://localhost:3000` (backend redirects `/` to `:8080` in dev).
- UI tests rely on accessible selectors (`getByRole`, `getByLabel`) to be resilient.
- API tests use `request.newContext({ baseURL: baseURL + '/api' })`.

## 5) Selected GitHub project & assumptions
- **Selected project:** `express-preact` (Express backend + Preact frontend + Prisma/SQLite), TypeScript.
- **Why:** full-stack, quick local setup (SQLite + seed), includes auth and protected screens to demonstrate meaningful UI + API testing within the time constraints.
- **Assumptions/Adjustments:**
  - Auth endpoints under `/api/auth` (`/register`, `/login`), and a protected endpoint `/api/me`.
  - Frontend renders Register/Login links or supports direct navigation to `/register` and `/login`.
  - If your project uses different paths or labels, update tests accordingly.

## 6) Structure
```
qa/
  ├─ helpers/
  │   └─ api.ts
  ├─ tests/
  │   ├─ auth-api.spec.ts
  │   ├─ auth-ui.spec.ts
  │   ├─ auth-ui-negative.spec.ts
  │   ├─ api-negative.spec.ts
  │   └─ protected-routes.spec.ts
  ├─ package.json
  ├─ playwright.config.ts
  └─ tsconfig.json
```
