import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Breadcrumb from '@/components/Breadcrumb'
import RichText from '@/components/RichText'
import { getBookBySlug, getAllBooks } from '@/lib/books'
import { buildBookNav } from '@/lib/buildBookNav'

export async function generateStaticParams() {
  const books = await getAllBooks()
  return books
    .filter(({ entry }) => entry.hasMicrosite)
    .map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<'/books/[slug]/synopsis'>
): Promise<Metadata> {
  const { slug } = await props.params
  const book = await getBookBySlug(slug)
  if (!book) return {}
  return { title: `${book.title} | Synopsis` }
}

export default async function BookSynopsisPage(
  props: PageProps<'/books/[slug]/synopsis'>
) {
  const { slug } = await props.params
  const book = await getBookBySlug(slug)

  if (!book || !book.hasMicrosite) {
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
          <h1>Synopsis</h1>
          {book.synopsis ? <RichText text={book.synopsis} /> : null}
        </main>
      </div>
    </>
  )
}
