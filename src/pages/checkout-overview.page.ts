import { expect, type Page } from '@playwright/test';
import { formatMoney, TAX_RATE, type OrderItem, type OrderTotals } from '../pricing/money.ts';

export class CheckoutOverviewPage {
  constructor(private readonly page: Page) {}

  async expectItems(expectedItems: readonly OrderItem[]): Promise<void> {
    await expect(
      this.page.getByTestId('inventory-item-name'),
      'Overview should list exactly the chosen products',
    ).toHaveText(expectedItems.map((item) => item.name));
    await expect(
      this.page.getByTestId('inventory-item-price'),
      'Overview should show the inventory price of each chosen product',
    ).toHaveText(expectedItems.map((item) => formatMoney(item.priceCents)));
  }

  async expectTotalsMatch(expectedTotals: OrderTotals): Promise<void> {
    await expect(
      this.page.getByTestId('subtotal-label'),
      'Item total should be the sum of item prices',
    ).toHaveText(`Item total: ${formatMoney(expectedTotals.itemTotalCents)}`);
    await expect(
      this.page.getByTestId('tax-label'),
      `Tax should be ${TAX_RATE * 100}% of the item total`,
    ).toHaveText(`Tax: ${formatMoney(expectedTotals.taxCents)}`);
    await expect(
      this.page.getByTestId('total-label'),
      'Total should be the item total plus tax',
    ).toHaveText(`Total: ${formatMoney(expectedTotals.totalCents)}`);
  }
}
