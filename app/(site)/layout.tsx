import '../globals.css'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BackToTop />
      {children}
      <Footer />
    </>
  )
}
