import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

test.describe('Auth UI - negatives', () => {
  test('register with invalid email', async ({ page }) => {
    await page.goto('/login');                                // abres login
    
    // Rellena campos usando Locator o page.fill
    const email = page.locator('input[name="email"]');
    const pass  = page.locator('input[name="password"]');

    await email.fill('alexexample.com'); // inválido: sin '@'
    await pass.fill('P4ssword!');        // válido
    await page.getByRole('button', { name: /sign up|register/i }).click();

    // esperas seguir en la pantalla de registro (no te dejó avanzar)
    await expect(page).toHaveURL('/login');
    await expect(page.locator('body')).toContainText(/invalid|email|correo/i);
  });

  test('login with wrong password', async ({ page }) => {
    await page.goto('/login');                                // abres login
    
    // Rellena campos usando Locator o page.fill
    const email = page.locator('input[name="email"]');
    const pass  = page.locator('input[name="password"]');

    await email.fill('alex@example.com'); // inválido: sin '@'
    await pass.fill('p');        // válido
    await page.getByRole('button', { name: /sign up|register/i }).click();

    // esperas seguir en la pantalla de registro (no te dejó avanzar)
    await expect(page).toHaveURL('/login');
    await expect(page.locator('body')).toContainText(/invalid|password|correo/i);
  });

  test('login with no password', async ({ page }) => {
    await page.goto('/login');                                // abres login
    
    // Rellena campos usando Locator o page.fill
    const email = page.locator('input[name="email"]');
    const pass  = page.locator('input[name="password"]');

    await email.fill('alex@example.com'); // valido
    await pass.fill('');        // password vacío'
    await page.getByRole('button', { name: /sign up|register/i }).click();

    // esperas seguir en la pantalla de registro (no te dejó avanzar)
    await expect(page).toHaveURL('/login');
    await expect(page.locator('body')).toContainText(/invalid|password|correo/i);
  });

  test('login with no email', async ({ page }) => {
    await page.goto('/login');                                // abres login
    
    // Rellena campos usando Locator o page.fill
    const email = page.locator('input[name="email"]');
    const pass  = page.locator('input[name="password"]');

    await email.fill(''); // si email vacío
    await pass.fill('P4ssword!');        // válido
    await page.getByRole('button', { name: /sign up|register/i }).click();

    // esperas seguir en la pantalla de registro (no te dejó avanzar)
    await expect(page).toHaveURL('/login');
    await expect(page.locator('body')).toContainText(/invalid|email|correo/i);
  });




});