/**
 * ✅ AFTER — the same page, fixed.
 *
 *  1. Server Component + static generation: HTML arrives with data already in it.
 *  2. next/image: responsive sizes, AVIF/WebP, explicit dimensions, `priority` on the LCP hero.
 *  3. No moment / lodash: Intl APIs and native Array methods (0 kB).
 *  4. Analytics loaded with next/script `lazyOnload`, doing its work in idle time.
 *  5. First 6 reviews server-rendered; the rest paginated on demand + content-visibility.
 *  6. Accessible: alt text, labelled controls, WCAG AA contrast, landmarks.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import hero from "../../../public/images/hero.jpg";
import { ReviewList } from "@/components/ReviewList";
import { SortableProductGrid } from "@/components/SortableProductGrid";
import { products, reviews } from "@/lib/products";

export const metadata: Metadata = { title: "After (optimised)" };

const INITIAL_REVIEWS = 6;

// Statically generated, refreshed hourly so "Added 3 days ago" stays accurate.
export const revalidate = 3600;

export default function AfterPage() {
  const nowIso = new Date().toISOString();

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4">
        <span className="text-lg font-bold">Casa Interiors</span>
        <Link href="/" className="text-sm text-stone-700 underline-offset-4 hover:underline">
          ← Back
        </Link>
      </header>

      <main>
        <section className="relative aspect-[2/1] max-h-[600px] w-full overflow-hidden">
          <Image
            src={hero}
            alt="Living room with warm autumn tones"
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            className="object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent p-8">
            <h1 className="text-4xl font-bold text-white">Autumn Collection</h1>
            <p className="text-stone-100">Handpicked furniture for calmer homes.</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl p-6" aria-label="Products">
          <SortableProductGrid products={products} nowIso={nowIso} />
        </section>

        <section className="mx-auto max-w-6xl p-6" aria-labelledby="reviews-heading">
          <h2 id="reviews-heading" className="mb-4 text-2xl font-semibold">
            Reviews ({reviews.length})
          </h2>
          <ReviewList
            initial={reviews.slice(0, INITIAL_REVIEWS)}
            initialNextOffset={INITIAL_REVIEWS}
            total={reviews.length}
          />
        </section>
      </main>

      <Script src="/analytics.js" strategy="lazyOnload" />
    </>
  );
}
