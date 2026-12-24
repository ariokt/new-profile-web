import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Navbar from "@/sections/navbar";
import Footer from "@/sections/footer";
import data from "../../../../dataProjects";

// Prerender every project page at build time.
export function generateStaticParams() {
    return data.map(({ id }) => ({ slug: id }));
}

// Unknown slugs must stay 404; otherwise the not-found page is cached and served as 200.
export const dynamicParams = false;

const pad = (n) => String(n).padStart(2, '0');

export default function Page({ params }) {
    const index = data.findIndex(item => item.id === params.slug);
    if (index === -1) notFound();

    const project = data[index];
    const tech = project.tech.split(',').map(t => t.trim()).filter(Boolean);
    const total = project.photos.length;

    return (
        <main className="arcade-page">
            <Navbar surface="dark" />
            <div className="relative mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-20 pt-28 md:pb-28 md:pt-36">
                <header className="flex flex-col gap-5">
                    <Link href="/#projects" className="arcade-back">
                        <span aria-hidden="true">&larr;</span> Back to projects
                    </Link>
                    <p className="arcade-eyebrow">
                        Project {pad(index + 1)} / {pad(data.length)}
                    </p>
                    <h1 className="text-3xl font-bold text-white md:text-5xl">{project.name}</h1>
                    <div className="flex flex-col gap-3">
                        <h2 className="arcade-label">Loadout</h2>
                        <ul className="flex flex-wrap gap-2" aria-label="Tech used">
                            {tech.map(t => <li key={t} className="arcade-chip">{t}</li>)}
                        </ul>
                    </div>
                </header>

                <ol className="flex flex-col gap-10">
                    {project.photos.map((photo, i) => (
                        <li key={i}>
                            <figure className="flex flex-col gap-3">
                                <div className="arcade-frame">
                                    <Image
                                        src={photo}
                                        alt={`${project.name} screenshot ${i + 1}`}
                                        className="block h-auto w-full"
                                        sizes="(min-width: 1024px) 976px, calc(100vw - 52px)"
                                        priority={i === 0}
                                    />
                                </div>
                                <figcaption className="arcade-caption">
                                    Screen {pad(i + 1)} / {pad(total)}
                                </figcaption>
                            </figure>
                        </li>
                    ))}
                </ol>
            </div>
            <Footer />
        </main>
    );
}
