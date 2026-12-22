export const TAX_RATE = 0.08;

export type OrderItem = { name: string; priceCents: number };
export type OrderTotals = { itemTotalCents: number; taxCents: number; totalCents: number };

export function parseMoney(text: string): number {
  const match = /^\$(\d+)\.(\d{2})$/.exec(text.trim());
  if (!match) throw new Error(`Cannot parse money amount "${text}"`);
  const [, dollars = '', cents = ''] = match;
  return Number(dollars) * 100 + Number(cents);
}

export function formatMoney(cents: number): string {
  return `$${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, '0')}`;
}

export function calculateTotals(items: readonly OrderItem[]): OrderTotals {
  const itemTotalCents = items.reduce((sum, item) => sum + item.priceCents, 0);
  const taxCents = Math.round(itemTotalCents * TAX_RATE);
  return { itemTotalCents, taxCents, totalCents: itemTotalCents + taxCents };
}
