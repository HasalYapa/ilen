
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShuffleHero } from '@/components/ui/shuffle-grid';
import Preloader from '@/components/preloader';


const AboutSection = () => (
    <section className="relative w-full flex-grow flex items-center py-20 lg:py-32 px-6 lg:px-12 bg-matte-black overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
            <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]"></div>
        </div>
        <div className="max-w-[1280px] mx-auto w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
                <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
                    <div className="flex flex-col gap-8 lg:pr-12">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <span className="h-[1px] w-12 bg-primary"></span>
                                <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase">Founder's Vision</span>
                            </div>
                            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
                                From Kandy <br/>
                                <span className="italic text-white/50 font-light">to</span> Australia
                            </h1>
                        </div>
                        <div className="relative pl-6 border-l border-white/10">
                            <p className="text-gray-300 text-lg leading-relaxed font-light font-display">
                                What began in the hills of Kandy has evolved into a global production powerhouse. Known to the industry as Rus, his journey is defined by a pursuit of cinematic perfection. After relocating to Melbourne, Rus refined his craft with a Bachelor of Film at SAE Melbourne. With a deep technical background in Audio Engineering and Multimedia Technology, he bridges the gap between creative vision and technical execution.
                            </p>
                        </div>
                        <p className="text-gray-400 text-base leading-relaxed font-display font-light">
                            "We don’t just capture moments; we architect emotions. By synchronizing light, sound, and vision, we build immersive environments that transform how an audience perceives reality."
                        </p>
                        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-8">
                            <div className="opacity-80">
                                <svg fill="none" height="40" viewBox="0 0 200 60" width="140" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10 50C10 50 25 20 40 25C55 30 30 55 45 50C60 45 70 20 60 25C50 30 65 40 80 35C95 30 110 10 120 20C130 30 115 40 125 45C135 50 150 25 160 30C170 35 180 40 190 35" stroke="#f0f0f0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                                </svg>
                            </div>
                            <button className="group flex items-center gap-3 text-white text-sm font-bold tracking-widest uppercase hover:text-primary transition-colors duration-300">
                                Read Full Story
                                <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-2">arrow_right_alt</span>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2">
                    <div className="relative w-full aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] group rounded-sm overflow-hidden">
                        <div className="absolute inset-0 border border-white/5 z-20 pointer-events-none rounded-sm"></div>
                        <Image
                            alt="Founder & Creative Director"
                            src="/uploads/director2.jpg"
                            fill
                            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-transparent to-transparent opacity-80 z-10"></div>
                        <div className="absolute bottom-8 left-8 right-8 z-30 transform transition-transform duration-500 translate-y-2 group-hover:translate-y-0">
                            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-sm">
                                <p className="text-primary text-xs font-bold tracking-widest uppercase mb-1">Founder &amp; Creative Director</p>
                                <h3 className="text-white text-xl font-serif">RUS | RUSIRU ISURUJITH</h3>
                            </div>
                        </div>
                    </div>
                    <div className="hidden lg:flex justify-end mt-4 gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                        <div className="w-2 h-2 rounded-full bg-primary/20"></div>
                        <div className="w-2 h-2 rounded-full bg-primary/10"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const OurStorySection = () => (
    <section className="relative items-center py-16 lg:py-24 px-4 md:px-6 lg:px-40">
        <div className="max-w-[1280px] mx-auto">
            <div className="mb-12 lg:mb-20 animate-fade-in-up">
                <h1 className="flex flex-col text-center md:text-left text-6xl font-black leading-[0.9] tracking-tighter text-white sm:text-8xl lg:text-[9rem] uppercase md:block">
                    <span className="text-outline opacity-80 md:mr-8">Our</span>
                    <span className="mt-2 md:mt-0">Story</span>
                </h1>
            </div>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-24">
                <div className="order-2 flex flex-col gap-8 lg:order-1 lg:col-span-5 px-4 md:px-0">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-medium italic leading-tight text-primary md:text-3xl">
                            "Crafting realities beyond imagination."
                        </h3>
                        <div className="h-[1px] w-12 bg-white/20"></div>
                        <p className="text-justify font-light leading-relaxed text-gray-300 text-base">
                            Illution Entertainment is a full-service creative agency built on a passion for storytelling, innovation, and live experience. From our humble beginnings in Kandy, Sri Lanka, we’ve grown into a diverse and dynamic team now expanding our footprint into Australia. Founded by Rusiru Isurujith, our company was created to bridge the gap between high-end production quality and accessible creative solutions.  Today, Illution delivers a wide range of services including film and video production, audio and music creation, studio and television production, social media content, and digital/print media design. We also specialize in multimedia and AV technology for live events, offering solutions such as stage planning, LED wall rigging, lighting, and professional PA systems. Our event management team handles everything from concerts and festivals to weddings and corporate functions with seamless execution.  In the digital space, we offer tailored content strategies, digital marketing, and promotional campaign planning to help brands grow and connect with their audiences.  At Illution, we combine creativity, precision, and technology to turn visions into impactful realities. Whether it’s a screen, stage, or digital platform—our goal remains the same: to create unforgettable experiences that resonate long after the show ends.
                        </p>
                    </div>
                    <div className="pt-4">
                        <button className="group flex items-center gap-3 rounded-md border border-primary px-8 py-3 text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground">
                            <span className="text-sm font-bold uppercase tracking-wide">Read More</span>
                            <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
                        </button>
                    </div>
                </div>
                <div className="order-1 lg:order-2 lg:col-span-7">
                    <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg md:aspect-[4/5] lg:h-[700px] lg:w-auto">
                        <Image
                            alt="Cinematic film set with camera silhouette and dramatic golden spotlighting"
                            src="/uploads/st1.jpg"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60"></div>
                        <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                            <div className="text-white/80">
                                <p className="mb-1 text-xs uppercase tracking-widest">Established</p>
                                <p className="font-display text-3xl">2014</p>
                            </div>
                            <div className="flex size-12 items-center justify-center rounded-full border border-white/20 backdrop-blur-sm">
                                <span className="material-symbols-outlined text-primary">auto_awesome</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);


const TimelineSection = () => (
    <section className="mb-32 relative max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-24 relative">
        <div className="order-2 md:order-1 relative">
           <Image alt="2016 The Foundation" className="w-full max-w-sm mx-auto md:ml-auto md:mr-0 object-cover h-48 md:h-56" src="/uploads/st (1).jpg" width={400} height={300}/>
           <div className="hidden md:block absolute h-px bg-gold z-0" style={{ bottom: '-20px', right: '0', width: '50%'}}></div>
           <div className="hidden md:block absolute w-px bg-gold z-0" style={{ bottom: '-60px', right: '50%', height: '40px' }}></div>
        </div>
        <div className="order-1 md:order-2">
          <h3 className="text-gold text-3xl md:text-4xl font-serif mb-2">2016 | The Foundation</h3>
          <p className="text-grey-text text-sm md:text-base max-w-sm"> The Birth of Illution Entertainment Founded in the cultural heart of Kandy, Sri Lanka, Illution Entertainment began as a visionary startup dedicated to local creative production. What started as a passion for visual storytelling quickly evolved into a trusted name for regional events and digital media. </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-24 relative">
        <div className="text-right flex flex-col items-end">
          <h3 className="text-gold text-3xl md:text-4xl font-serif mb-2">2019 | Global Expansion</h3>
          <p className="text-grey-text text-sm md:text-base max-w-sm">A New Chapter in Melbourne, Australia Broadening our horizons, we transitioned our operations to Australia. While our founder pursued a Bachelor’s degree in Film & Television to sharpen our technical edge, Illution began its journey in the Melbourne market—merging international creative standards with Australian industry precision.</p>
        </div>
        <div className="relative pl-10 md:pl-0">
          <Image alt="2019 Global Expansion" className="w-full max-w-sm mx-auto md:mr-auto md:ml-0 object-cover h-48 md:h-56" src="/uploads/st1 (1).jpeg" width={400} height={300}/>
          
           <div className="hidden md:block absolute w-px border-l border-gold z-0" style={{ top: '-80px', left: '-32px', height: '120px' }}></div>
           <div className="hidden md:block absolute h-px bg-gold z-0" style={{ top: '40px', left: '-32px', width: '32px' }}></div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-24 relative">
        <div className="order-2 md:order-1 relative">
           <Image alt="2023 Infrastructure Evolution" className="w-full max-w-sm mx-auto md:ml-auto md:mr-0 object-cover h-48 md:h-56" src="/uploads/st1 (3).jpeg" width={400} height={300}/>
           <div className="hidden md:block absolute w-px border-l border-gold z-0" style={{ top: '-80px', right: '-32px', height: '120px' }}></div>
           <div className="hidden md:block absolute h-px bg-gold z-0" style={{ top: '40px', right: '-32px', width: '32px' }}></div>
        </div>
        <div className="order-1 md:order-2">
          <h3 className="text-gold text-3xl md:text-4xl font-serif mb-2">2023 | Infrastructure Evolution</h3>
          <p className="text-grey-text text-sm md:text-base max-w-sm"> The Launch of Our In-House Studio To meet the growing demand for high-end content, we established our dedicated studio facilities. This milestone allowed us to provide a controlled, state-of-the-art environment for cinematography, multi-track audio recording, and professional post-production under one roof. </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-16 relative">
        <div className="text-right flex flex-col items-end">
          <h3 className="text-gold text-3xl md:text-4xl font-serif mb-2"> 2024 | Brand Specialization</h3>
          <p className="text-grey-text text-sm md:text-base max-w-sm">Introducing Motion Master Event Films Recognizing the need for specialized cinematic storytelling, we officially launched Motion Master Event Films. This dedicated arm focuses on high-end, narrative-driven cinematography for events and weddings, bringing our brand’s signature visual quality to the public spotlight. </p>
        </div>
        <div className="relative pl-10 md:pl-0">
          <Image alt="2024 Brand Specialization" className="w-full max-w-sm mx-auto md:mr-auto md:ml-0 object-cover h-48 md:h-56" src="/uploads/st1 (2).jpeg" width={400} height={300}/>
          <div className="hidden md:block absolute w-px border-l border-gold z-0" style={{ top: '-80px', left: '-32px', height: '120px' }}></div>
          <div className="hidden md:block absolute h-px bg-gold z-0" style={{ top: '40px', left: '-32px', width: '32px' }}></div>
        </div>
      </div>

      <div className="flex justify-center mt-12">
        <Link className="group flex items-center text-gold text-sm font-bold tracking-wide uppercase hover:text-white transition-colors" href="#">
          Explore Full Timeline
          <svg className="h-4 w-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
        </Link>
      </div>
    </section>
);


export default function AboutPage() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 500); // Simulate loading time
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="bg-brand-dark">
            {loading ? (
                <Preloader onComplete={() => setLoading(false)} />
            ) : (
                <>
                    <ShuffleHero />
                    <main>
                        <AboutSection />
                        <OurStorySection />
                        <TimelineSection />
                    </main>
                </>
            )}
        </div>
    );
}
