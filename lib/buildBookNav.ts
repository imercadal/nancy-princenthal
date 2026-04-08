import type { NavItem } from './nav'

type BookNavInput = {
  internalReviews: ReadonlyArray<{ source: string }>
  externalReviews: ReadonlyArray<{ label: string; url: string | null }>
  externalExcerpts: ReadonlyArray<{ label: string; url: string | null }>
  eventsEnabled: boolean
}

function sourceToSlug(source: string): string {
  return source.toLowerCase().replace(/\s+/g, '-')
}

export function buildBookNav(slug: string, book: BookNavInput): NavItem[] {
  const base = `/books/${slug}`

  const reviewsChildren: NavItem[] = [
    ...book.internalReviews.map((r) => ({
      label: r.source,
      href: `${base}/reviews/${sourceToSlug(r.source)}`,
    })),
    ...book.externalReviews
      .filter((r) => r.url)
      .map((r) => ({
        label: r.label,
        href: r.url as string,
        external: true as const,
      })),
  ]

  const excerptChildren: NavItem[] = book.externalExcerpts
    .filter((e) => e.url)
    .map((e) => ({
      label: e.label,
      href: e.url as string,
      external: true as const,
    }))

  return [
    { label: 'Home', href: base },
    { label: 'Synopsis', href: `${base}/synopsis` },
    { label: 'Advance Praise', href: `${base}/advance-praise` },
    ...(reviewsChildren.length > 0
      ? [{ label: 'Reviews', children: reviewsChildren }]
      : []),
    ...(excerptChildren.length > 0
      ? [{ label: 'Excerpts', children: excerptChildren }]
      : []),
    ...(book.eventsEnabled ? [{ label: 'Events', href: `${base}/events` }] : []),
  ]
}

export { sourceToSlug }
