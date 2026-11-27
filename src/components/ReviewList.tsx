"use client";

import { useState } from "react";
import type { Review } from "@/lib/products";

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });

interface Props {
  initial: Review[];
  initialNextOffset: number | null;
  total: number;
}

export function ReviewList({ initial, initialNextOffset, total }: Props) {
  const [items, setItems] = useState(initial);
  const [nextOffset, setNextOffset] = useState(initialNextOffset);
  const [loading, setLoading] = useState(false);

  async function loadMore() {
    if (nextOffset === null) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/reviews?offset=${nextOffset}`);
      const data: { items: Review[]; nextOffset: number | null } = await res.json();
      setItems((prev) => [...prev, ...data.items]);
      setNextOffset(data.nextOffset);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <ul className="space-y-3" aria-live="polite">
        {items.map((r) => (
          <li key={r.id} className="rounded border bg-white p-3 [content-visibility:auto] [contain-intrinsic-size:auto_88px]">
            <p className="font-medium">
              {r.author} · <span aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}</span>
            </p>
            <p>{r.text}</p>
            <p className="text-xs text-stone-600">{dateFormat.format(new Date(r.createdAt))}</p>
          </li>
        ))}
      </ul>
      {nextOffset !== null && (
        <button
          type="button"
          onClick={loadMore}
          disabled={loading}
          className="mt-4 rounded border border-stone-400 px-4 py-2 font-medium hover:bg-stone-100 disabled:opacity-60"
        >
          {loading ? "Loading…" : `Show more reviews (${items.length} of ${total})`}
        </button>
      )}
    </>
  );
}
