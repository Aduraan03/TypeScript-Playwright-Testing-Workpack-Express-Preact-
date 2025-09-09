import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginSel } from '../selectors/login.sel';

export class LoginPage extends BasePage {
  async gotoLogin() { await this.goto('/login'); }
  async login(email: string, password: string) {
    await this.gotoLogin();
    await this.page.locator(LoginSel.email).first().fill(email);
    await this.page.locator(LoginSel.password).first().fill(password);
    await this.page.locator(LoginSel.btnLogin).first().click();
    await expect(this.page.locator('body')).toContainText(/projects/i);
  }
  async onLoginScreen(): Promise<boolean> {
    return /\/login(\b|$)/i.test(this.page.url()) ||
           (await this.page.locator(LoginSel.email).count()) > 0;
  }
}
