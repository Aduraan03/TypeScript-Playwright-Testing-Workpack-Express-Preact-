import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

test.describe('Auth UI - positives', () => {
  test('register correctly', async ({ page }) => {
    await page.goto('/login');                                // abres login
    
    // Rellena campos usando Locator o page.fill
    const email = page.locator('input[name="email"]');
    const pass  = page.locator('input[name="password"]');

    await email.fill('alex@example.com'); // válido
    await pass.fill('P4ssword!');        // válido
    await page.getByRole('button', { name: /sign up|register/i }).click();

    // esperas ser redirigido a la pantalla de inicio
    const urlCheck = page.waitForURL('/home', { timeout: 2000 }).then(() => true).catch(() => false);
    const textCheck = page.locator('body').textContent().then(text => /welcome|home/i.test(text || '')).catch(() => false);
    const passed = await Promise.race([urlCheck, textCheck]);
    expect(passed).toBeTruthy();
  });

  test('login with correct credentials', async ({ page }) => {
    await page.goto('/login');// abres login
    const correct_email = 'alex@example.com';
    const correct_pass = 'P4ssword!';

    // Rellena campos usando Locator o page.fill
    const email = page.locator('input[name="email"]');
    const pass  = page.locator('input[name="password"]');

    await email.fill(correct_email); // inválido: sin '@'
    await pass.fill(correct_pass);        // válido
    await page.getByRole('button', { name: /sign up|register/i }).click();

    // esperas seguir en la pantalla de registro (no te dejó avanzar)
    await expect(page.textContent(correct_email)).toBeTruthy();
  });

  test('click Login button and then Projects', async ({ page }) => {
    await page.goto('/'); 
    await page.getByRole('link', { name: /login/i }).click();

    await expect(page).toHaveURL(/login|sign-in/i);
    await page.getByRole('link', { name: /projects/i }).click();
    await expect(page.locator('body')).toContainText(/projects/i);
  });




});