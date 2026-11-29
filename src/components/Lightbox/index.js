'use client';
import { useEffect, useRef } from 'react';
import { onIdleAfterLoad } from '@/lib/idle';

const Lightbox = ({ className, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let lightbox;

    const cancelIdle = onIdleAfterLoad(async () => {
      const { default: lightGallery } = await import('@/lib/lightbox');
      if (!cancelled && ref.current) lightbox = lightGallery(ref.current);
    });

    return () => {
      cancelled = true;
      cancelIdle();
      lightbox?.destroy();
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
};

export default Lightbox;
