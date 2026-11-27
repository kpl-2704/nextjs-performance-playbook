const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Formats a rupee amount, e.g. 12499 -> "₹12,499". */
export function formatPrice(amount: number): string {
  return inr.format(amount);
}

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const DAY = 24 * 60 * 60 * 1000;

/** Native replacement for moment().fromNow(), e.g. "3 days ago". */
export function formatRelativeDate(iso: string, now: Date = new Date()): string {
  const diffDays = Math.round((new Date(iso).getTime() - now.getTime()) / DAY);
  if (Math.abs(diffDays) < 30) return rtf.format(diffDays, "day");
  const diffMonths = Math.round(diffDays / 30);
  if (Math.abs(diffMonths) < 12) return rtf.format(diffMonths, "month");
  return rtf.format(Math.round(diffDays / 365), "year");
}
