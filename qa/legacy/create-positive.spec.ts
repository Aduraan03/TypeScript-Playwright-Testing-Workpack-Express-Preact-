import { test, expect, type Page } from '@playwright/test';

/** <<< AJUSTA ESTAS CREDENCIALES A UN USUARIO VÁLIDO >>> */
const EMAIL = 'qa_user@example.com';
const PASSWORD = 'P4ssword!';

/** Selectores simples */
const S = {
  // Home
  projectsHeading: /projects/i,
  newProjectBtn: 'a:has-text("NEW PROJECT"), button:has-text("NEW PROJECT")',

  // Create form (/project/create)
  owner: 'input[name="owner"], input#owner, input[type="text"][id*="owner" i]',
  title: 'input[name="title"], input#title, input[type="text"][id*="title" i]',
  description: 'textarea[name="description"], textarea#description, textarea[id*="description" i]',
  submit: 'button[type="submit"], button:has-text("SUBMIT"), input[type="submit"]',

  // Tabla en Home
  table: 'table',
  colProjectTitle: /project title/i,
};

/** Login directo usando las variables de arriba */
async function login(page: Page) {
  await page.goto('/login');
  await page.locator('input[name="email"], input[type="email"], input#email').first().fill(EMAIL);
  await page.locator('input[name="password"], input[type="password"], input#password').first().fill(PASSWORD);
  await page.locator('button:has-text(/log\\s*in/i), input[type="submit"]').first().click();
  await expect(page.locator('body')).toContainText(S.projectsHeading); // señal de sesión
}

/** Si la app redirige a /login, loguéate y regresa a donde estabas */
async function loginIfRedirectedToLogin(page: Page) {
  if (/\/login(\b|$)/i.test(page.url())) {
    const where = '/project/create';
    await login(page);
    // vuelve a la pantalla de creación si hace falta
    if (!/\/project\/create(\b|$)/i.test(page.url())) {
      await page.goto(where);
    }
  }
}

/** ---------- CASO POSITIVO: crear proyecto y verlo en el listado ---------- */
test('Create Project: positive flow', async ({ page }) => {
  const owner = 'QA User';
  const title = `QA Project ${Date.now()}`;
  const desc = 'Created by Playwright';

  // Ir al home y abrir "NEW PROJECT"
  await page.goto('/');
  await expect(page.locator('body')).toContainText(S.projectsHeading);

  if (await page.locator(S.newProjectBtn).count()) {
    await page.locator(S.newProjectBtn).first().click();
  } else {
    await page.goto('/project/create');
  }

  // Si pide login, úsalo (con las variables)
  await loginIfRedirectedToLogin(page);

  // Llenar formulario y enviar
  await page.locator(S.owner).first().fill(owner);
  await page.locator(S.title).first().fill(title);
  if (await page.locator(S.description).count()) {
    await page.locator(S.description).first().fill(desc);
  }
  await page.locator(S.submit).first().click();

  // Debe volver al listado y aparecer el proyecto
  await expect(page.locator('body')).toContainText(S.projectsHeading);
  await expect(page.getByRole('columnheader', { name: S.colProjectTitle })).toBeVisible();
  await expect(page.locator(S.table)).toContainText(title);
});

/** ---------- CASO NEGATIVO: Title* requerido (vacío) ---------- */
test('Create Project: Title* required (negative)', async ({ page }) => {
  await page.goto('/project/create');

  // Si pide login, úsalo (con las variables)
  await loginIfRedirectedToLogin(page);

  // Deja Title vacío y envía
  await page.locator(S.owner).first().fill('QA User');
  await page.locator(S.title).first().fill(''); // <- requerido vacío
  await page.locator(S.submit).first().click();

  // Debe permanecer en la pantalla de create y mostrar algún error
  await expect(page).toHaveURL(/\/project\/create/i);
  await expect(page.locator('body')).toContainText(/title.*required|required.*title|por favor.*title/i);
});
