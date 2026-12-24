import React from 'react';
import Lightbox from '@/components/Lightbox';
import Image from 'next/image';
import img1 from "../../assets/gallery/annual1.jpg";
import img2 from "../../assets/gallery/annual2.jpg";
import img3 from "../../assets/gallery/annual3.jpg";
import img4 from "../../assets/gallery/bd1.jpg";
import img5 from "../../assets/gallery/bd2.jpeg";

import Navbar from '../../sections/navbar';
import Footer from '../../sections/footer';

export default function Gallery() {
  const images = [{src:img1, alt:"Annual Ray White & Loan Market"}, 
                  {src:img2, alt:"Annual Ray White & Loan Market"}, 
                  {src:img3, alt:"Annual Ray White & Loan Market"}, 
                  {src:img4, alt:"Ulang Tahun Me ke 25", priority: true}, 
                  {src:img5, alt:"Ulang Tahun Me ke 25"}];

  return (
    <main className="bg-blue-200 h-fit" >
      <Navbar />
      <div className='pt-24 pb-16 px-8 md:pt-28 md:pb-20 md:px-20 lg:py-28 lg:px-28 xl:py-32 xl:px-32 h-fit'>
        <Lightbox
            className="custom-wrapper-class grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-8"
        >
          {images.map((item,y) => 
          (
            // LightGallery copies src/srcset/sizes from its items, so the full-size URL lives on a wrapper.
            <div data-src={`/_next/image?url=${encodeURIComponent(item.src.src)}&w=1920&q=75`} className='cursor-pointer' key={y}>
                <Image alt={item.alt} src={item.src} width={800} sizes="(min-width: 1280px) calc((100vw - 320px) / 3), (min-width: 1024px) calc((100vw - 288px) / 3), (min-width: 768px) calc((100vw - 192px) / 2), calc(100vw - 64px)" priority={item.priority} fetchPriority={item.priority ? 'high' : y < 4 ? 'low' : undefined} loading={item.priority ? undefined : y < 4 ? 'eager' : 'lazy'}/>
            </div>
          ))}
        </Lightbox>
      </div>
      <Footer />
    </main>
  )
}