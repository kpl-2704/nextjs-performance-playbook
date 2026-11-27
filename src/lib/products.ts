export type Category = "Living" | "Bedroom" | "Kitchen" | "Office";

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  rating: number;
  image: string;
  addedAt: string;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
}

const NAMES = [
  "Oak Lounge Chair",
  "Linen Sofa",
  "Walnut Side Table",
  "Ceramic Table Lamp",
  "Wool Area Rug",
  "Storage Bed Frame",
  "Bedside Cabinet",
  "Stoneware Dinner Set",
  "Bar Stool Pair",
  "Standing Desk",
  "Ergonomic Chair",
  "Bookshelf Unit",
];

const CATEGORIES: Category[] = ["Living", "Living", "Living", "Living", "Living", "Bedroom", "Bedroom", "Kitchen", "Kitchen", "Office", "Office", "Office"];

const BASE_DATE = Date.UTC(2026, 9, 1);
const DAY = 24 * 60 * 60 * 1000;

export const products: Product[] = NAMES.map((name, i) => ({
  id: i + 1,
  name,
  category: CATEGORIES[i],
  price: 2499 + ((i * 3779) % 42000),
  rating: Math.round((3.6 + ((i * 7) % 14) / 10) * 10) / 10,
  image: `/images/product-${String(i + 1).padStart(2, "0")}.jpg`,
  addedAt: new Date(BASE_DATE - i * 3 * DAY).toISOString(),
}));

const AUTHORS = ["Aarav", "Diya", "Ishaan", "Meera", "Rohan", "Sana", "Vikram", "Anaya"];
const SNIPPETS = [
  "Arrived on time and looks exactly like the photos.",
  "Solid build quality for the price.",
  "Assembly took a while, but the result is worth it.",
  "The colour is slightly warmer than shown, still lovely.",
  "Comfortable and sturdy. Would buy again.",
];

export const reviews: Review[] = Array.from({ length: 400 }, (_, i) => ({
  id: i + 1,
  author: AUTHORS[i % AUTHORS.length],
  rating: 3 + (i % 3),
  text: SNIPPETS[i % SNIPPETS.length],
  createdAt: new Date(BASE_DATE - (i % 60) * DAY).toISOString(),
}));

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export function sortProducts(list: readonly Product[], key: SortKey): Product[] {
  const copy = [...list];
  switch (key) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    default:
      return copy;
  }
}

export function filterByCategory(list: readonly Product[], category: Category | "All"): Product[] {
  return category === "All" ? [...list] : list.filter((p) => p.category === category);
}
