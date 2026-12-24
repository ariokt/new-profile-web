import data from "../../dataProjects";
import { SITE_URL } from '@/lib/seo';

// Served at /sitemap.xml so search engines find every page, including each project.
export default function sitemap() {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/gallery`, changeFrequency: 'yearly', priority: 0.5 },
    ...data.map(({ id }) => ({ url: `${SITE_URL}/projects/${id}`, changeFrequency: 'yearly', priority: 0.7 })),
  ];
}
