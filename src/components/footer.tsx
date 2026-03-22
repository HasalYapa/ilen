'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Footer = () => {
    const router = useRouter();

    const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        router.push(href);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-brand-dark pt-16 pb-8 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1">
                        <Link href="/" onClick={(e) => handleNavigation(e, '/')} className="flex items-center gap-4">
                            <img src="/uploads/logo1.png" alt="Illution Entertainment" className="h-12" />
                        </Link>
                    </div>
                    <div className="col-span-1 flex flex-col gap-3">
                        <Link className="text-sm text-gray-300 hover:text-white transition-colors" href="/" onClick={(e) => handleNavigation(e, '/')}>Home</Link>
                        <Link className="text-sm text-gray-300 hover:text-white transition-colors" href="/services" onClick={(e) => handleNavigation(e, '/services')}>Services</Link>
                        <Link className="text-sm text-gray-300 hover:text-white transition-colors" href="/case-studies" onClick={(e) => handleNavigation(e, '/case-studies')}>Portfolio</Link>
                        <Link className="text-sm text-gray-300 hover:text-white transition-colors" href="/about" onClick={(e) => handleNavigation(e, '/about')}>About Us</Link>
                    </div>
                    <div className="col-span-1 flex flex-col gap-3">
                        <Link className="text-sm text-gray-300 hover:text-white transition-colors" href="/contact" onClick={(e) => handleNavigation(e, '/contact')}>Contact</Link>
                        <a className="text-sm text-gray-300 hover:text-white transition-colors" href="#">Privacy Policy</a>
                        <a className="text-sm text-gray-300 hover:text-white transition-colors" href="#">Terms of Service</a>
                    </div>
                    <div className="col-span-1">
                        <p className="text-sm text-white mb-4">View our living portfolio</p>
                        <div className="flex gap-4">
                            <a className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-brand-gold hover:bg-white/5 transition-colors" href="https://www.instagram.com/illution_ent?igsh=MXNiZG5md25pYzNyeA==" target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-instagram text-lg"></i>
                            </a>
                            <a className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-brand-gold hover:bg-white/5 transition-colors" href="https://youtube.com/@illutionentertainment747?si=BSewPQPg-Zu3HeuL" target="_blank" rel="noopener noreferrer">
                                <i className="fab fa-youtube text-lg"></i>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/5 text-center md:text-left">
                    <p className="text-xs text-gray-500">© {new Date().getFullYear()} Illution Entertainment. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
