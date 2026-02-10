import Footer from '@/components/footer'
import NavBar from '@/components/nav-bar'
import type { Metadata } from 'next'
import { Urbanist } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const urbanist = Urbanist({
  variable: '--font-urbanist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Ecommerce Store',
  description: 'Ecommerce Store',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={`${urbanist.className} antialiased`}>
        <Toaster />
        <div className='mx-auto max-w-(--breakpoint-xl) px-4 sm:px-5 md:px-6'>
          <NavBar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
