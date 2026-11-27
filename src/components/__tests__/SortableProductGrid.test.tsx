import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SortableProductGrid } from "@/components/SortableProductGrid";
import { products } from "@/lib/products";

const NOW = "2026-10-10T00:00:00.000Z";

function headingsInOrder() {
  return screen.getAllByRole("article").map((card) => within(card).getByRole("heading").textContent);
}

describe("SortableProductGrid", () => {
  it("renders every product with accessible image alt text and buttons", () => {
    render(<SortableProductGrid products={products} nowIso={NOW} />);
    expect(screen.getAllByRole("article")).toHaveLength(products.length);
    expect(screen.getByRole("img", { name: products[0].name })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: `Add ${products[0].name} to cart` })).toBeInTheDocument();
  });

  it("has a labelled sort control that reorders products by price", async () => {
    const user = userEvent.setup();
    render(<SortableProductGrid products={products} nowIso={NOW} />);

    await user.selectOptions(screen.getByLabelText("Sort by"), "price-asc");

    const cheapest = [...products].sort((a, b) => a.price - b.price)[0];
    expect(headingsInOrder()[0]).toBe(cheapest.name);
  });
});
