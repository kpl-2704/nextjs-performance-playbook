import { formatPrice, formatRelativeDate } from "@/lib/format";

describe("formatPrice", () => {
  it("formats rupees with Indian digit grouping and no decimals", () => {
    expect(formatPrice(12499)).toBe("₹12,499");
    expect(formatPrice(1250000)).toBe("₹12,50,000");
  });
});

describe("formatRelativeDate", () => {
  const now = new Date("2026-10-10T00:00:00Z");

  it("uses days for recent dates", () => {
    expect(formatRelativeDate("2026-10-07T00:00:00Z", now)).toBe("3 days ago");
    expect(formatRelativeDate("2026-10-09T00:00:00Z", now)).toBe("yesterday");
    expect(formatRelativeDate("2026-10-10T00:00:00Z", now)).toBe("today");
  });

  it("switches to months and years for older dates", () => {
    expect(formatRelativeDate("2026-07-10T00:00:00Z", now)).toBe("3 months ago");
    expect(formatRelativeDate("2024-10-10T00:00:00Z", now)).toBe("2 years ago");
  });
});
