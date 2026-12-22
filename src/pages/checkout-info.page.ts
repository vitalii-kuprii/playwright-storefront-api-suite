import { expect, type Locator, type Page } from '@playwright/test';

export type Customer = { firstName: string; lastName: string; postalCode: string };

export class CheckoutInfoPage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
  }

  async fillCustomerInfo(customer: Customer): Promise<void> {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
  }

  async expectCustomerInfoFilled(customer: Customer): Promise<void> {
    await expect(
      this.firstNameInput,
      `First Name field should hold "${customer.firstName}", not the last name "${customer.lastName}"`,
    ).toHaveValue(customer.firstName);
    await expect(
      this.lastNameInput,
      `Last Name field should hold "${customer.lastName}"`,
    ).toHaveValue(customer.lastName);
    await expect(
      this.postalCodeInput,
      `Postal Code field should hold "${customer.postalCode}"`,
    ).toHaveValue(customer.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }
}
