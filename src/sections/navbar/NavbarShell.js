'use client';
import { useEffect, useState } from 'react';

const NavbarShell = ({ children }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY >= 50);

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [])

    return (
        <nav className={"navbar flex items-center justify-between px-4 md:px-24 lg:px-36 py-4 fixed w-full h-fit " + (scrolled ? "active" : "inactive") }>
            {children}
        </nav>
    )
}

export default NavbarShell
