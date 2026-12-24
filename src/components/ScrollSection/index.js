'use client';
import { useRef } from 'react';
import { useScrollTimeline } from '@/lib/useScrollTimeline';
import { animations } from './animations';

// Thin client wrapper: the section content stays a Server Component passed as children.
const ScrollSection = ({ animation, className, children }) => {
  const ref = useRef(null);
  const { build, skipIfVisible, scrollTrigger } = animations[animation];

  useScrollTimeline(ref, build, { skipIfVisible, scrollTrigger });

  return <section ref={ref} className={className}>{children}</section>;
};

export default ScrollSection;
