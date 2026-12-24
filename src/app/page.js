import AboutMeSection from '../sections/aboutmesection';
import ProjectSection from '../sections/projectsection';
import HeroSection from '../sections/herosection';
import QuoteSection from '../sections/quotesection';
import Navbar from '../sections/navbar';
import Footer from '../sections/footer';
import Foto from '../assets/ario-waskita-frontend-developer.png';
import { SITE_URL, SITE_NAME, baseOpenGraph } from '@/lib/seo';

const DESCRIPTION = 'Portfolio of Ario Waskita, a Frontend Engineer from Jakarta with 4+ years of experience in React, Next.js, TypeScript, and modern web development.';

export const metadata = {
  title: 'Ario Waskita | Frontend Engineer',
  description: DESCRIPTION,
  keywords: ['Ario Waskita', 'Frontend Engineer', 'Front End Developer', 'Software Engineer', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'Jakarta'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    ...baseOpenGraph,
    url: '/',
    title: 'Ario Waskita | Frontend Engineer',
    description: DESCRIPTION,
  },
}

// Structured data: tells Google the site's name (shown above the result) and who it belongs to.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      jobTitle: 'Frontend Engineer',
      description: DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}${Foto.src}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
      knowsAbout: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'TanStack Query', 'Redux', 'Tailwind CSS'],
      sameAs: [
        'https://www.linkedin.com/in/ario-waskita-318b3a151/',
        'https://github.com/ariokt',
      ],
    },
  ],
};

export default function Home() {
  return (
    <main className='bg-black'>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <HeroSection />
      <QuoteSection />
      <AboutMeSection />
      <ProjectSection />
      <Footer />
    </main>
  )
}
