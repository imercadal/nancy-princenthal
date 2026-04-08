import type { Metadata } from 'next'
import Header from '@/components/Header'
import HeroSlider, { type Slide } from '@/components/HeroSlider'
import { buildMainNav } from '@/lib/nav'
import { getAllBooks } from '@/lib/books'

export const metadata: Metadata = {
  title: 'Nancy Princenthal | Home',
  description: 'The official website of Nancy Princenthal, New York-based writer and art critic.',
}

export default async function HomePage() {
  const [nav, books] = await Promise.all([buildMainNav(), getAllBooks()])

  const sortedBooks = [...books].sort(
    (a, b) => (b.entry.publishYear ?? 0) - (a.entry.publishYear ?? 0)
  )

  const slides: Slide[] = [
    { type: 'image', src: '/nancy-profile.png', alt: 'Nancy Princenthal portrait' },
    ...sortedBooks
      .filter(({ entry }) => entry.coverImage)
      .map(({ entry }) => ({
        type: 'image' as const,
        src: entry.coverImage as string,
        alt: entry.coverImageAlt || `${entry.title} book cover`,
      })),
  ]
  return (
    <div className="bgded overlay" id="top">
      <Header
        logoTitle="Nancy Princenthal"
        logoHref="/about"
        nav={nav}
      />
      <div id="pageintro" className="hoc clear">
        <HeroSlider slides={slides} />
      </div>
    </div>
  )
}
