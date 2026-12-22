import { expect, type Locator, type Page } from '@playwright/test';
import { parseMoney } from '../pricing/money.ts';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async expectOpened(): Promise<void> {
    await expect(this.page, 'Inventory page should be open').toHaveURL('/inventory.html');
  }

  async getProductPrice(productName: string): Promise<number> {
    const priceText = await this.productCard(productName)
      .getByTestId('inventory-item-price')
      .innerText();
    return parseMoney(priceText);
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart(): Promise<void> {
    await this.page.getByTestId('shopping-cart-link').click();
  }

  private productCard(productName: string): Locator {
    return this.page
      .getByTestId('inventory-item')
      .filter({ has: this.page.getByText(productName, { exact: true }) });
  }
}
