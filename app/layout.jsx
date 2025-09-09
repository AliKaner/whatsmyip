import { Tektur } from 'next/font/google'
import './globals.css'

const tektur = Tektur({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: 'IP Tracker',
  description: 'Your public IP address with particle effects',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={tektur.className}>
        {children}
      </body>
    </html>
  )
}