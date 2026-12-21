const formatters = new Map<string, Intl.NumberFormat>();

/** Formats an amount in cents as a localized currency string, e.g. 2800 -> "$28.00". */
export function formatPrice(cents: number, currency = "USD"): string {
  let formatter = formatters.get(currency);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-US", { style: "currency", currency });
    formatters.set(currency, formatter);
  }
  return formatter.format(cents / 100);
}
