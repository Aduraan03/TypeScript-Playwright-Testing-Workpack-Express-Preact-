import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { HomeSel } from '../selectors/home.sel';
import { CommonSel } from '../selectors/common.sel';

export class HomePage extends BasePage {
  async gotoHome() { await this.goto('/'); }
  async openNewProject() {
    const btn = this.page.locator(HomeSel.btnNewProject).first();
    if (await btn.count()) await btn.click();
    else await this.goto('/project/create');
  }
  async assertHeader() {
    await expect(this.page.locator(CommonSel.headerBrand)).toBeVisible();
    await expect(this.page.locator(CommonSel.btnProjects)).toBeVisible();
    await expect(this.page.locator(CommonSel.btnLogin)).toBeVisible();
  }
  async assertProjectsUI() {
    await expect(this.page.locator(HomeSel.headingProjects)).toBeVisible();
    await expect(this.page.getByRole('columnheader', { name: HomeSel.colNumber.name })).toBeVisible();
    await expect(this.page.getByRole('columnheader', { name: HomeSel.colTitle.name })).toBeVisible();
    await expect(this.page.getByRole('columnheader', { name: HomeSel.colOwner.name })).toBeVisible();
    await expect(this.page.getByRole('columnheader', { name: HomeSel.colCreated.name })).toBeVisible();
    await expect(this.page.getByRole('columnheader', { name: HomeSel.colUpdated.name })).toBeVisible();
  }
  async searchProjects(term: string) {
    const input = this.page.locator(HomeSel.inputSearch).first();
    await input.fill(term);
    const btn = this.page.locator(HomeSel.btnSearch).first();
    if (await btn.count()) await btn.click();
    else await input.press('Enter');
  }
  async expectProjectInTable(title: string) {
    await expect(this.page.locator(HomeSel.table)).toContainText(title);
  }
}
