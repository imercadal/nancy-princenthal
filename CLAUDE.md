# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build (also runs TypeScript check)
npm run lint     # ESLint
```

There are no tests.

## Architecture

This is a Next.js 16.2.2 (App Router) site for author Nancy Princenthal, migrated from a static HTML site. It uses **Keystatic CMS** so the client can add new book microsites without touching code.

### Navigation contexts

- **Main site** (`/`, `/about`, `/contact`) — calls `buildMainNav()` from `lib/nav.ts` (async, reads CMS)
- **Book microsites** (`/books/[slug]/*`) — calls `buildBookNav(slug, book)` from `lib/buildBookNav.ts`

`/unspeakable-acts/**` permanently redirects to `/books/unspeakable-acts/**` (configured in `next.config.ts`).

### Key structural pattern

Every page manages its own full HTML structure. The `(site)` layout (`app/(site)/layout.tsx`) renders `<BackToTop>`, `{children}`, and `<Footer>` — **no Header**. Each page is responsible for rendering its own `<Header>` inside a `.bgded.overlay` div (the dark navy-purple hero zone). Inner pages (non-home) also render a `.row3` content section **outside** the `.bgded.overlay` div. This split is why layouts can't own the header.

The root layout (`app/layout.tsx`) is a bare `<html>/<body>` shell with no styles — this isolates `/keystatic` from the site's Tailwind CSS (Tailwind's base layer hides `[hidden]` elements, which breaks Keystatic's UI).

```
app/layout.tsx                      → bare <html>/<body> shell only
app/(site)/layout.tsx               → globals.css + BackToTop + children + Footer
app/(site)/page.tsx                 → .bgded.overlay > Header + HeroSlider
app/(site)/about/page.tsx           → .bgded.overlay > Header + Breadcrumb, then .row3 > content
app/(site)/books/[slug]/
  layout.tsx                        → pass-through (no wrapping), each page owns structure
  page.tsx                          → .bgded.overlay > Header + intro text + HeroSlider
  synopsis/page.tsx                 → .bgded.overlay > Header + Breadcrumb, then .row3 > content
  advance-praise/page.tsx           → same inner-page pattern
  reviews/[source]/page.tsx         → same inner-page pattern
app/keystatic/                      → inherits bare root layout (no site CSS)
```

### CMS (Keystatic)

Book content is stored as YAML files in `content/books/[slug].yaml`. The Keystatic admin UI is at `/keystatic`. The API handler is at `/api/keystatic/[...params]`.

**Keystatic file structure** (required pattern — deviating from this breaks the UI):
- `app/keystatic/keystatic.ts` — `'use client'` file that exports `KeystaticApp = makePage(config)`
- `app/keystatic/layout.tsx` — renders `<KeystaticApp />`
- `app/keystatic/[[...params]]/page.tsx` — catch-all, returns `null`
- `app/api/keystatic/[...params]/route.ts` — exports `GET`/`POST` via `makeRouteHandler`

- `keystatic.config.ts` — schema definition
- `lib/books.ts` — `getAllBooks()`, `getBookBySlug()`, `getAllBookSlugs()`, plus `splitParagraphs()` and `parseInlineMarkdown()` helpers
- `lib/buildBookNav.ts` — `buildBookNav(slug, book)` converts a book entry into `NavItem[]`
- `components/RichText.tsx` — renders plain text with `*italic*` support and `\n\n`-separated paragraphs

Books with `hasMicrosite: true` get full `/books/[slug]/` pages. Books with `hasMicrosite: false` appear only as external links in the nav (pointing to their `amazonUrl`).

**Storage mode:** uses `local` storage during development (no env vars needed). Set `KEYSTATIC_GITHUB_CLIENT_ID` in the environment to switch to GitHub storage for production. Also requires: `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `GITHUB_REPO_OWNER`, `GITHUB_REPO_NAME`.

### CSS approach

All site styles live in `app/globals.css` (alongside a Tailwind v4 `@import "tailwindcss"` at the top). The original Decentium template CSS was migrated there rather than using Tailwind utilities. Key classes: `.bgded.overlay`, `.hoc`, `.wrapper`, `.row1`/`.row3`/`.row5`, `.btn`, `.imgl`, `.borderedbox`. Responsive breakpoints: 900px (mobile nav), 750px (stack floats), 650px (slider/font).

### Slider

`components/HeroSlider.tsx` uses Embla Carousel with `loop: true` and auto-advances every 4s. Accepts typed `Slide[]` — either `{ type: 'image', src, alt }` or `{ type: 'quote', quote, attribution, ctaLabel?, ctaHref? }`. Dot nav is a vertical column positioned top-right of the slider wrapper.

### Contact form

`components/ContactForm.tsx` is client-only. On submit it POSTs to `app/api/contact/route.ts`, which sends an email via **Resend**. Requires three env vars in `.env.local`: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (must be an address on a Resend-verified domain).

### Image assets

All book cover images are in `/public/books/`. The only image remaining in `/public/` root that is actively used is `nancy-profile.png` (homepage slider). `UnspeakableActs_BookCover.jpeg` in `/public/` root is an unused orphan — the site now reads the UA cover from `/public/books/unspeakable-acts-coverimage.jpeg` via the CMS. New cover images uploaded via Keystatic are stored in `/public/books/` automatically.

### SEO

Production URL: `https://www.nancyprincenthal.com` — stored as a default in `lib/site.ts` (`SITE_URL`). Override at deploy time with `NEXT_PUBLIC_SITE_URL` env var.

**Done:**
- `app/sitemap.ts` — dynamic sitemap covering all pages and microsite book sub-pages (synopsis, advance-praise, per-review URLs via `sourceToSlug`)
- `app/robots.ts` — allows all crawlers, disallows `/keystatic`, links to sitemap

**Remaining work:**

**Phase 1 — Open Graph defaults** (`app/layout.tsx` + per-page overrides):
- Add `metadataBase: new URL(SITE_URL)` to root layout metadata
- Add `openGraph: { type: 'website', siteName: 'Nancy Princenthal', images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] }` to root layout — child pages inherit images automatically
- Add `twitter: { card: 'summary_large_image', images: ['/og-image.jpg'] }` to root layout
- Add `openGraph: { title, description }` overrides to `app/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`
- Extend `generateMetadata` in `app/books/[slug]/page.tsx` with `openGraph: { type: 'book', images: [book.coverImage] }` and matching `twitter` fields
- **Needs from client:** a 1200×630 px OG image placed at `/public/og-image.jpg` (current `nancy-profile.png` is square)

**Phase 2 — JSON-LD structured data** (inline `<script type="application/ld+json">` in JSX, no package needed):
- `app/about/page.tsx` — `Person` schema: name, jobTitle, image (`/nancy-profile.png`), worksFor Art in America, `sameAs: []` (client to supply URLs)
- `app/books/[slug]/page.tsx` — `Book` schema: name, author, datePublished, publisher, image, potentialAction ReadAction → `book.amazonUrl`. All fields already in the book object; only add `description` when `book.metaDescription` is non-empty

**Phase 3 — Canonical URLs and sub-page descriptions:**
- Add `alternates: { canonical: \`${SITE_URL}/[path]\` }` to all pages including dynamic book sub-pages
- Generate descriptions for synopsis/advance-praise/review pages in their `generateMetadata` (derive from existing book data — no new CMS fields needed)
- **Client content task:** fill `metaDescription` in Keystatic for Agnes Martin, Hannah Wilke, The Deconstructive Impulse
