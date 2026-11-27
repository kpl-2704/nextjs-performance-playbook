import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Next.js Performance Playbook",
    template: "%s · Next.js Performance Playbook",
  },
  description:
    "The same product page built twice, once with common performance mistakes and once fixed, measured with Lighthouse CI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
