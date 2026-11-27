import Image from "next/image";
import { formatPrice, formatRelativeDate } from "@/lib/format";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  /** Pass `now` from the server so the relative date is stable between server and client. */
  now?: Date;
}

export function ProductCard({ product, now }: ProductCardProps) {
  return (
    <article className="rounded-lg bg-white p-3 shadow">
      <Image
        src={product.image}
        alt={product.name}
        width={400}
        height={400}
        // Grid is 2 / 3 / 4 columns; tell the browser roughly how wide each card is
        // so it downloads a ~300px image instead of the 1600px original.
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        className="aspect-square w-full rounded object-cover"
      />
      <h3 className="mt-2 font-medium">{product.name}</h3>
      <p className="text-sm text-stone-600">Added {formatRelativeDate(product.addedAt, now)}</p>
      <p className="font-semibold">{formatPrice(product.price)}</p>
      <button
        type="button"
        className="mt-2 w-full rounded bg-amber-800 py-1 text-white hover:bg-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-900"
        aria-label={`Add ${product.name} to cart`}
      >
        Add to cart
      </button>
    </article>
  );
}
