import { test } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { CreateProjectPage } from '../../src/pages/CreateProjectPage';
import { loginIfNeeded } from '../../src/fixtures/auth';

const EMAIL = 'qa_user@example.com';
const PASSWORD = 'P4ssword!';

test('Projects search finds the created project', async ({ page }) => {
  const home = new HomePage(page);
  const create = new CreateProjectPage(page);
  const uniqueTitle = `E2E Search ${Date.now()}`;

  await home.gotoHome();
  await home.openNewProject();
  await loginIfNeeded(page, EMAIL, PASSWORD, '/project/create');
  await create.fillForm('QA User', uniqueTitle, 'search flow');
  await create.submit();

  // Search partial term
  const term = uniqueTitle.split(' ').slice(0, 2).join(' ');
  await home.searchProjects(term);
  await home.expectProjectInTable(uniqueTitle);
});
