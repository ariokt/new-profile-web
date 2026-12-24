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

const pad = (n) => String(n).padStart(2, '0');

// Wide (20:9) shots span both columns and 4:3 shots sit side by side, so no photo is cropped.
const WIDE_SIZES = "(min-width: 1024px) 976px, calc(100vw - 52px)";
const HALF_SIZES = "(min-width: 1024px) 476px, (min-width: 768px) calc(50vw - 38px), calc(100vw - 52px)";

export default function Gallery() {
  const images = [{src:img1, alt:"Annual Ray White & Loan Market", wide: true},
                  {src:img2, alt:"Annual Ray White & Loan Market", wide: true},
                  {src:img3, alt:"Annual Ray White & Loan Market", wide: true},
                  {src:img4, alt:"Ulang Tahun Me ke 25"},
                  {src:img5, alt:"Ulang Tahun Me ke 25"}];

  return (
    <main className="arcade-page">
      <Navbar surface="dark" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-20 pt-28 md:pb-28 md:pt-36">
        <header className="flex flex-col gap-4">
          <p className="arcade-eyebrow">Save points · {pad(images.length)} shots</p>
          <h1 className="text-3xl font-bold text-white md:text-5xl">Gallery</h1>
          <p className="text-neutral-400">Moments outside the code. Tap a photo to open it.</p>
        </header>

        <h2 className="sr-only">Photos</h2>
        <Lightbox className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
          {images.map((item, y) => (
            // LightGallery copies src/srcset/sizes from its items, so the full-size URL lives on the tile.
            <figure
              data-src={`/_next/image?url=${encodeURIComponent(item.src.src)}&w=1920&q=75`}
              className={`arcade-tile flex flex-col gap-3 ${item.wide ? 'md:col-span-2' : ''}`}
              key={y}
            >
              <div className="arcade-frame">
                <Image
                  alt={item.alt}
                  src={item.src}
                  className="block h-auto w-full"
                  sizes={item.wide ? WIDE_SIZES : HALF_SIZES}
                  priority={y === 0}
                />
              </div>
              <figcaption className="arcade-caption">
                {pad(y + 1)} / {pad(images.length)} · {item.alt}
              </figcaption>
            </figure>
          ))}
        </Lightbox>
      </div>
      <Footer />
    </main>
  );
}
