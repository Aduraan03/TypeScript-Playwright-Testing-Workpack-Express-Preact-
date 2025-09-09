import { test, expect } from '@playwright/test';

test.describe('Protected routes', () => {
  const protectedPaths = ['/profile', '/profile/view', '/project/create', '/project/view'];

  for (const path of protectedPaths) {
    test(`redirects to login when not authenticated: ${path}`, async ({ page }) => {
      await page.goto(path);
      const atLogin = /login|sign-in/i.test(await page.url()) ||
                      (await page.getByRole('button', { name: /login|sign in/i }).count()) > 0;
      expect(atLogin).toBeTruthy();
    });
  }
});
