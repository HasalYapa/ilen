'use client';

import Link from 'next/link';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Menu, X } from 'lucide-react';
import { GetStartedButton } from './ui/get-started-button';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/case-studies', label: 'Portfolio' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
];

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        router.push(href);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsOpen(false);
    };

    return (
        <header className="fixed top-0 w-full z-50 bg-brand-dark/90 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex-shrink-0">
                    <Link href="/" onClick={(e) => handleNavigation(e, '/')} className="flex items-center gap-4">
                        <img
                            alt="Illution Entertainment"
                            className="w-auto object-contain h-[50px]"
                            src="/uploads/logo1.png"
                        />
                        <Image
                            alt="Secondary Logo"
                            className="w-auto object-contain h-[50px]"
                            src="/uploads/logo2.png"
                            width={150}
                            height={50}
                        />
                    </Link>
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map(link => (
                        <Link 
                            key={link.href} 
                            href={link.href} 
                            className="nav-link"
                            onClick={(e) => handleNavigation(e, link.href)}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden md:block">
                    <GetStartedButton />
                </div>

                <div className="md:hidden">
                    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
                        <CollapsibleTrigger asChild>
                            <button className="text-white focus:outline-none">
                                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="absolute top-20 left-0 w-full bg-brand-dark/95 backdrop-blur-md border-t border-white/10 animate-accordion-down">
                            <div className="flex flex-col p-6 gap-4">
                                {NAV_LINKS.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={(e) => handleNavigation(e, link.href)}
                                        className='p-3 rounded-lg text-lg font-medium text-white transition-colors hover:bg-brand-card'
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <div className="mt-4" onClick={() => setIsOpen(false)}>
                                    <GetStartedButton />
                                </div>
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                </div>
            </div>
        </header>
    );
};

export default Header;
