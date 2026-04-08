import type { Metadata } from 'next'
import Header from '@/components/Header'
import Breadcrumb from '@/components/Breadcrumb'
import ContactForm from '@/components/ContactForm'
import { buildMainNav } from '@/lib/nav'

export const metadata: Metadata = {
  title: 'Nancy Princenthal | Contact',
  description: 'Contact Nancy Princenthal.',
}

export default async function ContactPage() {
  const nav = await buildMainNav()
  return (
    <>
      <div className="bgded overlay" id="top">
        <Header logoTitle="Nancy Princenthal" logoHref="/" nav={nav} />
        <Breadcrumb label="HOME" href="/" />
      </div>

      <div className="wrapper row3">
        <main className="hoc container clear">
          <h1>Contact</h1>
          <h2>Write a message to Nancy</h2>
          <ContactForm />
        </main>
      </div>
    </>
  )
}
