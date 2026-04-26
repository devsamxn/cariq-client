/**
 * Converts raw rupees to Lakhs format with two decimal places and asterisk
 * @param rupees - Price in raw rupees
 * @returns Formatted string like "13.45 Lakh*"
 */
export function formatPriceToLakhs(rupees: number): string {
  const lakhs = rupees / 100000;
  return `${lakhs.toFixed(2)} Lakh*`;
}

/**
 * For UI blocks that match CarIQ copy like "19.50 Lakhs*"
 */
export function formatPriceLakhsLabel(rupees: number): string {
  const lakhs = rupees / 100000;
  return `₹${lakhs.toFixed(2)} Lakhs*`;
}

/**
 * Formats safety rating with star icon
 * @param rating - NCAP safety rating (0-5)
 * @returns Formatted string like "5★ NCAP"
 */
export function formatSafetyRating(rating: number): string {
  return `${rating}★ NCAP`;
}

/**
 * Formats mileage with km/l suffix
 * @param kmpl - Mileage in kilometers per liter
 * @returns Formatted string like "16.5 km/l"
 */
export function formatMileage(kmpl: number): string {
  return `${kmpl} km/l`;
}

/**
 * Formats currency in Indian Rupees with proper formatting
 * @param amount - Amount in rupees
 * @returns Formatted string like "₹1,100"
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
