import { test, expect } from '../src/fixtures/test.fixture';
import { users } from '../src/test-data/users';

test.describe('Login validation', () => {
  test('@smoke invalid credentials display an error without navigating', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.signIn(users.invalid.username, users.invalid.password);

    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service',
    );
    await loginPage.expectLoginFormVisible();
  });

  test('@regression locked-out user cannot sign in', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.signIn(users.lockedOut.username, users.lockedOut.password);

    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
  });
});
