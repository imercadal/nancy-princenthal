import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nancy Princenthal',
  description: 'New York-based writer and art critic.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
