import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className={inter.className + " bg-black text-black"} suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  )
}
