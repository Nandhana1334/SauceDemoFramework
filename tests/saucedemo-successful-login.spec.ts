import { test, expect } from '../src/fixtures/test.fixture';
import { users } from '../src/test-data/users';

test.describe('Login', () => {
  test('@smoke successful login opens the inventory catalog', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.open();
    await loginPage.expectLoginFormVisible();
    await loginPage.signIn(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.productItems).toHaveCount(6);
    await expect(inventoryPage.cartLink).toBeVisible();
    await expect(inventoryPage.cartLink).not.toContainText(/\d/);
  });
});
