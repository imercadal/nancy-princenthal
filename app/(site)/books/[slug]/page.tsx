import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import HeroSlider, { type Slide } from '@/components/HeroSlider'
import { getBookBySlug, getAllBooks } from '@/lib/books'
import { buildBookNav } from '@/lib/buildBookNav'

export async function generateStaticParams() {
  const books = await getAllBooks()
  return books
    .filter(({ entry }) => entry.hasMicrosite)
    .map(({ slug }) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<'/books/[slug]'>
): Promise<Metadata> {
  const { slug } = await props.params
  const book = await getBookBySlug(slug)
  if (!book) return {}
  return {
    title: `${book.title}${book.subtitle ? ` | ${book.subtitle}` : ''}`,
    description: book.metaDescription ?? undefined,
  }
}

export default async function BookHomePage(props: PageProps<'/books/[slug]'>) {
  const { slug } = await props.params
  const book = await getBookBySlug(slug)

  if (!book || !book.hasMicrosite) {
    notFound()
  }

  const nav = buildBookNav(slug, book)

  const slides: Slide[] = book.slides.map((slide) => {
    if (slide.discriminant === 'image') {
      return {
        type: 'image',
        src: book.coverImage ?? '',
        alt: book.coverImageAlt ?? '',
      }
    }
    const q = slide.value
    return {
      type: 'quote',
      quote: q.quoteText,
      attribution: q.attribution,
      ...(q.ctaLabel && q.ctaUrl
        ? { ctaLabel: q.ctaLabel, ctaHref: q.ctaUrl }
        : {}),
    }
  })

  // Split intro text around the optional link label
  const introText = book.introText ?? ''
  const introLinkLabel = book.introLinkLabel ?? ''
  const introLinkUrl = book.introLinkUrl ?? ''
  const linkIdx = introLinkLabel ? introText.indexOf(introLinkLabel) : -1

  return (
    <div className="bgded overlay" id="top">
      <Header
        logoTitle="Nancy Princenthal"
        logoHref={`/books/${slug}`}
        nav={nav}
      />
      <div id="pageintro" className="hoc clear">
        {introText && (
          <p className="page-intro-text">
            {linkIdx >= 0 ? (
              <>
                {introText.slice(0, linkIdx)}
                <a href={introLinkUrl} target="_blank" rel="noopener noreferrer">
                  {introLinkLabel}
                </a>
                {introText.slice(linkIdx + introLinkLabel.length)}
              </>
            ) : (
              introText
            )}
          </p>
        )}
        {slides.length > 0 && <HeroSlider slides={slides} />}
      </div>
    </div>
  )
}
