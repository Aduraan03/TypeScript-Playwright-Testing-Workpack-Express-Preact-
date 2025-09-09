import type { Page, Locator } from '@playwright/test';
export class BasePage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }
  locator(selector: string): Locator { return this.page.locator(selector); }
  async goto(path: string) { await this.page.goto(path); }
}
