import { NextResponse, type NextRequest } from "next/server";
import { reviews } from "@/lib/products";

const PAGE_SIZE = 20;

export function GET(request: NextRequest) {
  const offset = Math.max(0, Number(request.nextUrl.searchParams.get("offset")) || 0);
  const items = reviews.slice(offset, offset + PAGE_SIZE);
  return NextResponse.json({
    items,
    nextOffset: offset + items.length < reviews.length ? offset + items.length : null,
  });
}
