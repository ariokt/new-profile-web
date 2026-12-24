import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import logoOnDark from '@/assets/logo/logo-on-dark.webp';
import logoOnLight from '@/assets/logo/logo-on-light.webp';
import NavLink from './NavLink';
import NavShell from './NavShell';
import Icon from '@/components/Icon';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

// Outline icons drawn with strokes, so they follow the link colour.
const Outline = ({ children }) => (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {children}
    </svg>
);

const HomeIcon = () => (
    <Outline>
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </Outline>
);

const ResumeIcon = () => (
    <Outline>
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H8" />
    </Outline>
);

const GalleryIcon = () => (
    <Outline>
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </Outline>
);

// On desktop the pill matches the 75% wide content column below, so their edges line up.
const Navbar = ({ surface = "light" }) => {
    return (
        <header className="fixed inset-x-0 top-3 z-50 px-4 md:top-5">
            <NavShell surface={surface}>
                {/* AW monogram drawn as one rising line ending in an arrow: always learning, always growing.
                    Two colour variants; CSS shows the one that suits the navbar's current background. */}
                <Link href="/" prefetch={false} className="nav-logo-link ml-3 flex shrink-0 items-center justify-self-start rounded-full">
                    <Image src={logoOnLight} alt="" width={36} height={36} unoptimized className="nav-logo-mark nav-logo-mark--light xl:h-10 xl:w-10" />
                    <Image src={logoOnDark} alt="" width={36} height={36} unoptimized className="nav-logo-mark nav-logo-mark--dark xl:h-10 xl:w-10" />
                    <span className="sr-only">Ario Waskita, home</span>
                </Link>
                <div className="flex items-center gap-1">
                    <NavLink href="/" label="Home"><HomeIcon /></NavLink>
                    <a
                        className="nav-item nav-link"
                        href="https://drive.google.com/file/d/1ZSpDDLkirP9VY-Cwsid_KY-7Wg5GY-kq/view?usp=share_link"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <ResumeIcon />
                        <span className="sr-only sm:not-sr-only">Resume</span>
                    </a>
                    <NavLink href="/gallery" label="Gallery"><GalleryIcon /></NavLink>
                </div>
                <a
                    className="nav-item nav-cta justify-self-end border"
                    href="https://wa.me/6287783871011"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Icon icon={faWhatsapp} size="lg" />
                    <span className="sr-only lg:not-sr-only">WhatsApp Me</span>
                </a>
            </NavShell>
        </header>
    )
}

export default Navbar
