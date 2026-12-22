import { expect, type Locator, type Page } from '@playwright/test';
import { formatMoney, TAX_RATE, type OrderItem, type OrderTotals } from '../pricing/money.ts';

export class CheckoutOverviewPage {
  private readonly itemNames: Locator;
  private readonly itemPrices: Locator;
  private readonly itemTotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;

  constructor(page: Page) {
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.itemTotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
  }

  async expectItems(expectedItems: readonly OrderItem[]): Promise<void> {
    await expect(this.itemNames, 'Overview should list exactly the chosen products').toHaveText(
      expectedItems.map((item) => item.name),
    );
    await expect(
      this.itemPrices,
      'Overview should show the inventory price of each chosen product',
    ).toHaveText(expectedItems.map((item) => formatMoney(item.priceCents)));
  }

  async expectTotalsMatch(expectedTotals: OrderTotals): Promise<void> {
    await expect(this.itemTotalLabel, 'Item total should be the sum of item prices').toHaveText(
      `Item total: ${formatMoney(expectedTotals.itemTotalCents)}`,
    );
    await expect(this.taxLabel, `Tax should be ${TAX_RATE * 100}% of the item total`).toHaveText(
      `Tax: ${formatMoney(expectedTotals.taxCents)}`,
    );
    await expect(this.totalLabel, 'Total should be the item total plus tax').toHaveText(
      `Total: ${formatMoney(expectedTotals.totalCents)}`,
    );
  }
}
