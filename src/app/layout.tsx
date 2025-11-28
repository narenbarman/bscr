import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'BSCREDIT',
  description: 'Manage customer credits',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}