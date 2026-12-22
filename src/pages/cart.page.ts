import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  private readonly itemNames: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async expectCartContains(productNames: readonly string[]): Promise<void> {
    await expect(
      this.itemNames,
      `Cart should contain exactly: ${productNames.join(', ')}`,
    ).toHaveText(productNames);
  }

  async startCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
