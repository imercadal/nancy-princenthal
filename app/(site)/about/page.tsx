import type { Metadata } from 'next'
import Image from 'next/image'
import Header from '@/components/Header'
import Breadcrumb from '@/components/Breadcrumb'
import { buildMainNav } from '@/lib/nav'

export const metadata: Metadata = {
  title: 'Nancy Princenthal | About',
  description:
    'About Nancy Princenthal — New York-based writer, author of Agnes Martin: Her Life and Art, and Contributing Editor at Art in America.',
}

export default async function AboutPage() {
  const nav = await buildMainNav()
  return (
    <>
      <div className="bgded overlay" id="top">
        <Header logoTitle="Nancy Princenthal" logoHref="/" nav={nav} />
        <Breadcrumb label="HOME" href="/" />
      </div>

      <div className="wrapper row3">
        <main className="hoc container clear">
          <h1>Nancy Princenthal</h1>
          <Image
            src="/nancy-profile.png"
            alt="Nancy Princenthal portrait"
            width={300}
            height={300}
            className="imgl borderedbox inspace-5"
          />
          <p>
            Nancy Princenthal is a New York-based writer whose book{' '}
            <em>Agnes Martin: Her Life and Art</em> (Thames &amp; Hudson, 2015) received the 2016
            PEN/Jacqueline Bograd Weld Award for Biography. A former Senior Editor of{' '}
            <em>Art in America</em>, where she remains a Contributing Editor, she has also written
            for the <em>New York Times</em> and many other publications. Princenthal is the author
            of <em>Hannah Wilke</em> (Prestel, 2010), and a co-author of two recent books on women
            artists. Her essays have appeared in monographs on artists including Doris Salcedo,
            Robert Mangold and Alfredo Jaar. Having taught at the Center for Curatorial Studies,
            Bard College; Princeton University; and Yale University, she is currently on the faculty
            of the MFA Art Writing program at the School of Visual Arts. Princenthal&apos;s book{' '}
            <em>Unspeakable Acts: Women, Art, and Sexual Violence in the 1970s</em> was published in
            October 2019 by Thames &amp; Hudson.
          </p>
        </main>
      </div>
    </>
  )
}
