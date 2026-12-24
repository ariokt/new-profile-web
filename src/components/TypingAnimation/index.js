'use client';
import { useEffect, useRef, useState } from 'react';

const TYPE_MIN_MS = 45; // typing speed varies per keystroke, like a person typing
const TYPE_MAX_MS = 95;
const AFTER_WORD_MS = 90; // small extra pause after a space or comma
const DELETE_MS = 28; // deleting is faster than typing
const HOLD_MS = 2200; // how long a finished line stays on screen
const NEXT_MS = 400; // pause on the empty line before the next one

const typeDelay = (previousChar) =>
  TYPE_MIN_MS + Math.random() * (TYPE_MAX_MS - TYPE_MIN_MS) + (/[ ,]/.test(previousChar) ? AFTER_WORD_MS : 0);

// Types each line, holds it, backspaces it, then moves to the next.
const TypingAnimation = ({ texts }) => {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Pause while the hero is off screen, so the timers do not run for nothing.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !visible) return;

    const full = texts[index];
    let delay;
    let step;

    if (!deleting && text !== full) {
      delay = typeDelay(text.slice(-1));
      step = () => setText(full.slice(0, text.length + 1));
    } else if (!deleting) {
      delay = HOLD_MS;
      step = () => setDeleting(true);
    } else if (text) {
      delay = DELETE_MS;
      step = () => setText(text.slice(0, -1));
    } else {
      delay = NEXT_MS;
      step = () => {
        setDeleting(false);
        setIndex((index + 1) % texts.length);
      };
    }

    const timer = setTimeout(step, delay);
    return () => clearTimeout(timer);
  }, [texts, index, text, deleting, visible, reducedMotion]);

  // The caret blinks only while waiting; it stays solid while typing or deleting.
  const idle = text === '' || (!deleting && text === texts[index]);
  const longest = texts.reduce((a, b) => (b.length > a.length ? b : a), '');

  return (
    <h2 ref={ref} className="typing-text max-w-full px-6 text-center text-xl font-bold tracking-tight text-white/95 md:text-4xl">
      {/* Screen readers get every line once, instead of a letter-by-letter stream. */}
      <span className="sr-only">{texts.join('. ')}</span>
      {/* Both spans share one grid cell: the invisible longest line reserves the space,
          so the content below never moves as lines grow, shrink or wrap. */}
      <span aria-hidden="true" className="grid">
        <span className="invisible col-start-1 row-start-1">
          {longest}
          <span className="typing-caret" />
        </span>
        {reducedMotion ? (
          <span className="col-start-1 row-start-1">{texts[0]}</span>
        ) : (
          // The whole line is laid out from the start and the untyped rest is only hidden,
          // so each letter appears in its final place. Typing into centred text would
          // otherwise nudge the whole line on every keystroke (and count as layout shift).
          <span className="col-start-1 row-start-1">
            {text}
            <span className="typing-caret" data-idle={idle} />
            <span className="invisible">{texts[index].slice(text.length)}</span>
          </span>
        )}
      </span>
    </h2>
  );
};

export default TypingAnimation;
