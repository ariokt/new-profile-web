import React from 'react'
import NavbarShell from './NavbarShell';
import WhatsappMe from '../../components/whatsappme';
import Link from 'next/link';

const Navbar = () => {

    return (
        <NavbarShell>
            <Link className="navbar__logo navbar__link p-2" href="/" prefetch={false}>Ario Waskita</Link>
            <div className="flex">
                <a className="navbar__link p-2" href="https://drive.google.com/file/d/1ZSpDDLkirP9VY-Cwsid_KY-7Wg5GY-kq/view?usp=share_link" target='_blank'>Resume</a>
                <Link className="navbar__link p-2" href="/gallery" prefetch={false}>Gallery</Link>
            </div>
            <div className='hidden md:flex'>
                <WhatsappMe />
            </div>
        </NavbarShell>
    )
}

export default Navbar