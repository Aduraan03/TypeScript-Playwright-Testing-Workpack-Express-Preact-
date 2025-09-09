import { test, expect, type Page } from '@playwright/test';

/** <<< AJUSTA ESTAS CREDENCIALES SI LA APP EXIGE LOGIN PARA CREAR >>> */
const EMAIL = 'qa_user@example.com';
const PASSWORD = 'P4ssword!';

const S = {
  // Home
  projectsHeading: /projects/i,
  newProjectBtn: 'a:has-text(/NEW\\s+p?ROJECT/i), button:has-text(/NEW\\s+p?ROJECT/i)',

  // Create form
  owner: 'input[name="owner"], input#owner, input[id*="owner" i], input[placeholder*="owner" i]',
  title: 'input[name="title"], input#title, input[id*="title" i], input[placeholder*="title" i]',
  description: 'textarea[name="description"], textarea#description, textarea[id*="description" i], textarea[placeholder*="description" i]',
  submit: 'button[type="submit"], button:has-text("SUBMIT"), input[type="submit"]',

  // Search UI
  searchInput: 'input[placeholder*="search projects" i], input[type="search"]',
  searchBtn: 'button:has-text(/search/i), button:has-text(/🔍/), [role="button"]:has-text(/search|🔍/i)',

  table: 'table',
};

async function login(page: Page) {
  await page.goto('/login');
  await page.locator('input[name="email"], input[type="email"], input#email').first().fill(EMAIL);
  await page.locator('input[name="password"], input[type="password"], input#password').first().fill(PASSWORD);
  await page.locator('button:has-text(/log\\s*in/i), input[type="submit"]').first().click();
  await expect(page.locator('body')).toContainText(S.projectsHeading);
}

async function loginIfRedirectedToLogin(page: Page) {
  if (/\/login(\b|$)/i.test(page.url())) {
    await login(page);
  }
}

async function createProjectViaUI(page: Page, title: string) {
  await page.goto('/');
  await expect(page.locator('body')).toContainText(S.projectsHeading);

  if (await page.locator(S.newProjectBtn).count()) {
    await page.locator(S.newProjectBtn).first().click();
  } else {
    await page.goto('/project/create');
  }
  await loginIfRedirectedToLogin(page);

  await page.locator(S.owner).first().fill('QA User');
  await page.locator(S.title).first().fill(title);
  if (await page.locator(S.description).count()) {
    await page.locator(S.description).first().fill('desc for search test');
  }
  await page.locator(S.submit).first().click();

  await expect(page.locator('body')).toContainText(S.projectsHeading);
}

test('Projects search encuentra el proyecto recién creado', async ({ page }) => {
  const uniqueTitle = `E2E Search ${Date.now()}`;
  await createProjectViaUI(page, uniqueTitle);

  const term = uniqueTitle.split(' ').slice(0, 2).join(' '); // ej. "E2E Search"
  const search = page.locator(S.searchInput).first();
  await search.fill(term);

  if (await page.locator(S.searchBtn).count()) {
    await page.locator(S.searchBtn).first().click();
  } else {
    await search.press('Enter');
  }

  await expect(page.locator(S.table)).toContainText(uniqueTitle);
});
