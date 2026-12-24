'use client';
import { useRef } from 'react';
import { useScrollTimeline } from '@/lib/useScrollTimeline';
import { animations } from './animations';

// Thin client wrapper: the section content stays a Server Component passed as children.
const ScrollSection = ({ animation, id, className, children }) => {
  const ref = useRef(null);
  const { build, skipIfVisible, scrollTrigger } = animations[animation];

  useScrollTimeline(ref, build, { skipIfVisible, scrollTrigger });

  return <section ref={ref} id={id} className={className}>{children}</section>;
};

export default ScrollSection;
