import { getCredentials, sauceUsers } from '../../src/config/env.ts';
import { getStorageStatePath, setup } from '../../src/fixtures/ui.fixture.ts';

for (const user of sauceUsers) {
  setup(
    `log in as ${user} user and save the session`,
    async ({ page, loginPage, inventoryPage }) => {
      await loginPage.open();
      await loginPage.logIn(getCredentials(user));
      await inventoryPage.expectOpened();
      await page.context().storageState({ path: getStorageStatePath(user) });
    },
  );
}
