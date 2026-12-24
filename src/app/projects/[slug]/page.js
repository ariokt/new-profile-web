import Navbar from "@/sections/navbar";
import data from "../../../../dataProjects";
import Image from 'next/image';
import { notFound } from 'next/navigation'
import Footer from "@/sections/footer";

// Prerender every project page at build time.
export function generateStaticParams() {
    return data.map(({ id }) => ({ slug: id }));
}

// Unknown slugs must stay 404; otherwise the not-found page is cached and served as 200.
export const dynamicParams = false;

function getPageData(params) {
    const pageData = data.find(item => item.id === params);
    return pageData;    
}

export default function Page({ params }) {
    const data = getPageData(params.slug);
    if (data) {
        return (
            <main className="bg-blue-200 h-fit" >
                <Navbar />
                <div className='pt-24 pb-16 px-8 md:pt-28 md:pb-20 md:px-20 lg:py-28 lg:px-28 xl:py-32 xl:px-32 h-fit flex flex-col gap-8 items-center'>
                    <h1 className="text-2xl">{data.name}</h1>
                    <h2 className="text-xl font-bold">Tech Used: {data.tech}</h2>
                    {data.photos.map((item,y) => 
                    (
                        <Image alt={`${data.name} screenshot ${y + 1}`} src={item} width={800} sizes="(min-width: 864px) 800px, calc(100vw - 64px)" priority={y === 0} key={y}/>
                    ))}
                </div>
                <Footer />
            </main>
        )        
    } else {
        notFound();
    }
}