import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectCartContains(productNames: readonly string[]): Promise<void> {
    await expect(
      this.page.getByTestId('inventory-item-name'),
      `Cart should contain exactly: ${productNames.join(', ')}`,
    ).toHaveText(productNames);
  }

  async startCheckout(): Promise<void> {
    await this.page.getByTestId('checkout').click();
  }
}
