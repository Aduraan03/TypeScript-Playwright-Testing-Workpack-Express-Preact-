# Test Plan – Express + Preact (TypeScript) – QA Assessment

**Selected application:** `express-preact` (Express backend + Preact frontend + Prisma/SQLite).  
**Why this project:** full-stack TypeScript, quick local setup (SQLite + seed), and includes auth + protected views—ideal to demonstrate UI and API automation without spending most of the time on environment setup.

---

## 1. Scope & Objectives
**Objective:** Validate critical authentication and protected navigation flows across frontend and backend:
- User registration and login.
- Access control for protected routes (e.g., profile, projects).
- Negative validations (invalid credentials, unauthenticated access).
- Basic site sanity (home smoke).
- Auth API behavior (status codes, payloads).

**Out of scope (due to time):**
- Deep security testing (CSRF/XSS) beyond basic checks.
- Performance/stress/endurance testing.
- Full WCAG accessibility audit (we use accessible selectors in tests).

---

## 2. Test Approach (Manual vs Automated)
- **Automated (priority)** using **Playwright + TypeScript** for repeatable, business-critical, regression-prone flows (auth, protected routes, API auth).
- **Manual** exploratory to find UI/UX issues (error messages, layout, 404, edge cases).

**Automation criteria:** high-impact flows (blocking business) and frequent negative paths.

---

## 3. Test Environment
- **OS:** Windows 10/11
- **Node (app):** 16.20.2 (nvm-windows)
- **Node (tests):** 20.16.x (nvm-windows)
- **DB:** SQLite (Prisma), created via `db push` + `db seed`
- **URLs:**
  - Backend: `http://localhost:3000` (serves `/api`, redirects `/` to frontend in dev)
  - Frontend: `http://localhost:8080`
- **Tools:** Playwright (latest), Git, PowerShell.

---

## 4. Critical Test Cases (UI + API) – at least 10
(P = Positive, N = Negative, **Pri** = Priority H/M/L)

1. **P/UI – Successful registration** (Pri: H)  
   Given valid email & password → user is registered and sees signed-in state/landing.
2. **N/UI – Registration with invalid email** (Pri: M)  
   Invalid email format → rejected and remains on registration (visible validation).
3. **N/UI – Registration with existing email** (Pri: H)  
   Attempt to register with existing email → error; no duplicate account.
4. **P/UI – Successful login** (Pri: H)  
   Valid credentials → session established and navigates to home/dashboard.
5. **N/UI – Login with wrong password** (Pri: H)  
   Error message visible; remains on login.
6. **P/UI – Logout** (Pri: M)  
   Sign out → back to unauthenticated state.
7. **N/UI – Access protected route without session** (Pri: H)  
   Navigate to `/profile` (or similar) → redirect to login.
8. **P/API – `/api/auth/register` returns 2xx** (Pri: H)  
   Create user via API → status < 400; expected payload returned.
9. **P/API – `/api/auth/login` returns 200 + token/cookie** (Pri: H)  
   Login via API → ok; credentials/state usable for protected endpoints.
10. **N/API – `/api/auth/login` with invalid credentials** (Pri: H)  
    Returns 4xx (401/400); no session granted.
11. **N/API – `/api/me` without token** (Pri: H)  
    Returns 401/403.
12. **P/UI – 404 page** (Pri: L)  
    Non-existing route → 404 view.

> If the project exposes CRUD (projects/tasks), add create/edit/delete (P) and validation/permission checks (N).

---

## 5. Prioritization & Risks
**High:** Authentication (register/login), protected routes, auth API.  
**Medium:** Logout, UI state post-auth, error messaging.  
**Low:** 404 page, static content.

**Risks & Mitigations:**
- **Node/Webpack compatibility:** frontend build prefers Node 16 (OpenSSL 3 in Node 18 breaks build without flag).  
  *Mitigation:* run app on Node 16 and tests on Node 20 (nvm).
- **Unique data:** repeated registrations can clash.  
  *Mitigation:* timestamp-based unique emails.
- **UI flakiness:** variable timing.  
  *Mitigation:* robust selectors, sensible timeouts, `trace: on-first-retry`.
- **Path/state ambiguity:** differences between assumed and actual routes/labels.  
  *Mitigation:* use generic asserts first; refine after UI/Network inspection.

---

## 6. Defect Reporting Procedure
1. **Title** (concise, action-oriented).  
2. **Severity** (Blocker/Critical/Major/Minor/Trivial) & **Priority** (P1–P4).  
3. **Environment** (commit, Node, OS, browser, DB).  
4. **Preconditions** (user/seed).  
5. **Steps to Reproduce** (numbered).  
6. **Expected vs Actual** behavior.  
7. **Evidence** (screenshot, video, `trace.zip`, logs, API payloads).  
8. **Notes / Suggested Fix** (optional).  
9. **Owner / Tags** (frontend/backend/auth, etc.).

---

## 7. Selected GitHub Project & Justification
- **Repo:** `express-preact` (Express + Preact + Prisma/SQLite).
- **Justification:** Meets full-stack requirement, runs locally with minimal effort, provides auth & protected screens adequate to design and automate meaningful tests within the assessment timebox.

---

## 8. Deliverables
- **Automation:** `qa/` with Playwright (TS), positive & negative auth and protected route tests, config, and HTML report.
- **Documentation:** this Test Plan + QA README (setup & run).
- **Bugs:** reports using the template in `docs/BugReports.md`.
