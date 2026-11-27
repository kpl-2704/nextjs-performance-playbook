"use client";

/**
 * ❌ BEFORE — intentionally slow.
 *
 * Every problem in this file is a real pattern I've seen in production
 * React codebases. Each one is numbered and fixed in /after.
 *
 *  1. Client-side data fetching after hydration (request waterfall → late LCP)
 *  2. Full-size, unoptimised <img> with no width/height (heavy LCP, layout-shift risk)
 *  3. Heavy libraries imported whole (moment + all locales, lodash)
 *  4. A synchronous "analytics" init that blocks the main thread
 *  5. Rendering every review into the DOM at once (huge DOM, slow render)
 *  6. Accessibility gaps (missing alt text, unlabeled select, low-contrast text)
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import _ from "lodash"; // (3) entire lodash bundle for one orderBy call
import moment from "moment"; // (3) ~70 kB gzipped incl. all locales
import type { Product, Review } from "@/lib/products";

function legacyAnalyticsInit() {
  // (4) Simulates a typical vendor snippet doing synchronous work on load.
  const end = performance.now() + 350;
  while (performance.now() < end) {
    // busy-wait
  }
}

export default function BeforePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    legacyAnalyticsInit();
    // (1) Data only starts loading once JS has downloaded, parsed and hydrated.
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.products);
        setReviews(data.reviews);
        setLoading(false);
      });
  }, []);

  const sorted =
    sort === "featured"
      ? products
      : _.orderBy(products, [sort === "rating" ? "rating" : "price"], [sort === "price-asc" ? "asc" : "desc"]);

  return (
    <main>
      <header className="flex items-center justify-between px-6 py-4">
        <span className="text-lg font-bold">Casa Interiors</span>
        <Link href="/" className="text-sm text-stone-400">
          ← Back
        </Link>
      </header>

      {loading ? (
        <div className="p-6 text-stone-400">Loading…</div>
      ) : (
        <>
          <section className="relative">
            {/* (2) 2400px JPEG, no dimensions, no priority, no modern format. (6) no alt */}
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src="/images/hero.jpg" className="w-full" />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <h1 className="text-4xl font-bold text-white">Autumn Collection</h1>
              <p className="text-stone-200">Handpicked furniture for calmer homes.</p>
            </div>
          </section>

          <section className="mx-auto max-w-6xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Products</h2>
              {/* (6) No accessible label */}
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded border p-2">
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
              {sorted.map((p) => (
                <div key={p.id} className="rounded-lg bg-white p-3 shadow">
                  {/* (2) 1600px source rendered at ~250px */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" className="aspect-square w-full rounded object-cover" />
                  <h3 className="mt-2 font-medium">{p.name}</h3>
                  <p className="text-sm text-stone-300">Added {moment(p.addedAt).fromNow()}</p>
                  <p className="font-semibold">₹{p.price.toLocaleString("en-IN")}</p>
                  {/* (6) White text on light amber fails WCAG contrast */}
                  <button className="mt-2 w-full rounded bg-amber-300 py-1 text-white">Add to cart</button>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-6xl p-6">
            <h2 className="mb-4 text-2xl font-semibold">Reviews ({reviews.length})</h2>
            {/* (5) All 400 reviews rendered up front */}
            <ul className="space-y-3">
              {reviews.map((r) => (
                <li key={r.id} className="rounded border bg-white p-3">
                  <p className="font-medium">
                    {r.author} · {"★".repeat(r.rating)}
                  </p>
                  <p>{r.text}</p>
                  <p className="text-xs text-stone-300">{moment(r.createdAt).format("Do MMMM YYYY")}</p>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
