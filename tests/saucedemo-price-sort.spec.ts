import { test, expect } from '../src/fixtures/test.fixture';
import { users } from '../src/test-data/users';

test.describe('Product inventory', () => {
  test('@regression sort inventory from lowest to highest price', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.open();
    await loginPage.signIn(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.productItems).toHaveCount(6);

    await inventoryPage.sortProducts.selectOption('lohi');
    await expect(inventoryPage.productNames).toHaveText([
      'Sauce Labs Onesie',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Backpack',
      'Sauce Labs Fleece Jacket',
    ]);
    await expect(inventoryPage.productPrices).toHaveText([
      '$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99',
    ]);
  });
});
