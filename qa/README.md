# Refactored Playwright QA (POM)

This package contains a Page Object Model structure for your Workpack app tests.

## Structure
- `src/selectors/` – centralized selectors
- `src/pages/` – Page Objects
- `src/fixtures/` – helpers (e.g. loginIfNeeded)
- `tests/` – POM tests
- `tests/legacy/` – your original tests (copied from qa.zip)

## Quick start
```bash
npm install
npx playwright install
npx playwright test --ui
```

## Notes
- Update `EMAIL` / `PASSWORD` inside tests if your app requires login to create projects.
- Base URL defaults to `http://localhost:3000` (change in `playwright.config.ts` if needed).
- Tweak selectors in `src/selectors/*.ts` to match your DOM exactly.
