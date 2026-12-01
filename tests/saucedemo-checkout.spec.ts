import { test, expect } from '../src/fixtures/test.fixture';
import { users, checkoutCustomer } from '../src/test-data/users';

test.describe('Checkout', () => {
  test('@smoke complete checkout with valid customer details', async ({
    loginPage, inventoryPage, cartPage, checkoutInformationPage,
    checkoutOverviewPage, checkoutCompletePage, page,
  }) => {
    await loginPage.open();
    await loginPage.signIn(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await inventoryPage.addProduct('sauce-labs-backpack');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.firstNameInput).toBeVisible();
    await expect(checkoutInformationPage.lastNameInput).toBeVisible();
    await expect(checkoutInformationPage.postalCodeInput).toBeVisible();

    await checkoutInformationPage.enterCustomerDetails(
      checkoutCustomer.firstName, checkoutCustomer.lastName, checkoutCustomer.postalCode,
    );
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(checkoutOverviewPage.itemNames).toHaveText(['Sauce Labs Backpack']);
    await expect(checkoutOverviewPage.itemQuantities).toHaveText(['1']);
    await expect(checkoutOverviewPage.itemPrices).toHaveText(['$29.99']);
    await expect(checkoutOverviewPage.subtotal).toHaveText('Item total: $29.99');
    await expect(checkoutOverviewPage.tax).toHaveText('Tax: $2.40');
    await expect(checkoutOverviewPage.total).toHaveText('Total: $32.39');

    const subtotal = Number((await checkoutOverviewPage.subtotal.textContent())?.match(/\$([\d.]+)/)?.[1]);
    const tax = Number((await checkoutOverviewPage.tax.textContent())?.match(/\$([\d.]+)/)?.[1]);
    const total = Number((await checkoutOverviewPage.total.textContent())?.match(/\$([\d.]+)/)?.[1]);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutOverviewPage.finishButton.click();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutCompletePage.confirmationMessage).toHaveText('Thank you for your order!');
    await expect(checkoutCompletePage.backHomeButton).toBeVisible();
  });

  test('@regression checkout requires first name', async ({
    loginPage, inventoryPage, cartPage, checkoutInformationPage, page,
  }) => {
    await loginPage.open();
    await loginPage.signIn(users.standard.username, users.standard.password);
    await inventoryPage.addProduct('sauce-labs-backpack');
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutInformationPage.lastNameInput.fill(checkoutCustomer.lastName);
    await checkoutInformationPage.postalCodeInput.fill(checkoutCustomer.postalCode);
    await checkoutInformationPage.continueWithoutDetails();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutInformationPage.errorMessage).toContainText('First Name is required');
  });
});
