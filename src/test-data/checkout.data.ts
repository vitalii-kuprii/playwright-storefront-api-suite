import { faker } from '@faker-js/faker';
import type { Customer } from '../pages/checkout-info.page.ts';

const productsEveryUserCanAdd = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Onesie',
] as const;

export function pickProductsForCart(count: number): string[] {
  return faker.helpers.arrayElements(productsEveryUserCanAdd, count);
}

export function createCustomer(): Customer {
  const firstName = faker.person.firstName();
  let lastName = faker.person.lastName();
  while (lastName === firstName) lastName = faker.person.lastName();
  return { firstName, lastName, postalCode: faker.location.zipCode('#####') };
}
