import { test, expect } from '@playwright/test';
import { CreateProjectPage } from '../../src/pages/CreateProjectPage';
import { loginIfNeeded } from '../../src/fixtures/auth';

const EMAIL = 'qa_user@example.com';
const PASSWORD = 'P4ssword!';

test('Create Project (N): Title* required', async ({ page }) => {
  const create = new CreateProjectPage(page);
  await create.gotoCreate();
  await loginIfNeeded(page, EMAIL, PASSWORD, '/project/create');
  await create.assertOnCreate();

  await create.fillForm('QA User', '', 'desc');
  await create.submit();

  await create.assertOnCreate();
  await expect(page.locator('body')).toContainText(/title.*required|required.*title|please.*title|campo.*obligatorio/i);
});
