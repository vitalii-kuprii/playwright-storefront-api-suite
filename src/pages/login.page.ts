import type { Page } from '@playwright/test';
import type { Credentials } from '../config/env.ts';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async logIn(credentials: Credentials): Promise<void> {
    await this.page.getByTestId('username').fill(credentials.username);
    await this.page.getByTestId('password').fill(credentials.password);
    await this.page.getByTestId('login-button').click();
  }
}
