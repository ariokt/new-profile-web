'use client';
import { useEffect, useState } from 'react';

// Transparent at the top of the page, the dark pill once the visitor scrolls.
// Only toggles a data attribute; colours for both states live in index.css.
const NavShell = ({ surface, children }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 16);

        update(); // the page may load already scrolled (back navigation, reload)
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    return (
        <nav
            aria-label="Main"
            data-scrolled={scrolled}
            data-surface={surface}
            // Three columns (1fr auto 1fr) keep the menu centred whatever the widths of the logo and the button.
            className="site-nav mx-auto grid max-w-5xl grid-cols-[1fr_auto_1fr] lg:w-[75vw] lg:max-w-[1440px] items-center gap-2 rounded-full border p-2"
        >
            {children}
        </nav>
    );
};

export default NavShell;
