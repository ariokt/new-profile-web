'use client';
import { useEffect, useRef, useState } from 'react';

// Arcade-style "back to top" button. Appears after about one screen of scrolling and shows
// scroll progress as an EXP bar. Styles: index.css next to this file.
const BackToTop = () => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setVisible(window.scrollY > window.innerHeight * 0.8);
            // Written straight to the element, so the bar updates without re-rendering React.
            ref.current?.style.setProperty('--progress', max > 0 ? Math.min(window.scrollY / max, 1).toFixed(3) : '0');
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            cancelAnimationFrame(frame);
        };
    }, []);

    const backToTop = () => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        // The button hides at the top, so hand keyboard focus to the first link on the page.
        document.querySelector('.nav-logo-link')?.focus({ preventScroll: true });
    };

    return (
        <button ref={ref} type="button" onClick={backToTop} data-visible={visible} className="back-to-top" aria-label="Back to top">
            <span className="back-to-top__frame">
                <span className="back-to-top__inner">
                    {/* 8-bit arrow, one rect per pixel */}
                    <svg className="back-to-top__arrow" viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
                        <path fill="currentColor" d="M3 0h1v1H3zM2 1h3v1H2zM1 2h5v1H1zM0 3h7v1H0zM2 4h3v3H2z" />
                    </svg>
                    <span className="back-to-top__label" aria-hidden="true">TOP</span>
                    <span className="back-to-top__exp" aria-hidden="true" />
                </span>
            </span>
        </button>
    );
};

export default BackToTop;
