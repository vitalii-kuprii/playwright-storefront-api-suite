import { faker } from '@faker-js/faker';
import { test as base } from '@playwright/test';
import { resolve } from 'node:path';
import type { SauceUser } from '../config/env.ts';
import { createKnownBugStep, type Step } from '../known-bugs/known-bug.step.ts';
import type { KnownBugId } from '../known-bugs/registry.ts';
import { CartPage } from '../pages/cart.page.ts';
import { CheckoutInfoPage } from '../pages/checkout-info.page.ts';
import { CheckoutOverviewPage } from '../pages/checkout-overview.page.ts';
import { InventoryPage } from '../pages/inventory.page.ts';
import { LoginPage } from '../pages/login.page.ts';

export function getStorageStatePath(user: SauceUser): string {
  return resolve(import.meta.dirname, '../../.auth', `${user}.json`);
}

type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
};

type ScenarioOptions = {
  user: SauceUser;
  knownBug: KnownBugId | undefined;
};

type ScenarioFixtures = {
  step: Step;
};

export const setup = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutInfoPage: async ({ page }, use) => use(new CheckoutInfoPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
});

export const test = setup.extend<ScenarioOptions & ScenarioFixtures>({
  user: ['standard', { option: true }],
  knownBug: [undefined, { option: true }],
  storageState: async ({ user }, use) => use(getStorageStatePath(user)),
  step: async ({ knownBug }, use, testInfo) => {
    const seed = faker.seed(process.env.FAKER_SEED ? Number(process.env.FAKER_SEED) : undefined);
    testInfo.annotations.push({ type: 'faker seed', description: String(seed) });
    const { step, ensurePinnedStepRan } = createKnownBugStep(knownBug);
    await use(step);
    if (testInfo.status === 'passed') ensurePinnedStepRan();
  },
});
