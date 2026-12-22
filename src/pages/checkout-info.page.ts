import { expect, type Page } from '@playwright/test';

export type Customer = { firstName: string; lastName: string; postalCode: string };

export class CheckoutInfoPage {
  constructor(private readonly page: Page) {}

  async fillCustomerInfo(customer: Customer): Promise<void> {
    await this.page.getByTestId('firstName').fill(customer.firstName);
    await this.page.getByTestId('lastName').fill(customer.lastName);
    await this.page.getByTestId('postalCode').fill(customer.postalCode);
  }

  async expectCustomerInfoFilled(customer: Customer): Promise<void> {
    await expect(
      this.page.getByTestId('firstName'),
      `First Name field should hold "${customer.firstName}"`,
    ).toHaveValue(customer.firstName);
    await expect(
      this.page.getByTestId('lastName'),
      `Last Name field should hold "${customer.lastName}"`,
    ).toHaveValue(customer.lastName);
    await expect(
      this.page.getByTestId('postalCode'),
      `Postal Code field should hold "${customer.postalCode}"`,
    ).toHaveValue(customer.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.page.getByTestId('continue').click();
  }
}
