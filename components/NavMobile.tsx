'use client'

import { useRouter, usePathname } from 'next/navigation'
import type { NavItem } from '@/lib/nav'

function flattenNav(items: NavItem[]): { label: string; href: string; external?: boolean }[] {
  const result: { label: string; href: string; external?: boolean }[] = []
  for (const item of items) {
    if (item.children) {
      result.push(...flattenNav(item.children))
    } else if (item.href && !item.disabled) {
      result.push({ label: item.label, href: item.href, external: item.external })
    }
  }
  return result
}

export default function NavMobile({ nav }: { nav: NavItem[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const options = flattenNav(nav)

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const val = e.target.value
    if (val.startsWith('http')) {
      window.open(val, '_blank', 'noopener,noreferrer')
    } else {
      router.push(val)
    }
  }

  return (
    <div id="mobilenav">
      <select value={pathname} onChange={handleChange} aria-label="Navigation">
        {options.map((opt) => (
          <option key={opt.href} value={opt.href}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
