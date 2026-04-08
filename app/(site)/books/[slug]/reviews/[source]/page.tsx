import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Breadcrumb from '@/components/Breadcrumb'
import RichText from '@/components/RichText'
import { getBookBySlug, getAllBookSlugs } from '@/lib/books'
import { buildBookNav, sourceToSlug } from '@/lib/buildBookNav'

export async function generateStaticParams() {
  const slugs = await getAllBookSlugs()
  const params: Array<{ slug: string; source: string }> = []
  for (const slug of slugs) {
    const book = await getBookBySlug(slug)
    if (!book || !book.hasMicrosite) continue
    for (const review of book.internalReviews) {
      params.push({ slug, source: sourceToSlug(review.source) })
    }
  }
  return params
}

export async function generateMetadata(
  props: PageProps<'/books/[slug]/reviews/[source]'>
): Promise<Metadata> {
  const { slug, source } = await props.params
  const book = await getBookBySlug(slug)
  if (!book) return {}
  const review = book.internalReviews.find(
    (r) => sourceToSlug(r.source) === source
  )
  return {
    title: `${book.title} | ${review?.source ?? 'Review'}`,
  }
}

export default async function BookReviewPage(
  props: PageProps<'/books/[slug]/reviews/[source]'>
) {
  const { slug, source } = await props.params
  const book = await getBookBySlug(slug)

  if (!book || !book.hasMicrosite) {
    notFound()
  }

  const review = book.internalReviews.find(
    (r) => sourceToSlug(r.source) === source
  )
  if (!review) {
    notFound()
  }

  const nav = buildBookNav(slug, book)

  return (
    <>
      <div className="bgded overlay" id="top">
        <Header
          logoTitle="Nancy Princenthal"
          logoHref={`/books/${slug}`}
          nav={nav}
        />
        <Breadcrumb
          label={`${book.title.toUpperCase()} HOME`}
          href={`/books/${slug}`}
        />
      </div>

      <div className="wrapper row3">
        <main className="hoc container clear">
          <h1>{review.source} REVIEW</h1>
          {review.subtitle && <h2>{review.subtitle}</h2>}
          {review.body && <RichText text={review.body} />}
        </main>
      </div>
    </>
  )
}
