import type { Metadata } from "next";

export const metadata: Metadata = { title: "Before (unoptimised)" };

export default function BeforeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
