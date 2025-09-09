import type { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export async function loginIfNeeded(page: Page, email: string, password: string, backTo?: string) {
  const lp = new LoginPage(page);
  if (await lp.onLoginScreen()) {
    await lp.login(email, password);
    if (backTo && !new RegExp(backTo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(page.url())) {
      await page.goto(backTo);
    }
  }
}
