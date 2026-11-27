import Link from "next/link";

const FIXES = [
  ["Data fetched in the browser after hydration", "Server Component, statically generated with hourly revalidation"],
  ["2400px JPEG hero via <img>, no dimensions", "next/image with priority, sizes, AVIF/WebP and blur placeholder"],
  ["moment + lodash imported whole", "Intl.NumberFormat / RelativeTimeFormat and native Array.sort"],
  ["Synchronous analytics init (350 ms main-thread block)", "next/script lazyOnload, work chunked into idle callbacks"],
  ["400 reviews rendered at once", "6 server-rendered, paginated API + content-visibility"],
  ["Missing alt, unlabeled select, low-contrast button", "Alt text, labelled controls, WCAG AA contrast, landmarks"],
];

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-sm font-semibold tracking-wide text-amber-800 uppercase">Case study</p>
      <h1 className="mt-2 text-4xl font-bold">Next.js Performance Playbook</h1>
      <p className="mt-4 text-lg text-stone-700">
        One product page, built twice. <strong>/before</strong> contains six performance and accessibility mistakes
        that are common in real React codebases. <strong>/after</strong> fixes each one. Lighthouse CI measures both
        on every push.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/before" className="rounded-lg border border-stone-400 px-5 py-3 font-medium hover:bg-stone-100">
          View /before →
        </Link>
        <Link href="/after" className="rounded-lg bg-amber-800 px-5 py-3 font-medium text-white hover:bg-amber-900">
          View /after →
        </Link>
      </div>

      <h2 className="mt-12 text-2xl font-semibold">What changed</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-stone-300">
              <th scope="col" className="py-2 pr-4">#</th>
              <th scope="col" className="py-2 pr-4">Before</th>
              <th scope="col" className="py-2">After</th>
            </tr>
          </thead>
          <tbody>
            {FIXES.map(([before, after], i) => (
              <tr key={before} className="border-b border-stone-200 align-top">
                <td className="py-2 pr-4 text-stone-600">{i + 1}</td>
                <td className="py-2 pr-4">{before}</td>
                <td className="py-2">{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
