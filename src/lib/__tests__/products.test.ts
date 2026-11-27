import { filterByCategory, products, sortProducts } from "@/lib/products";

describe("sortProducts", () => {
  it("sorts by price ascending and descending", () => {
    const asc = sortProducts(products, "price-asc").map((p) => p.price);
    const desc = sortProducts(products, "price-desc").map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    expect(desc).toEqual([...asc].reverse());
  });

  it("sorts by rating, highest first", () => {
    const ratings = sortProducts(products, "rating").map((p) => p.rating);
    expect(ratings).toEqual([...ratings].sort((a, b) => b - a));
  });

  it("keeps the original order for 'featured' and never mutates the input", () => {
    const before = products.map((p) => p.id);
    expect(sortProducts(products, "featured").map((p) => p.id)).toEqual(before);
    sortProducts(products, "price-desc");
    expect(products.map((p) => p.id)).toEqual(before);
  });
});

describe("filterByCategory", () => {
  it("returns everything for 'All' and only matching items otherwise", () => {
    expect(filterByCategory(products, "All")).toHaveLength(products.length);
    const office = filterByCategory(products, "Office");
    expect(office.length).toBeGreaterThan(0);
    expect(office.every((p) => p.category === "Office")).toBe(true);
  });
});
