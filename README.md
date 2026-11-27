# ⚡ Next.js Performance Playbook

**One product page, built twice.** `/before` has six performance and accessibility mistakes that are common in real React codebases. `/after` fixes each one. Lighthouse CI measures both on every push.

<!-- After deploying to Vercel, add: **Live demo:** https://your-app.vercel.app · [/before](https://your-app.vercel.app/before) · [/after](https://your-app.vercel.app/after) -->

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Jest](https://img.shields.io/badge/Jest_+_RTL-C21325?style=flat&logo=jest&logoColor=white)
![Lighthouse](https://img.shields.io/badge/Lighthouse_CI-F44B21?style=flat&logo=lighthouse&logoColor=white)

## 📊 Results

Lighthouse 13.6, mobile emulation (default throttling), production build. Each figure is the median of 3 runs.

| Metric | `/before` | `/after` | Change |
|---|---:|---:|---|
| **Performance score** | 48 | **97** | +49 |
| **Accessibility score** | 85 | **100** | +15 |
| SEO score | 91 | 100 | +9 |
| Largest Contentful Paint | 7.7 s | **2.3 s** | −70% |
| Total Blocking Time | 1,850 ms | **182 ms** | −90% |
| Speed Index | 1.9 s | 0.8 s | −59% |
| Total page weight | 2.69 MB | **213 KB** | −92% |
| DOM elements | 1,706 | 142 | −92% |
| First Load JS (from `next build`) | 152 kB | 116 kB | −24% |

<p align="center">
  <img src="docs/before-mobile.jpg" alt="/before page on mobile" width="220"/>
  &nbsp;&nbsp;&nbsp;
  <img src="docs/after-mobile.jpg" alt="/after page on mobile" width="220"/>
  <br/><sub>Left: /before · Right: /after. They look almost the same, but they don't perform the same.</sub>
</p>

> Your numbers will vary with hardware and network. Run `npm run lhci` to reproduce them. CI does this on every push.

## 🔍 The six fixes

### 1. Data fetching: client waterfall → Server Component
**Before:** The page is a client component. It downloads JS, hydrates, *then* calls `/api/products` (600 ms of latency), and only then renders. The browser sees a "Loading…" screen for most of that time, so LCP is late.
**After:** The page is a Server Component, statically generated with `revalidate = 3600`. The HTML arrives with the products already in it.

### 2. Images: raw `<img>` → `next/image`
**Before:** A 2400px JPEG hero and 1600px product photos display at about 250px. There are no dimensions and no modern formats.
**After:** `next/image` with `sizes` serves a correctly sized file for each breakpoint in AVIF or WebP. The LCP hero gets `priority` and a blur placeholder. Explicit dimensions or `fill` with an aspect-ratio box prevent layout shift.

### 3. Dependencies: moment + lodash → platform APIs
**Before:** `moment` handles two date formats and all of `lodash` is imported for one `orderBy`.
**After:** `Intl.NumberFormat`, `Intl.RelativeTimeFormat`, `Intl.DateTimeFormat` and `Array.prototype.sort` do the same job with 0 kB of dependencies ([`src/lib/format.ts`](src/lib/format.ts)).

### 4. Third-party scripts: blocking init → `lazyOnload` + idle chunks
**Before:** An "analytics" init runs 350 ms of synchronous work on mount, which blocks the main thread.
**After:** The same 350 ms of work loads with `next/script strategy="lazyOnload"` and runs in 2 ms slices inside `requestIdleCallback` ([`public/analytics.js`](public/analytics.js)).

### 5. Long lists: render everything → paginate
**Before:** All 400 reviews go into the DOM at once (1,706 elements).
**After:** The server renders the first 6. The rest load on demand from a paginated `/api/reviews` endpoint, and `content-visibility: auto` skips rendering for off-screen items.

### 6. Accessibility → WCAG 2.1 AA
**Before:** The hero image has no alt text, the sort `<select>` has no label, and the button uses white text on light amber (fails contrast).
**After:** Images have descriptive alt text, controls are labelled, the button meets AA contrast with a visible focus ring, star ratings have `aria-label`s and the page has proper landmarks. Lighthouse accessibility score is 100.

Every mistake is numbered in a comment at the top of [`src/app/before/page.tsx`](src/app/before/page.tsx) and matched by the fix at the top of [`src/app/after/page.tsx`](src/app/after/page.tsx).

## 🧪 Quality gates

- **Jest + React Testing Library:** formatting utils, sorting/filtering logic, and the product grid's accessible names and sort behaviour
- **ESLint + `tsc --noEmit`** run on every push
- **Lighthouse CI** ([`lighthouserc.json`](lighthouserc.json)) fails the build if `/after` drops below 90 performance, 95 accessibility, or 0.1 CLS

## 🚀 Run it locally

```bash
git clone https://github.com/kpl-2704/nextjs-performance-playbook.git
cd nextjs-performance-playbook
npm install

npm run dev        # http://localhost:3000
npm test           # unit + component tests
npm run build && npm run lhci   # Lighthouse both pages (needs Chrome)
```

## 🗂️ Structure

```
src/
├── app/
│   ├── before/page.tsx        # ❌ the slow version
│   ├── after/page.tsx         # ✅ the fixed version
│   └── api/                   # products (with simulated latency), paginated reviews
├── components/                # ProductCard, SortableProductGrid, ReviewList
└── lib/                       # data, Intl-based formatters
```

## 👤 Author

**Kapil Madankar**, Senior Frontend Developer. [LinkedIn](https://www.linkedin.com/in/kapil-madankar-8330a1220) · [GitHub](https://github.com/kpl-2704)

I took a production SaaS frontend from Lighthouse 58 to 91. This repo is a public, reproducible version of the same playbook.
