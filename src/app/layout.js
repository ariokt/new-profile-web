import './globals.css';
// Section styles live here so every page ships one CSS file instead of several blocking ones.
import '../components/whatsappme/index.css';
import '../sections/navbar/index.css';
import '../sections/herosection/index.css';
import '../sections/quotesection/index.css';
import '../sections/aboutmesection/index.css';
import '../sections/projectsection/index.css';
import '../sections/footer/index.css';
import '../components/BackToTop/index.css';
import '../styles/arcade.css';
import localFont from 'next/font/local';

// Inter variable, subset to Latin and weights 400-700: 28 KB instead of the 48 KB Google Fonts build.
const inter = localFont({
  src: '../assets/fonts/inter-latin-400-700.woff2',
  weight: '400 700',
  display: 'swap',
})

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
