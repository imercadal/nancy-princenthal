import type { MetadataRoute } from 'next'
import { getAllBookSlugs, getBookBySlug } from '@/lib/books'
import { sourceToSlug } from '@/lib/buildBookNav'
import { SITE_URL } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllBookSlugs()

  const bookEntries: MetadataRoute.Sitemap = []
  for (const slug of slugs) {
    const book = await getBookBySlug(slug)
    if (!book || !book.hasMicrosite) continue

    bookEntries.push(
      { url: `${SITE_URL}/books/${slug}`, priority: 0.9, changeFrequency: 'weekly' },
      { url: `${SITE_URL}/books/${slug}/synopsis`, priority: 0.7, changeFrequency: 'monthly' },
      { url: `${SITE_URL}/books/${slug}/advance-praise`, priority: 0.6, changeFrequency: 'monthly' },
      ...book.internalReviews.map((r) => ({
        url: `${SITE_URL}/books/${slug}/reviews/${sourceToSlug(r.source)}`,
        priority: 0.6 as const,
        changeFrequency: 'monthly' as const,
      }))
    )
  }

  return [
    { url: `${SITE_URL}/`, priority: 1.0, changeFrequency: 'daily' },
    { url: `${SITE_URL}/about`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${SITE_URL}/contact`, priority: 0.5, changeFrequency: 'yearly' },
    ...bookEntries,
  ]
}
