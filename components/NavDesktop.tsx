'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import type { NavItem } from '@/lib/nav'

function NavItemEl({ item }: { item: NavItem }) {
  const pathname = usePathname()
  const isActive = item.href ? pathname === item.href : false
  const [isOpen, setIsOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleMouseEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setIsOpen(true)
  }

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setIsOpen(false), 150)
  }

  if (item.children) {
    return (
      <li
        data-open={isOpen || undefined}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <span className="nav-label">{item.label}</span>
        <ul>
          {item.children.map((child) => (
            <NavItemEl key={child.label} item={child} />
          ))}
        </ul>
      </li>
    )
  }

  if (item.disabled || !item.href) {
    return (
      <li>
        <span className="nav-label" style={{ opacity: 0.5, cursor: 'default' }}>
          {item.label}
        </span>
      </li>
    )
  }

  if (item.external) {
    return (
      <li>
        <a href={item.href} target="_blank" rel="noopener noreferrer">
          {item.label}
        </a>
      </li>
    )
  }

  return (
    <li>
      <Link href={item.href} className={isActive ? 'active' : undefined}>
        {item.label}
      </Link>
    </li>
  )
}

export default function NavDesktop({ nav }: { nav: NavItem[] }) {
  return (
    <ul>
      {nav.map((item) => (
        <NavItemEl key={item.label} item={item} />
      ))}
    </ul>
  )
}
