import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProjectSel } from '../selectors/project.sel';

export class CreateProjectPage extends BasePage {
  async gotoCreate() { await this.goto('/project/create'); }
  async fillForm(owner: string, title: string, description?: string) {
    await this.page.locator(ProjectSel.owner).first().fill(owner);
    await this.page.locator(ProjectSel.title).first().fill(title);
    if (description !== undefined) {
      const d = this.page.locator(ProjectSel.description).first();
      if (await d.count()) await d.fill(description);
    }
  }
  async submit() { await this.page.locator(ProjectSel.btnSubmit).first().click(); }
  async assertOnCreate() {
    await expect(this.page).toHaveURL(/\/project\/create/i);
    await expect(this.page.locator(ProjectSel.headingCreate)).toBeVisible();
  }
}
