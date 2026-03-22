
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as React from "react"
import { MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import ExpandableGallery from '@/components/ui/gallery-animation';
import StartProjectButton from '@/components/ui/start-project-button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
// import emailjs from '@emailjs/browser';


const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};


const HeroSection = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-0">
      {/* Visual Background */}
      <div className="absolute inset-0 z-0">
        <video
          src="/uploads/showreel.mp4"
          poster="/uploads/un2.png"
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline={true}
        />
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20 pointer-events-none"></div>
        {/* Subtle Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,#27272a_1px,transparent_1px)] [background-size:40px_40px] opacity-10 mix-blend-overlay pointer-events-none"></div>
      </div>

      {/* ... rest of your content (staggerContainer, etc.) remains exactly the same */}
      <div className="z-10 w-full max-w-6xl mt-0 pt-0 pr-6 pl-6 relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-6xl m-2.5 p-5 space-y-2 flex flex-col items-center">

          {/* ... existing code for badge ... */}
          <motion.div variants={fadeInUp} className="inline-flex gap-2 bg-black/30 border-zinc-700 border rounded-full mb-6 p-1 px-3 backdrop-blur-sm items-center">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-300">Est. 2019 • Melbourne, AU</span>
          </motion.div>

          {/* ... existing code for logo image ... */}
          <motion.div variants={fadeInUp}>
            <Image
              src="/uploads/hero.png"
              alt="Illution Entertainment"
              width={1000}
              height={300}
              className="w-full max-w-4xl"
            />
          </motion.div>

          {/* ... existing code for text ... */}
          <motion.p variants={fadeInUp} className="text-brand-gray-text text-lg md:text-xl max-w-2xl mx-auto mb-20 font-light leading-relaxed text-center mt-4">
            <span className="md:hidden">
              Crafting Immersive Visuals and Engineered Experiences.
            </span>
            <span className="hidden md:inline">
              Crafting Immersive Visuals and Engineered Experiences.
            </span>
          </motion.p>

          {/* ... existing code for buttons ... */}
          <motion.div variants={fadeInUp} className="flex items-center gap-4">
            <StartProjectButton />
            <Link href="#portfolio" className="hover:text-white transition-all text-sm font-medium text-zinc-400 p-3.5">View Showreel</Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
};

const ServicesSection = () => (
  <section className="bg-brand-dark py-20 md:py-28 relative py-24 md:py-32 overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-normal leading-tight max-w-xl"
        >
          Services tailored to <br />
          <span className="font-serif italic text-gold-500">
            your vision.
          </span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <p className="text-gray-400 leading-relaxed text-lg">
            From technical AV design and multimedia deployment to 8K video production, we provide a complete ecosystem for digital and live experiences. We specialize in the synergy between advanced AV technology and creative content, including audio engineering and professional broadcast studio work.
          </p>
        </motion.div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: "Multi media and AV tech",
            desc: "We deliver professional stage lighting and atmospheric design using high-fidelity fixtures and intelligent moving heads, paired with expert console operation. Our turnkey LED systems and spatial projection mapping cover everything from structural rigging to real-time image processing and large-scale video mapping.",
            icon: "fa-microphone-lines"
          },
          {
            title: "VIDEO PRODUCTION",
            desc: "We provide complete digital content creation services, delivering high-quality film and video production, professional audio and music recording, television and studio productions, engaging TV commercials and social media content, and creative print and digital media design.",
            icon: "fa-video"
          },
          {
            title: "Events & Concerts management",
            desc: "We offer full-service event and concert management for indoor and outdoor events, corporate functions, promotions, weddings, and personal celebrations—handling everything from concept and planning to seamless execution.",
            icon: "fa-comments"
          }
        ].map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            className="glass-card p-8 rounded-lg flex flex-col h-full border border-white/5 hover:border-brand-gold/30 transition-colors"
          >
            <div className="mb-4">
              <i className={`fas ${service.icon} text-4xl text-brand-gold`}></i>
            </div>
            <h3 className="text-xl font-semibold mb-3">
              {service.title}
            </h3>
            <p className="text-sm text-brand-gray-text leading-relaxed">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 text-right">
        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-brand-gold hover:text-white transition-colors text-sm uppercase tracking-widest font-medium group inline-flex items-center"
          href="/services"
        >
          View All Services{' '}
          <motion.i
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="fa-solid fa-chevron-right ml-1 text-xs"
          ></motion.i>
        </motion.a>
      </div>
    </div>
  </section>
);

const GallerySection = () => {
  const images = [
    "/uploads/20.JPG",
    "/uploads/22.JPG",
    "/uploads/23.JPG",
    "/uploads/24.JPG",
    "/uploads/25.JPG",
  ];
  return (
    <section className="bg-brand-dark py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="container mx-auto px-6"
      >
        <ExpandableGallery images={images} className="w-full" />
      </motion.div>
    </section>
  );
};

const NewFeatureSection = () => (
  <section className="relative py-32 bg-gray-900 overflow-hidden">
    {/* Background Image */}
    <motion.div
      initial={{ scale: 1.1, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 0.3 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 z-0"
    >
      <Image alt="Cinematographer Background" className="w-full h-full object-cover" src="/uploads/home.JPG" layout="fill" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111] via-[#111]/80 to-transparent"></div>
    </motion.div>

    {/* Feature Content */}
    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center">
      <div className="w-full md:w-1/2">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-serif text-brand-gold mb-6 leading-tight"
        >
          CINEMATOGRAPHY BY MOTION MASTER
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg"
        >
          We craft compelling visual narratives that resonate with your audience, elevating your brand's presence and impact in the digital landscape.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-brand-gold text-brand-dark px-8 py-3 rounded font-bold hover:bg-brand-goldHover transition-colors uppercase tracking-wider text-sm"
        >
          Explore Our Portfolio
        </motion.button>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, type: "spring" }}
        className="w-full md:w-1/2 mt-12 md:mt-0 flex justify-center"
      >
        <Image src="/uploads/logo8.png" alt="Motion Master Logo" width={300} height={300} className="object-contain" />
      </motion.div>
    </div>
  </section>
);

const NewPortfolioSection = () => (
  <section className="py-24 px-6 md:px-12 bg-[#111111]" id="portfolio">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif text-brand-gold"
        >
          PORTFOLIO
        </motion.h2>
      </div>

      <div className="columns-1 md:columns-3 gap-6 space-y-6">
        {[
          { img: "/uploads/hp (3).jpg", category: "Events", title: "Event Lighting" },
          { img: "/uploads/hp (4).jpg", category: "Production", title: "Music Set" },
          { video: "/uploads/showreel.mp4", category: "Event Production", title: "Showreel" },
          { img: "/uploads/hp (5).jpg", category: "Events", title: "Concert" },
          { img: "/uploads/hp (1).jpg", category: "Video Production", title: "Broadcasting" },
          { img: "/uploads/p5.jpg", category: "Post Production", title: "Post Production" }
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative break-inside-avoid overflow-hidden rounded-sm cursor-pointer"
          >
            {item.video ? (
              <video src={item.video} className="w-full h-full object-cover" autoPlay loop muted playsInline={true} />
            ) : (
              <img alt={item.title} className="w-full h-auto transition-transform duration-700 group-hover:scale-110" src={item.img} />
            )}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6"
            >

            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const NewTestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Motion Master Event Films did an amazing job capturing our wedding day! The photos and video turned out stunning, and they perfectly captured every special moment. Professional, friendly, and talented—highly recommended!",
      name: "Vikum Chathuranga Disanayaka",
      title: "Frequent Visitor",
      img: "https://placehold.co/80x80/222/FFF?text=VD"
    },
    {
      quote: "To Illution Entertainment Australia, Mr. Rusiru Phobe, Ms. Phoebe, and the entire production team — our sincere appreciation for your exceptional work and professionalism.  The feedback from our guests has been overwhelmingly positive, with many describing this as one of the finest gala events we have ever hosted. Your meticulous attention to detail, creativity, and flawless execution elevated the Nalanda Maroon & Silver Centennial Gala Dance 2025 to an extraordinary level.  We extend our heartfelt thanks to Illution Production for your outstanding contribution in making this milestone celebration truly remarkable.",
      name: "Nalanda College Old Boys' Association",
      title: "Frequent Visitor",
      img: "https://placehold.co/80x80/333/EEE?text=NC"
    },
    {
      quote: "Motion Master Event Films did an amazing job capturing our wedding day! The photos and video turned out stunning, and they perfectly captured every special moment. Professional, friendly, and talented—highly recommended!",
      name: "Prabashi Navoda",
      title: "Frequent Visitor",
      img: "/uploads/ch.JPG"
    }
  ];

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="py-24 px-6 md:px-12 bg-[#0e0e0e] border-t border-white/5" id="testimonials">
      <div className="max-w-4xl mx-auto text-center relative">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="block text-gray-400 text-sm tracking-[0.2em] uppercase mb-4"
        >
          Testimonials
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-serif text-brand-gold mb-12"
        >
          WHAT OUR CLIENTS SAY
        </motion.h2>

        <Carousel setApi={setApi} className="relative">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="px-4 md:px-16">
                  <AnimatePresence mode="wait">
                    <motion.blockquote
                      key={current}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5 }}
                      className="text-xl md:text-2xl font-light text-gray-200 italic mb-10 leading-relaxed"
                    >
                      "{testimonial.quote}"
                    </motion.blockquote>
                  </AnimatePresence>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col items-center justify-center"
                  >
                    <cite className="not-italic">
                      <span className="block text-brand-gold font-bold text-lg">{testimonial.name}</span>
                      <span className="block text-gray-500 text-sm mt-1">{testimonial.title}</span>
                    </cite>
                  </motion.div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:inline-flex bg-transparent border-none text-gray-500 hover:text-white h-10 w-10" />
          <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:inline-flex bg-transparent border-none text-gray-500 hover:text-white h-10 w-10" />
        </Carousel>

        <div className="flex justify-center mt-12 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`w-16 h-0.5 transition-all duration-300 ${current === index ? 'bg-brand-gold scale-x-125' : 'bg-gray-700'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
};

function EmailJSContactForm() {
  const form = React.useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState("");

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage("");

    const formData = new FormData(form.current!);
    const data = {
      user_name: formData.get("user_name"),
      user_email: formData.get("user_email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setStatusMessage("Message sent successfully! ✅");
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setStatusMessage(""), 5000);
      } else {
        setStatusMessage(result.message || "Failed to send. Please try again. ❌");
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setStatusMessage("An error occurred. Please try again. ❌");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-[#1a1a1a] p-8 rounded-lg max-w-md mx-auto border border-gray-800">
      <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
        <div className="flex flex-col">
          <input
            type="text"
            name="user_name"
            placeholder="Name"
            required
            className="bg-transparent border border-gray-600 text-gray-300 p-3 rounded focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>
        <div className="flex flex-col">
          <input
            type="email"
            name="user_email"
            placeholder="Email"
            required
            className="bg-transparent border border-gray-600 text-gray-300 p-3 rounded focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>
        <div className="flex flex-col">
          <textarea
            name="message"
            placeholder="Message"
            required
            rows={4}
            className="bg-transparent border border-gray-600 text-gray-300 p-3 rounded focus:outline-none focus:border-orange-500 transition-colors resize-none"
          />
        </div>
        <button
          type="submit"
          disabled={isSending}
          className={`font-bold py-3 rounded mt-2 transition-all ${isSending
              ? "bg-gray-500 cursor-not-allowed text-gray-200"
              : "bg-[#e09e3e] hover:bg-[#c98d34] text-black"
            }`}
        >
          {isSending ? "SENDING..." : "SEND MESSAGE"}
        </button>
        {statusMessage && (
          <p className={`text-center text-sm mt-2 ${statusMessage.includes('success') ? 'text-green-400' : 'text-red-400'}`}>
            {statusMessage}
          </p>
        )}
      </form>
    </div>
  );
}


const NewHomeContactSection = () => (
  <section className="py-24 px-6 md:px-12 bg-[#111111]" id="contact">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="block text-gray-400 text-sm tracking-[0.2em] uppercase mb-2">Contact</span>
        <h2 className="text-4xl md:text-5xl font-serif text-brand-gold mb-12">GET IN TOUCH</h2>

        <div className="space-y-8 text-gray-300 font-light">
          <div className="flex items-start">
            <svg className="h-6 w-6 text-brand-gold mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
            </svg>
            <div>
              <span className="block text-sm text-gray-500 uppercase mb-1">Email</span>
              <a className="hover:text-brand-gold transition-colors" href="mailto:hello@illution.com.au">hello@illution.com.au</a>
            </div>
          </div>

          <div className="flex items-start">
            <svg className="h-6 w-6 text-brand-gold mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
            </svg>
            <div>
              <span className="block text-sm text-gray-500 uppercase mb-1">Phone</span>
              <a className="hover:text-brand-gold transition-colors" href="tel:+61448481515">+61 448 481 515</a>
            </div>
          </div>

          <div className="flex items-start">
            <svg className="h-6 w-6 text-brand-gold mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
            </svg>
            <div>
              <span className="block text-sm text-gray-500 uppercase mb-1">Address</span>
              <span>Melbourne, AU</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <EmailJSContactForm />
      </motion.div>

    </div>
  </section>
);

export default function HomePage() {
  return (
    <>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <HeroSection />
        <ServicesSection />
        <GallerySection />
        <NewFeatureSection />
        <NewPortfolioSection />
        <NewTestimonialsSection />
        <NewHomeContactSection />
      </motion.main>
    </>
  );
}
