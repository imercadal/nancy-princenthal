import Link from 'next/link'

type BreadcrumbProps = {
  label: string
  href: string
}

export default function Breadcrumb({ label, href }: BreadcrumbProps) {
  return (
    <div id="breadcrumb" className="hoc clear">
      <ul>
        <li>
          <Link href={href}>{label}</Link>
        </li>
      </ul>
    </div>
  )
}
