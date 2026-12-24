import { baseOpenGraph } from '@/lib/seo';

const TITLE = 'Gallery | Ario Waskita';
const DESCRIPTION = 'Photos of Ario Waskita, Frontend Engineer, at work events and team celebrations.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    ...baseOpenGraph,
    url: '/gallery',
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default function GalleryLayout({ children }) {
  return children;
}
