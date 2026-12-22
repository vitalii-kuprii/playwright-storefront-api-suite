import type { SauceUser } from '../../src/config/env.ts';
import { test } from '../../src/fixtures/ui.fixture.ts';
import type { KnownBugId } from '../../src/known-bugs/registry.ts';
import { calculateTotals } from '../../src/pricing/money.ts';

const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
const customer = { firstName: 'Ann', lastName: 'Lee', postalCode: '12345' };

const checkoutRuns: { user: SauceUser; knownBug?: KnownBugId }[] = [
  { user: 'standard' },
  { user: 'problem', knownBug: 'SD-1' },
];

for (const { user, knownBug } of checkoutRuns) {
  test.describe(`${user} user`, () => {
    test.use({ user, knownBug });

    test('checkout with two products shows them on the overview with correct item total, tax and total', async ({
      step,
      inventoryPage,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
    }) => {
      const expectedItems = await step('Read product prices', async () => {
        await inventoryPage.open();
        return Promise.all(
          products.map(async (name) => ({
            name,
            priceCents: await inventoryPage.getProductPrice(name),
          })),
        );
      });

      await step('Add products to cart', async () => {
        for (const product of products) await inventoryPage.addProductToCart(product);
        await inventoryPage.openCart();
        await cartPage.expectCartContains(products);
      });

      await step('Fill customer information', async () => {
        await cartPage.startCheckout();
        await checkoutInfoPage.fillCustomerInfo(customer);
        await checkoutInfoPage.expectCustomerInfoFilled(customer);
        await checkoutInfoPage.continueToOverview();
      });

      await step('Verify order totals', async () => {
        await checkoutOverviewPage.expectItems(expectedItems);
        await checkoutOverviewPage.expectTotalsMatch(calculateTotals(expectedItems));
      });
    });
  });
}
