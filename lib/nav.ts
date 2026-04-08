export type NavItem = {
  label: string
  href?: string
  external?: boolean
  children?: NavItem[]
  disabled?: boolean
}

const baseNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const artnewsNav: NavItem = {
  label: 'ARTnews',
  href: 'https://www.artnews.com/author/nancy-princenthal/',
  external: true,
}

/**
 * Builds the main site nav with the Books dropdown populated from the CMS.
 * Call this in async server components instead of importing `mainNav` directly.
 */
export async function buildMainNav(): Promise<NavItem[]> {
  const { getAllBooks } = await import('./books')
  const books = await getAllBooks()

  const sortedBooks = [...books].sort(
    (a, b) => (b.entry.publishYear ?? 0) - (a.entry.publishYear ?? 0)
  )

  const booksDropdown: NavItem = {
    label: 'Books',
    children: sortedBooks.map(({ slug, entry }) => {
      const label = entry.publishYear
        ? `${entry.title} (${entry.publishYear})`
        : entry.title
      if (entry.hasMicrosite) {
        return { label, href: `/books/${slug}` }
      }
      return { label, href: entry.amazonUrl ?? '#', external: true }
    }),
  }

  return [...baseNav, booksDropdown, artnewsNav]
}

/** @deprecated Use buildMainNav() in async server components */
export const mainNav: NavItem[] = [
  ...baseNav,
  {
    label: 'Books',
    children: [
      { label: 'Unspeakable Acts (2019)', href: '/books/unspeakable-acts' },
      {
        label: 'Agnes Martin: Her Life and Art (2015)',
        href: 'https://www.amazon.com/gp/product/0500093903',
        external: true,
      },
      {
        label: 'The Deconstructive Impulse (2011)',
        href: 'https://www.amazon.com/gp/product/3791351206',
        external: true,
      },
      {
        label: 'Hannah Wilke (2010)',
        href: 'https://www.amazon.com/Hannah-Wilke-Nancy-Princenthal/dp/3791339729',
        external: true,
      },
    ],
  },
  artnewsNav,
]

