import { test, expect } from '../src/fixtures/test.fixture';
import { users } from '../src/test-data/users';

test.describe('Shopping cart', () => {
  test('@smoke add products and verify cart contents', async ({ loginPage, inventoryPage, cartPage, page }) => {
    await loginPage.open();
    await loginPage.signIn(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.cartLink).not.toContainText(/\d/);

    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

    await inventoryPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await expect(cartPage.itemQuantities).toHaveText(['1', '1']);
    await expect(cartPage.itemPrices).toHaveText(['$29.99', '$9.99']);
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();
  });

  test('@regression remove a product from the cart', async ({ loginPage, inventoryPage, cartPage, page }) => {
    await loginPage.open();
    await loginPage.signIn(users.standard.username, users.standard.password);
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.addProduct('sauce-labs-bike-light');
    await inventoryPage.openCart();

    await cartPage.removeProduct('sauce-labs-backpack');
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Bike Light']);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });
});
