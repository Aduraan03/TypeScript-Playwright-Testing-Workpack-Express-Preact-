import { test, expect, type Page } from '@playwright/test';

/** <<< AJUSTA ESTAS CREDENCIALES SI LA APP EXIGE LOGIN PARA CREAR >>> */
const EMAIL = 'qa_user@example.com';
const PASSWORD = 'P4ssword!';

const S = {
  // Create form (/project/create)
  owner: 'input[name="owner"], input#owner, input[id*="owner" i], input[placeholder*="owner" i]',
  title: 'input[name="title"], input#title, input[id*="title" i], input[placeholder*="title" i]',
  description: 'textarea[name="description"], textarea#description, textarea[id*="description" i], textarea[placeholder*="description" i]',
  submit: 'button[type="submit"], button:has-text("SUBMIT"), input[type="submit"]',
};

async function login(page: Page) {
  await page.goto('/login');
  await page.locator('input[name="email"], input[type="email"], input#email').first().fill(EMAIL);
  await page.locator('input[name="password"], input[type="password"], input#password').first().fill(PASSWORD);
  await page.locator('button:has-text(/log\\s*in/i), input[type="submit"]').first().click();
  await expect(page.locator('body')).toContainText(/projects/i);
}

async function loginIfRedirectedToLogin(page: Page) {
  if (/\/login(\b|$)/i.test(page.url())) {
    await login(page);
    if (!/\/project\/create(\b|$)/i.test(page.url())) await page.goto('/project/create');
  }
}

test('Create Project (negative): Title* vacío debe bloquear el submit', async ({ page }) => {
  await page.goto('/project/create');
  await loginIfRedirectedToLogin(page);

  await page.locator(S.owner).first().fill('QA User');
  await page.locator(S.title).first().fill(''); // requerido vacío
  if (await page.locator(S.description).count()) {
    await page.locator(S.description).first().fill('desc prueba');
  }
  await page.locator(S.submit).first().click();

  await expect(page).toHaveURL(/\/project\/create/i);
  await expect(page.locator('body')).toContainText(/title.*required|required.*title|por favor.*title/i);
});

test('Create Project (negative): Title de 1 carácter debe fallar', async ({ page }) => {
  await page.goto('/project/create');
  await loginIfRedirectedToLogin(page);

  await page.locator(S.owner).first().fill('QA User');
  await page.locator(S.title).first().fill('a'); // demasiado corto
  if (await page.locator(S.description).count()) {
    await page.locator(S.description).first().fill('desc corta');
  }
  await page.locator(S.submit).first().click();

  await expect(page).toHaveURL(/\/project\/create/i);
  await expect(page.locator('body')).toContainText(/short|min|too short|demasiado corto/i);
});
