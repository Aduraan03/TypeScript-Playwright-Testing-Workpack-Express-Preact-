import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

test.describe('Auth UI - positives', () => {
  test('register correctly', async ({ page }) => {
    await page.goto('/login');                                // abres login
    
    // Rellena campos usando Locator o page.fill
    const email = page.locator('input[name="email"]');
    const pass  = page.locator('input[name="password"]');
    const email_filled = 'ale2@example.com';
    const pass_filled = 'P4ssword2!';

    await email.fill(email_filled); // válido
    await pass.fill(pass_filled);        // válido
    await page.getByRole('button', { name: /sign up|register/i }).click();

    // Ver que la URL sea http://localhost:3000/profile
    await expect(page).toHaveURL(/\/profile$/);
    // Ver que la página contenga el texto "Welcome" o "Profile"
    await expect(page.locator('body')).toContainText(/welcome|profile/i);
  });

  test('login with correct credentials', async ({ page }) => {
    await page.goto('/login');// abres login
    

    // Rellena campos usando Locator o page.fill
    const email = page.locator('input[name="email"]');
    const pass  = page.locator('input[name="password"]');
    const email_filled = 'prueb@mail.com';
    const pass_filled = '@A12345678';

    await email.fill(email_filled); // válido
    await pass.fill(pass_filled);        // válido
    await page.getByRole('button', { name: 'LOG IN' }).click();

    // esperas seguir en la pantalla de registro (no te dejó avanzar)
    // Ver que la URL sea http://localhost:3000/profile
    await expect(page).toHaveURL(/\/profile$/);
  });

  test('click Login button and then Projects', async ({ page }) => {
    await page.goto('/'); 
    await page.getByRole('link', { name: /login/i }).click();

    await expect(page).toHaveURL(/login|sign-in/i);
    await page.getByRole('link', { name: /projects/i }).click();
    await expect(page.locator('body')).toContainText(/projects/i);
  });




});