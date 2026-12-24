import { notFound } from "next/navigation";
import data from "../../../../dataProjects";
import { baseOpenGraph } from '@/lib/seo';

export function generateMetadata({ params }) {
  const project = data.find(item => item.id === params.slug);
  if (!project) notFound();

  const title = `${project.name} | Ario Waskita`;
  const description = `${project.name}: a frontend project by Ario Waskita, Frontend Engineer, built with ${project.tech}.`;
  const url = `/projects/${params.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      ...baseOpenGraph,
      url,
      title,
      description,
    },
  }
}

export default function ProjectLayout({ children }) {
  return children;
}
