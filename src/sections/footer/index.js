import React from "react";
import WhatsappMe from "@/components/whatsappme";
import BackToTop from "@/components/BackToTop";
import Icon from '@/components/Icon';
import { faLinkedin, faSquareFacebook, faSquareInstagram } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faHeart } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
    const sosmed = [{icon: faLinkedin, label: "LinkedIn", link:"https://www.linkedin.com/in/ario-waskita-318b3a151/"}, {icon: faSquareFacebook, label: "Facebook", link:"https://www.facebook.com/ario.waskita.9/"},
                    {icon: faSquareInstagram, label: "Instagram", link:"https://www.instagram.com/ariowta/"}, {icon: faEnvelope, label: "Email", link:"mailto:ariowta@gmail.com"}];

    return (
        <footer className="py-7 bg-black">
            <div className="px-6 md:px-8 flex flex-col items-center gap-4 md:gap-8">
                <div className="footer-headline">
                    <h3 className="text-center text-3xl sm:text-5xl lg:text-7xl xl:text-8xl mb-2">Let's work together!</h3>
                </div>
                <WhatsappMe />
                <div className="flex gap-4">
                    {sosmed.map((item, y) => <a href={item.link} aria-label={item.label} target="_blank" key={y} className="text-white hover:text-fuchsia-500"><Icon icon={item.icon} size="2xl"/></a>)}
                </div>
                <div className="footer-headline">
                    <h4 className="text-center mb-2">
                        Created with <Icon icon={faHeart} size="lg" className="footer-heart" /><span className="sr-only">love</span> by Ario Waskita
                    </h4>
                </div>
            </div>
            {/* Fixed to the bottom right of the screen; lives here because every page has the footer. */}
            <BackToTop />
        </footer>
    )
}

export default Footer