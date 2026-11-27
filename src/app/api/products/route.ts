import { NextResponse } from "next/server";
import { products, reviews } from "@/lib/products";

// Simulates a typical backend round-trip. The /before page waits on this
// from the browser *after* hydration, which pushes back LCP.
const SIMULATED_LATENCY_MS = 600;

export const dynamic = "force-dynamic";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
  return NextResponse.json({ products, reviews });
}
