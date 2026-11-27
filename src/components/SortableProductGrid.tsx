"use client";

import { useId, useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { sortProducts, type Product, type SortKey } from "@/lib/products";

interface Props {
  products: Product[];
  /** Server render time, so relative dates match between server and client. */
  nowIso: string;
}

export function SortableProductGrid({ products, nowIso }: Props) {
  const [sort, setSort] = useState<SortKey>("featured");
  const selectId = useId();
  const now = useMemo(() => new Date(nowIso), [nowIso]);
  // Native Array.sort replaces lodash.orderBy — zero extra bytes.
  const sorted = useMemo(() => sortProducts(products, sort), [products, sort]);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Products</h2>
        <div className="flex items-center gap-2">
          <label htmlFor={selectId} className="text-sm text-stone-700">
            Sort by
          </label>
          <select
            id={selectId}
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded border p-2"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {sorted.map((p) => (
          <ProductCard key={p.id} product={p} now={now} />
        ))}
      </div>
    </>
  );
}
