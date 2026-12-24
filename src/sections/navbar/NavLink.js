'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Client only for the active state; the rest of the navbar stays a Server Component.
const NavLink = ({ href, label, children }) => {
    const active = usePathname() === href;

    return (
        <Link
            href={href}
            prefetch={false}
            aria-current={active ? 'page' : undefined}
            className="nav-item nav-link"
        >
            {children}
            <span className="sr-only sm:not-sr-only">{label}</span>
        </Link>
    );
};

export default NavLink;
