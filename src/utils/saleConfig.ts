/**
 * ============================================================================
 * CHRISTMAS & NEW YEAR SALE — SINGLE MASTER SWITCH
 * ============================================================================
 * To disable the ENTIRE sale (top banner, holiday badges, strikethrough
 * prices, cart/checkout 20% discount, and payment discount):
 *
 *   👉 Simply change `enabled: true` to `enabled: false` below!
 * ============================================================================
 */

export const SALE_CONFIG = {
  enabled: true, // <-- SET TO `false` TO DISABLE THE ENTIRE SALE INSTANTLY
  name: "Christmas & New Year Sale",
  shortLabel: "HOLIDAY DROP",
  badgeText: "20% OFF",
  discountPercent: 20,
  bannerHeadline: "CHRISTMAS & NEW YEAR EXCLUSIVE",
  bannerSubtext: "20% OFF ALL HOT SAUCES & MERCH • AUTO-APPLIED",
  endDate: "2027-01-05T23:59:59+05:30",
} as const;

export const isSaleActive = (): boolean => {
  return Boolean(SALE_CONFIG.enabled) && SALE_CONFIG.discountPercent > 0;
};

export const parsePriceNumber = (rawPrice: string | number | undefined | null): number => {
  if (rawPrice === null || rawPrice === undefined) return 0;
  if (typeof rawPrice === "number") return Number.isNaN(rawPrice) ? 0 : rawPrice;
  const parsed = parseFloat(String(rawPrice).replace(/[^\d.]/g, ""));
  return Number.isNaN(parsed) ? 0 : parsed;
};

/**
 * Returns the effective unit price for a product.
 * - When sale is disabled: returns original numeric price.
 * - When sale is enabled: applies SALE_CONFIG.discountPercent off
 *   (rounded cleanly to whole rupees for prices >= ₹10, minimum ₹1 for gateway compatibility).
 */
export const getSalePrice = (rawPrice: string | number | undefined | null): number => {
  const original = parsePriceNumber(rawPrice);
  if (original <= 0) return 0;
  if (!isSaleActive()) return original;

  const multiplier = 1 - SALE_CONFIG.discountPercent / 100;
  const discounted = original * multiplier;

  if (original >= 10) {
    return Math.max(1, Math.round(discounted));
  }
  return Math.max(1, Math.round(discounted * 100) / 100);
};

export const formatRupees = (amount: number): string => {
  if (!Number.isFinite(amount)) return "₹0";
  const hasDecimals = Math.abs(amount - Math.round(amount)) > 0.001;
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  })}`;
};
