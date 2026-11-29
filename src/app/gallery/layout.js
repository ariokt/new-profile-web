export const metadata = {
  title: 'Ario Waskita | Working Gallery',
  description: 'Ario Waskita Working Gallery',
  keywords: ['Ario Waskita', 'Front End Developer', 'Front End Engineer', 'Software Engineer', 'Next.js', 'React', 'JavaScript'],
  metadataBase: new URL('https://ariowaskita.vercel.app'),
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    title: 'Ario Waskita | Working Gallery',
    description: 'Ario Waskita Working Gallery',
  },
}

export default function GalleryLayout({ children }) {
  return children;
}