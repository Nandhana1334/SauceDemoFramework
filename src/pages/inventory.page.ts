import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly productItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortProducts: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.productItems = page.getByTestId('inventory-item');
    this.productNames = page.getByTestId('inventory-item-name');
    this.productPrices = page.getByTestId('inventory-item-price');
    this.sortProducts = page.getByTestId('product-sort-container');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async addProduct(productTestId: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${productTestId}`).click();
  }

  async removeProduct(productTestId: string): Promise<void> {
    await this.page.getByTestId(`remove-${productTestId}`).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
