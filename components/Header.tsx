import Link from 'next/link'
import NavDesktop from './NavDesktop'
import NavMobile from './NavMobile'
import type { NavItem } from '@/lib/nav'

type HeaderProps = {
  logoTitle: string
  logoHref: string
  nav: NavItem[]
}

export default function Header({ logoTitle, logoHref, nav }: HeaderProps) {
  return (
    <div className="wrapper row1">
      <header id="header" className="hoc clear">
        <div id="logo" className="fl_left">
          <h1>
            <Link href={logoHref}>
              {logoTitle}
            </Link>
          </h1>
        </div>
        <nav id="mainav" className="fl_right">
          <NavDesktop nav={nav} />
          <NavMobile nav={nav} />
        </nav>
      </header>
    </div>
  )
}
