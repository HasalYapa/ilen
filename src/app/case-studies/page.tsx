

'use client';

import Image from 'next/image';
import { SVGProps, useEffect, useState } from 'react';
import { MasonryGrid } from '@/components/ui/image-testimonial-grid';
import { Gallery4 } from '@/components/ui/gallery4';
import InteractiveBentoGallery from "@/components/ui/interactive-bento-gallery";
import Link from 'next/link';
import { AnimatedFolder } from '@/components/ui/3d-folder';
import { Camera, Clapperboard, MonitorPlay, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ImageSwiper } from '@/components/ui/image-swiper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const corporateImageItems = [
  {
    id: 1,
    title: "TechCorp",
    desc: "Global Tech Campaign",
    url: "/uploads/gal1.png",
    span: "col-span-2 row-span-2",
  },
  {
    id: 2,
    title: "Prestige Properties",
    desc: "Luxury Real Estate VR",
    url: "/uploads/gal2.png",
    span: "row-span-1",
  },
    {
    id: 3,
    title: "Gourmet Inc.",
    desc: "Culinary Brand Launch",
    url: "/uploads/tech1.jpg",
    span: "row-span-1",
  },
  {
    id: 4,
    title: "Innovate Co",
    desc: "Corporate Campaign",
    url: "/uploads/gal4.png",
    span: "row-span-1",
  },
  {
    id: 5,
    title: "Live Event",
    desc: "Conference Coverage",
    url: "/uploads/s (1).jpg",
    span: "row-span-1",
  },
  {
    id: 6,
    title: "Product Shoot",
    desc: "Commercial Photography",
    url: "/uploads/s (2).jpg",
    span: "col-span-2 row-span-1",
  },
  {
    id: 7,
    title: "Brand Film",
    desc: "Cinematic Storytelling",
    url: "/uploads/s (3).jpg",
    span: "row-span-1",
  },
  {
    id: 8,
    title: "Music Video",
    desc: "Creative Production",
    url: "/uploads/s (4).jpg",
    span: "row-span-1",
  },
];


const videoShowcaseData = {
    title: "Video Showcase",
    description: "A showcase of our recent video production work, from documentaries to wedding films.",
    items: [
        {
            id: 'wayo-live',
            title: 'Wayo Live in Melbourne 2024',
            description: 'A documentary capturing the energy and excitement of the live concert.',
            href: 'https://youtu.be/IHYtw2WgCMg',
            image: '/uploads/video-thumb-1.jpg',
        },
        {
            id: 'prabhashi-vikum',
            title: 'Prabhashi & Vikum',
            description: 'A beautiful wedding film capturing a once-in-a-lifetime celebration.',
            href: 'https://youtu.be/jYaDPg_0TQc',
            image: '/uploads/video-thumb-2.jpg',
        },
        {
            id: 'aluth-kalawak',
            title: 'Aluth Kalawak Melbourne',
            description: 'Dynamic coverage of a major cultural event.',
            href: 'https://youtu.be/BtTBzUIRk7Y',
            image: '/uploads/video-thumb-3.jpg',
        },
        {
            id: 'japura-rendezvous',
            title: 'Japura Golden Rendezvous',
            description: 'Capturing the elegance and energy of a gala event.',
            href: 'https://youtu.be/VTb3Pvp38Gc',
            image: '/uploads/video-thumb-4.jpg',
        },
        {
            id: 'corporate-showreel',
            title: 'Corporate Showreel 2023',
            description: 'Highlights from our corporate client projects.',
            href: 'https://youtu.be/lms_6Rg1sOg?si=3l4Pvv1dDBHyDIgj',
            image: '/uploads/video-thumb-5.jpg',
        },
        {
            id: 'product-launch',
            title: 'InnovateX Product Launch',
            description: 'A high-energy video for a new tech product.',
            href: 'https://youtu.be/QXUbfqkHLrI?si=HwzPyMYAd5xKa05Z',
            image: '/uploads/video-thumb-6.jpg',
        },
        {
            id: 'brand-anthem',
            title: 'Brand Anthem: "Limitless"',
            description: 'An inspiring brand film about pushing boundaries.',
            href: 'https://youtu.be/WddQt7cfy8o?si=Rr0d3m71HsMnKtvq',
            image: '/uploads/video-thumb-7.jpg',
        },
        {
            id: 'real-estate-tour',
            title: 'Luxury Villa Tour',
            description: 'A cinematic tour of a high-end property.',
            href: 'https://youtu.be/aoVKhlL0m_I?si=ltY-mqGm1LL8kLzd',
            image: '/uploads/video-thumb-8.jpg',
        },
        {
            id: 'behind-the-scenes',
            title: 'Behind the Scenes',
            description: 'A look into our creative process on a recent shoot.',
            href: 'https://youtu.be/4GCS6cZjLQo?si=9iRBhVxJbhKOhtvx',
            image: '/uploads/video-thumb-9.jpg',
        },
        {
            id: 'event-montage',
            title: 'Event Montage 2024',
            description: 'A fast-paced montage of our best event coverage.',
            href: 'https://youtu.be/tO_W1lnCJ-4?si=EGnpIUyFJyWHwdp3',
            image: '/uploads/video-thumb-10.jpg',
        },
        {
            id: 'fashion-film',
            title: 'Summer Collection',
            description: 'A stylish fashion film for a new clothing line.',
            href: 'https://youtu.be/p7Wqfm1iXxI?si=cpbq1zXBpr8FvIsU',
            image: '/uploads/video-thumb-11.jpg',
        },
        {
            id: 'gourmet-burger-ad',
            title: 'Gourmet Burger Ad',
            description: 'A delicious-looking commercial for a new burger.',
            href: 'https://youtu.be/DJqMPHLFtho?si=GSEStZMjPLS6W2iV',
            image: '/uploads/video-thumb-12.jpg',
        },
    ],
};

const PortfolioHeroSection = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 100]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="min-h-[800px] overflow-hidden flex flex-col bg-brand-dark w-full h-[90vh] max-w-[1400px] border-white/10 border rounded-[2.5rem] relative shadow-2xl mx-auto my-10"
        >

            {/* Main Content Grid */}
            <main className="z-10 flex-grow grid grid-cols-1 lg:grid-cols-12 h-full relative">

                {/* Left Side Indicators */}
                <div className="hidden lg:flex col-span-1 flex-col gap-6 opacity-30 items-center justify-center">
                    {[1, 2, 3, 4].map((i) => (
                        <motion.div 
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5 + i * 0.1 }}
                            className="w-3 h-3 rounded-full border border-white"
                        />
                    ))}
                </div>

                {/* Headline Area */}
                <div className="col-span-1 lg:col-span-5 flex flex-col justify-center px-8 lg:px-0 lg:pl-4 relative z-20">
                    <motion.h1 
                        style={{ y: y1 }}
                        className="leading-[0.9] lg:text-[7rem] text-7xl font-medium tracking-tighter absolute top-36"
                    >
                        <motion.span 
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-gradient-main block"
                        >Creative</motion.span>
                        <motion.span 
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-gradient-main block lg:-ml-8"
                        >Cinematic</motion.span>
                        <motion.span 
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="text-gradient-main block pb-4"
                        >Content</motion.span>
                    </motion.h1>
                </div>

                {/* 3D Ribbon / Visual Area */}
                <div className="pointer-events-none z-0 absolute top-0 right-0 bottom-0 left-0">
                    <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="w-full h-full">
                        <defs>
                            <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }}></stop>
                                <stop offset="40%" style={{ stopColor: 'hsl(35, 80%, 70%)' }}></stop>
                                <stop offset="100%" style={{ stopColor: 'hsl(45, 85%, 60%)' }}></stop>
                            </linearGradient>
                            <linearGradient id="ribbonSide" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: 'hsl(var(--primary) / 0.4)' }}></stop>
                                <stop offset="100%" style={{ stopColor: 'hsl(var(--primary) / 0.6)' }}></stop>
                            </linearGradient>
                        </defs>
                        <motion.path 
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.8 }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            d="M500 -100 Q 500 200, 800 200 L 1200 200 Q 1400 200, 1400 350 Q 1400 450, 1100 450 L 800 450 Q 500 450, 500 700 L 500 1200 L 1600 1200 L 1600 -100 Z" 
                            fill="url(#ribbonGrad)" 
                            style={{ mixBlendMode: 'screen' }}
                        />
                        <motion.path 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 1 }}
                            d="M500 650 Q 500 450, 800 450 L 1100 450 Q 1400 450, 1400 600 L 1400 1200 L 500 1200 Z" 
                            fill="url(#ribbonSide)"
                        />
                    </svg>
                </div>

                {/* Right Content / Descriptions */}
                <div className="hidden lg:flex col-span-6 flex-col z-10 pr-16 pb-20 relative items-end justify-center">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        transition={{ delay: 1.2 }}
                        className="absolute top-1/3 right-12 flex flex-col gap-8"
                    >
                        <ChevronDown className="w-4 h-4 text-white animate-bounce" />
                        <ChevronDown className="w-4 h-4 text-white animate-bounce delay-100" />
                        <ChevronDown className="w-4 h-4 text-white animate-bounce delay-200" />
                    </motion.div>

                    <div className="grid grid-cols-2 max-w-2xl mt-20 absolute top-36 gap-x-12 gap-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                        >
                            <h3 className="text-2xl font-medium text-white mb-3">Creative Vision</h3>
                            <p className="leading-relaxed text-base font-light text-muted-foreground">
                                We translate your brand's essence into compelling visual narratives that captivate and inspire.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                        >
                            <h3 className="text-2xl font-medium text-white mb-3">Technical Excellence</h3>
                            <p className="leading-relaxed text-base font-light text-muted-foreground">
                                From 8K capture to flawless live broadcasts, we deliver production-ready content with technical precision.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </main>

            {/* Bottom Floating Dock */}
            <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2, type: "spring" }}
                className="lg:left-12 lg:right-12 flex flex-col lg:flex-row z-10 bg-brand-card/80 backdrop-blur-lg border-white/10 border rounded-3xl p-4 absolute right-8 bottom-8 left-8 shadow-2xl items-center justify-between"
            >
                {/* Service highlights */}
                <div className="flex gap-6 items-center">
                    <div className="flex items-center gap-2 text-white group">
                        <Camera className="w-6 h-6 text-brand-gold group-hover:rotate-12 transition-transform" />
                        <span className="text-sm font-medium">8K+ Production</span>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-white group">
                        <Clapperboard className="w-6 h-6 text-brand-gold group-hover:-rotate-12 transition-transform" />
                        <span className="text-sm font-medium">Feature Films</span>
                    </div>
                    <div className="hidden lg:flex items-center gap-2 text-white group">
                        <MonitorPlay className="w-6 h-6 text-brand-gold group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-medium">Live Broadcast</span>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="flex-grow flex items-center justify-center lg:justify-end gap-6 lg:gap-8 mt-4 lg:mt-0 w-full lg:w-auto">
                    <Link href="/services" className="text-sm text-gray-300 hover:text-white transition-colors">Our Process</Link>
                    <Link href="#video-showcase" className="text-sm text-gray-300 hover:text-white transition-colors">Showreel</Link>
                    <Link href="/#testimonials" className="text-sm text-gray-300 hover:text-white transition-colors">Testimonials</Link>
                </div>
            </motion.div>
        </motion.div>
    )
};


const engagements = [
  {
    title: "Wayo Yaamaya 2025 | 360 Concert",
    projects: [
      { id: "corp1", image: "/uploads/f1.jpg", title: "Wayo Yaamaya 2025" },
      { id: "corp2", image: "/uploads/f2.jpg", title: "Wayo Yaamaya 2025" },
      { id: "corp3", image: "/uploads/f3.jpg", title: "Wayo Yaamaya 2025" },
      { id: "corp4", image: "/uploads/f4.jpg", title: "Wayo Yaamaya 2025" },
      { id: "corp5", image: "/uploads/f5.jpg", title: "Wayo Yaamaya 2025" },
      { id: "corp6", image: "/uploads/f6.jpg", title: "Wayo Yaamaya 2025" },
      { id: "corp7", image: "/uploads/f7.jpg", title: "Wayo Yaamaya 2025" },
    ]
  },
  {
    title: "Rajans Roar 2025",
    projects: [
      { id: "brand1", image: "/uploads/f2 (1).jpg", title: "Brand Film 1" },
      { id: "brand2", image: "/uploads/f2 (2).jpg", title: "Brand Film 2" },
      { id: "brand3", image: "/uploads/f2 (3).jpg", title: "Brand Film 3" },
      { id: "brand4", image: "/uploads/f2 (4).jpg", title: "Brand Film 4" },
      { id: "brand5", image: "/uploads/f2 (5).jpg", title: "Brand Film 5" },
      { id: "brand6", image: "/uploads/f2 (6).jpg", title: "Brand Film 6" },
    ]
  },
  {
    title: "Maroon & Silver Night 2024",
    projects: [
      { id: "prod6", image: "/uploads/f3 (6).jpg", title: "Product Launch 6" },
      { id: "prod1", image: "/uploads/f3 (1).jpg", title: "Product Launch 1" },
      { id: "prod2", image: "/uploads/f3 (2).jpg", title: "Product Launch 2" },
      { id: "prod3", image: "/uploads/f3 (3).jpg", title: "Product Launch 3" },
      { id: "prod4", image: "/uploads/f3 (4).jpg", title: "Product Launch 4" },
      { id: "prod5", image: "/uploads/f3 (5).jpg", title: "Product Launch 5" },
    ]
  },
  {
    title: "Japura Golden Rendezvour 2024",
    projects: [
      { id: "com1", image: "/uploads/f4 (1).jpg", title: "Commercial 1" },
      { id: "com2", image: "/uploads/f4 (2).jpg", title: "Commercial 2" },
      { id: "com3", image: "/uploads/f4 (3).jpg", title: "Commercial 3" },
      { id: "com4", image: "/uploads/f4 (4).jpg", title: "Commercial 4" },
      { id: "com5", image: "/uploads/f4 (5).jpg", title: "Commercial 5" },
    ]
  },
  {
    title: "Japura Gee Padura 2025",
    projects: [
      { id: "music4", image: "/uploads/f5 (4).jpg", title: "Music Video 4" },
      { id: "music2", image: "/uploads/f5 (2).jpg", title: "Music Video 2" },
      { id: "music3", image: "/uploads/f5 (3).jpg", title: "Music Video 3" },
    ]
  },
  {
    title: "Nalanda Maroon & Silver Grand Centennial Gala",
    projects: [
      { id: "real6", image: "/uploads/f6 (6).jpg", title: "Real Estate 6" },
      { id: "real1", image: "/uploads/f6 (1).jpg", title: "Real Estate 1" },
      { id: "real2", image: "/uploads/f6 (2).jpg", title: "Real Estate 2" },
      { id: "real3", image: "/uploads/f6 (3).jpg", title: "Real Estate 3" },
      { id: "real4", image: "/uploads/f6 (4).jpg", title: "Real Estate 4" },
      { id: "real5", image: "/uploads/f6 (5).jpg", title: "Real Estate 5" },
      { id: "real7", image: "/uploads/f6 (7).jpg", title: "Real Estate 7" },
      { id: "real8", image: "/uploads/f6 (8).jpg", title: "Real Estate 8" },
      { id: "real9", image: "/uploads/f6 (9).jpg", title: "Real Estate 9" },
      { id: "real10", image: "/uploads/f6 (10).jpg", title: "Real Estate 10" },
      { id: "real11", image: "/uploads/f6 (11).jpg", title: "Real Estate 11" },
    ]
  }
];

const bentoMediaItems = [
    {
        id: 1,
        type: 'image',
        title: 'Wayo Yaamaya 2025',
        desc: '360 Concert Coverage',
        url: '/uploads/gl2.jpg',
        span: 'md:col-span-2 md:row-span-4 sm:col-span-2 sm:row-span-2',
    },
    {
        id: 2,
        type: 'image',
        title: 'Showreel',
        desc: 'Our latest work in motion.',
        url: '/uploads/gl (2).jpg',
        span: 'md:col-span-2 md:row-span-4 sm:col-span-2 sm:row-span-2',
    },
    {
        id: 3,
        type: 'image',
        title: 'Rajans Roar 2025',
        desc: 'Event highlights',
        url: '/uploads/gl (3).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 4,
        type: 'image',
        title: 'Maroon & Silver Night',
        desc: 'Gala event production',
        url: '/uploads/gl (4).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 5,
        type: 'image',
        title: 'Japura Golden Rendezvous',
        desc: 'Capturing the moment',
        url: '/uploads/gl (5).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 6,
        type: 'image',
        title: 'Centennial Gala',
        desc: 'Nalanda Maroon & Silver',
        url: '/uploads/gl (6).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 7,
        type: 'image',
        title: 'Project Alpha',
        desc: 'A new beginning',
        url: '/uploads/gl (1).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 8,
        type: 'image',
        title: 'Project Beta',
        desc: 'Creative showcase',
        url: '/uploads/gl (8).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 9,
        type: 'image',
        title: 'Project Gamma',
        desc: 'Artistic expression',
        url: '/uploads/gl (9).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 10,
        type: 'image',
        title: 'Project Delta',
        desc: 'Visual storytelling',
        url: '/uploads/gl (10).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 11,
        type: 'image',
        title: 'Project Epsilon',
        desc: 'Modern aesthetics',
        url: '/uploads/gl (11).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 12,
        type: 'image',
        title: 'Project Zeta',
        desc: 'Dynamic compositions',
        url: '/uploads/gl (12).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 13,
        type: 'image',
        title: 'Project Eta',
        desc: 'Bold statements',
        url: '/uploads/gl (13).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 14,
        type: 'image',
        title: 'Project Theta',
        desc: 'Subtle details',
        url: '/uploads/gl (14).jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 15,
        type: 'image',
        title: 'Project Iota',
        desc: 'Classic look',
        url: '/uploads/gl1.jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 16,
        type: 'image',
        title: 'Project Kappa',
        desc: 'On stage',
        url: '/uploads/gl2.jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 17,
        type: 'image',
        title: 'Project Lambda',
        desc: 'In the crowd',
        url: '/uploads/gl3.jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 18,
        type: 'image',
        title: 'Project Mu',
        desc: 'Center stage',
        url: '/uploads/gl4.jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 19,
        type: 'image',
        title: 'Project Nu',
        desc: 'The performance',
        url: '/uploads/gl5.jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
    {
        id: 20,
        type: 'image',
        title: 'Project Xi',
        desc: 'The artist',
        url: '/uploads/gl8.jpg',
        span: 'md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-1',
    },
];

export default function CaseStudiesPage() {
    return (
        <div className="bg-brand-dark text-white font-sans antialiased">
            <style jsx global>{`
                .glass-panel {
                    background: rgba(255, 255, 255, 0.08);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    border-left: 1px solid rgba(255, 255, 255, 0.1);
                }
                .video-card:hover .play-btn {
                    transform: scale(1.1);
                    background-color: #d4af37;
                    color: #0b0b0b;
                }
                .masonry-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    grid-auto-rows: 250px;
                    gap: 1.5rem;
                    grid-auto-flow: dense;
                }
                .masonry-item-tall {
                    grid-row: span 2;
                }
                .masonry-item-wide {
                    grid-column: span 2;
                }
                .masonry-item-big {
                    grid-column: span 2;
                    grid-row: span 2;
                }
                @media (max-width: 768px) {
                    .masonry-grid {
                        grid-template-columns: repeat(1, 1fr);
                    }
                    .masonry-item-wide, .masonry-item-big {
                        grid-column: span 1;
                        grid-row: span 1;
                    }
                }
                .hide-scrollbar::-webkit-scrollbar {
                  display: none;
                }
                .hide-scrollbar {
                  -ms-overflow-style: none;
                  scrollbar-width: none;
                }

                @keyframes marquee {
                  from {
                    transform: translateX(0);
                  }
                  to {
                    transform: translateX(calc(-100% - var(--gap)));
                  }
                }

                .animate-marquee {
                  animation: marquee var(--duration) linear infinite;
                }
                .text-gradient-main {
                  background: linear-gradient(to bottom, white, hsl(var(--muted-foreground)));
                  -webkit-background-clip: text;
                  -webkit-text-fill-color: transparent;
                }
            `}</style>

            <PortfolioHeroSection />
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <Gallery4 {...videoShowcaseData} />
            </motion.div>
            
             <section className="bg-brand-dark py-20 md:py-32">
                <div className="container mx-auto px-4 text-center">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl text-white mb-4 font-serif"
                    >
                        Corporate And Aesthetic  Engagements
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-brand-gray-text max-w-2xl mx-auto mb-12"
                    >
                        A collection of our best corporate work. Hover to explore each category.
                    </motion.p>
                </div>
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div 
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.1
                                }
                            }
                        }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                    {engagements.map((folder) => (
                        <motion.div 
                            key={folder.title}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 }
                            }}
                        >
                            <Card className="bg-card border-border w-full h-full">
                                <CardContent className="p-0">
                                    <ImageSwiper images={folder.projects.map(p => p.image)} className="aspect-[4/3]" />
                                </CardContent>
                                <CardHeader>
                                    <CardTitle className="text-lg font-semibold text-foreground">{folder.title}</CardTitle>
                                    <p className="text-sm text-muted-foreground">{folder.projects.length} projects</p>
                                </CardHeader>
                            </Card>
                        </motion.div>
                    ))}
                    </motion.div>
                </div>
            </section>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <InteractiveBentoGallery
                    mediaItems={bentoMediaItems}
                    title="Music video | Tv commercials and Arts"
                    description="Drag, click, and explore our curated collection of photography and videography."
                />
            </motion.div>
        </div>
    );
}

