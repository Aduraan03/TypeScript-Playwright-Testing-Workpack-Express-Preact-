import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { CreateProjectPage } from '../../src/pages/CreateProjectPage';
import { loginIfNeeded } from '../../src/fixtures/auth';

const EMAIL = 'qa_user@example.com';
const PASSWORD = 'P4ssword!';

test('Create Project (P): appears in list', async ({ page }) => {
  const home = new HomePage(page);
  const create = new CreateProjectPage(page);
  const title = `QA Project ${Date.now()}`;

  await home.gotoHome();
  await home.assertHeader();
  await home.openNewProject();

  await loginIfNeeded(page, EMAIL, PASSWORD, '/project/create');
  await create.assertOnCreate();
  await create.fillForm('QA User', title, 'Created by POM tests');
  await create.submit();

  await expect(page.locator('body')).toContainText(/projects/i);
  await home.assertProjectsUI();
  await home.expectProjectInTable(title);
});
