import { Analytics } from "@vercel/analytics/next"
import { Schibsted_Grotesk, IM_Fell_Great_Primer, Sono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

// Sans: body text and headings
const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
})

// Serif italic: accent words and links
const serif = IM_Fell_Great_Primer({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-im-fell',
  display: 'swap',
})

// Mono: small uppercase labels, dates, footer
const mono = Sono({
  subsets: ['latin'],
  variable: '--font-sono',
  display: 'swap',
})

export const metadata = {
  title: 'Affan Naveed',
  description:
    'Portfolio of Affan Naveed, a software engineering student building on AWS and looking for entry-level cloud infrastructure roles.',
}

// Runs before React hydrates — prevents flash of wrong theme on reload
const themeScript = `
  (function() {
    try {
      var t = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (t === 'dark' || (!t && prefersDark)) {
        document.documentElement.classList.add('dark');
      }
    } catch(e) {}
  })()
`

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-sm leading-6 antialiased">
       
        <div className="mx-auto flex min-h-screen w-full max-w-[600px] flex-col bg-[var(--bg)] px-4 pt-11 pb-16 transition-colors duration-300 sm:px-9">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  )
}
