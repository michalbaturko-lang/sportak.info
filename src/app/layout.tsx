import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sportak.info - Sportovní web',
  description: 'Sportovní web Sportak.info - vytvořil Míša. Novinky, týmy, hráči a výsledky z Premier League a Tipsport extraligy.',
  keywords: 'fotbal, Premier League, hokej, Tipsport extraliga, sport, výsledky, týmy, hráči, stadiony',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="cs">
      <body className="font-sans">{children}</body>
    </html>
  )
}
