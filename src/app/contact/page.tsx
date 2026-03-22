
'use client';
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Image from 'next/image';
import Link from "next/link"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Camera, Play, Radio, Send, Speaker, Star, Film, Mic, Tv } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { Map, MapMarker, MarkerContent } from '@/components/ui/map';

function PageContactForm() {
    const form = useRef<HTMLFormElement>(null);
    const [isSending, setIsSending] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSending(true);

        const SERVICE_ID = "service_jh2bnqq";
        const TEMPLATE_ID = "template_fcqoypl";
        const PUBLIC_KEY = "aj0tniUVx4BFFyfCl";

        if (form.current) {
        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then(
            (result) => {
                setStatusMessage("Message sent successfully! ✅");
                setIsSending(false);
                form.current?.reset();
                setTimeout(() => setStatusMessage(""), 5000);
            },
            (error) => {
                setStatusMessage("Failed to send. Please try again. ❌");
                setIsSending(false);
                console.error(error.text);
            }
            );
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-surface-dark p-8 md:p-10 rounded-[2.5rem] shadow-elevation-3 border border-white/5 relative overflow-hidden"
        >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
            <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                        <input name="user_name" className="peer block w-full rounded-t-lg border-0 border-b-2 border-white/10 bg-white/5 px-4 pt-6 pb-2 text-foreground focus:border-primary focus:outline-none focus:ring-0" id="name" placeholder=" " type="text" required/>
                        <label className="floating-label absolute left-4 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-muted-foreground duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-3 peer-focus:scale-75" htmlFor="name">
                            Your Name
                        </label>
                    </div>
                    <div className="relative">
                        <input name="user_email" className="peer block w-full rounded-t-lg border-0 border-b-2 border-white/10 bg-white/5 px-4 pt-6 pb-2 text-foreground focus:border-primary focus:outline-none focus:ring-0" id="email" placeholder=" " type="email" required/>
                        <label className="floating-label absolute left-4 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-muted-foreground duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-3 peer-focus:scale-75" htmlFor="email">
                            Email Address
                        </label>
                    </div>
                </div>
                <div className="relative">
                    <textarea name="message" className="peer block w-full rounded-t-lg border-0 border-b-2 border-white/10 bg-white/5 px-4 pt-6 pb-2 text-foreground focus:border-primary focus:outline-none focus:ring-0" id="message" placeholder=" " rows={4} required></textarea>
                    <label className="floating-label absolute left-4 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-muted-foreground duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-3 peer-focus:scale-75" htmlFor="message">
                        Tell us about your project...
                    </label>
                </div>
                 {statusMessage && (
                    <p className={`text-center text-sm -my-2 ${statusMessage.includes('success') ? 'text-green-400' : 'text-red-400'}`}>
                        {statusMessage}
                    </p>
                )}
                <div className="pt-4 flex justify-end">
                    <button className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-bold shadow-md hover:shadow-lg hover:brightness-110 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed" type="submit" disabled={isSending}>
                        {isSending ? "Sending..." : "Send"}
                        <span className="material-symbols-outlined">send</span>
                    </button>
                </div>
            </form>
        </motion.div>
    );
}

const FaqSection = () => {
    const faqItems = [
        {
            id: 'item-1',
            question: 'What services does Illution Entertainment provide?',
            answer: 'We offer a wide range of creative services including film and video production, audio and music production, event and concert management, AV technology setups, and digital marketing solutions tailored to your brand. ',
        },
        {
            id: 'item-2',
            question: 'Can you manage both small and large-scale events?',
            answer: 'Absolutely. From intimate weddings to large outdoor concerts and corporate events, our team is equipped to plan, coordinate, and deliver memorable experiences at any scale. ',
        },
        {
            id: 'item-3',
            question: 'Do you offer custom packages based on budget?',
            answer: 'Yes, we understand every project is unique. We offer flexible, budget-friendly packages that are tailored to your specific needs, without compromising on quality or creativity.',
        },
        {
            id: 'item-4',
            question: 'How involved can I be in the creative process?',
            answer: 'We encourage collaboration! You can be as hands-on or hands-off as you’d like. We value client input and ensure your vision is brought to life with professional guidance and creative expertise. ',
        }
    ];

    return (
        <section className="bg-background py-24 px-6 overflow-hidden">
            <div className="max-w-[960px] mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-xl text-center"
                >
                    <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl uppercase tracking-tighter">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground mt-4 text-balance">Discover quick and comprehensive answers to common questions about our platform, services, and features.</p>
                </motion.div>
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mx-auto mt-12 max-w-xl"
                >
                     <Accordion type="single" collapsible className="bg-card ring-muted w-full rounded-2xl border px-8 py-3 shadow-sm ring-4 dark:ring-0">
                        {faqItems.map((item) => (
                            <AccordionItem key={item.id} value={item.id} className="border-dashed">
                                <AccordionTrigger className="cursor-pointer text-base hover:no-underline">
                                    {item.question}
                                </AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-base">{item.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                    <p className="text-muted-foreground mt-6 text-center">
                        Can't find what you're looking for?{' '}
                        <Link
                            href="/contact"
                            className="text-primary font-medium hover:underline">
                            Contact our team
                        </Link>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

const NewHeroSection = () => {
    return (
        <div className="py-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="order-2 lg:order-1"
                    >
                        <div className="p-10 lg:p-12 shadow-2xl border border-white/10 rounded-3xl relative" style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(40px)' }}>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="flex items-center gap-3 mb-8"
                            >
                                <div className="flex items-center gap-0.5">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} className="w-3.5 h-3.5 stroke-[1.5] text-primary fill-primary" />
                                    ))}
                                </div>
                                <span className="text-xs font-medium text-white/50 font-sans"> 4.9 • 200+ happy clients </span>
                            </motion.div>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tighter mb-8 font-serif font-medium uppercase">
                                Let's Create.
                                <br />
                                <motion.span
                                    initial={{ backgroundPosition: "200% center" }}
                                    animate={{ backgroundPosition: "-200% center" }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                    className="text-primary font-medium bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-primary bg-[length:200%_auto]"
                                >
                                    Together.
                                </motion.span>
                            </h1>
                            <p className="text-lg text-white/60 leading-relaxed mb-12 font-sans">
                                Ready to bring your creative vision to life? Our state-of-the-art facilities and world-class engineers are here to help you produce exceptional content.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 mb-16">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center justify-center px-8 py-4 rounded-xl hover:bg-primary/10 text-white text-sm font-medium border border-primary/20 transition-all duration-300 hover:border-primary/30 bg-primary/10"
                                >
                                    <span className="font-sans">Start Your Project</span>
                                    <Send className="w-4 h-4 stroke-[1.5] ml-2" />
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center justify-center px-8 py-4 rounded-xl hover:bg-white/5 text-white/80 text-sm font-medium border border-white/10 transition-all duration-300 hover:border-white/20" style={{ background: 'rgba(255, 255, 255, 0.03)' }}
                                >
                                    <Play className="w-4 h-4 stroke-[1.5] mr-2" />
                                    <span className="font-sans">View Our Work</span>
                                </motion.button>
                            </div>
                            <div className="grid grid-cols-3 gap-8">
                                {[
                                    { icon: Film, label: "8K Production" },
                                    { icon: Tv, label: "Live Streaming" },
                                    { icon: Mic, label: "Dolby Atmos" }
                                ].map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.8 + idx * 0.1 }}
                                        className="text-center"
                                    >
                                        <div className="w-10 h-10 flex border-white/10 border rounded-xl mr-auto mb-3 ml-auto items-center justify-center" style={{ background: 'rgba(255, 255, 255, 0.03)' }}>
                                            <item.icon className="stroke-[1.5] w-[16px] h-[16px] text-white" />
                                        </div>
                                        <div className="text-xs font-medium text-white/70 font-sans">{item.label}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative order-1 lg:order-2"
                    >
                        <div className="overflow-hidden border border-white/10 rounded-3xl shadow-2xl relative group" style={{ background: 'rgba(255, 255, 255, 0.03)' }}>
                            <motion.div
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="absolute top-8 left-8 flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium border border-white/20 z-10 bg-primary/20 backdrop-blur-[40px]"
                            >
                                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                                <span className="text-white font-sans">Now Booking: 2026</span>
                            </motion.div>
                            <div className="relative w-full h-[500px] lg:h-[650px] overflow-hidden">
                                <Image
                                    src="/uploads/ch.JPG"
                                    alt="Recording Studio"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-6">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 1.2 }}
                                    className="border-white/10 border rounded-2xl pt-6 pr-6 pb-6 pl-6" style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(40px)' }}
                                >
                                    <div className="text-2xl text-white font-medium">200+</div>
                                    <div className="text-sm text-white/60 mt-1 font-sans">Projects Completed</div>
                                </motion.div>
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 1.3 }}
                                    className="rounded-2xl p-6 border border-white/10" style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(40px)' }}
                                >
                                    <div className="text-2xl text-white font-medium">100%</div>
                                    <div className="text-sm text-white/60 mt-1 font-sans">Client Satisfaction</div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default function ContactPage() {
    return (
        <main className="flex flex-col w-full bg-background">
            <NewHeroSection />
            
            <section className="bg-background py-20 px-6 relative z-10 border-t border-white/5">
                <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5 flex flex-col justify-center space-y-10"
                    >
                        <div>
                            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold mb-4 tracking-wide uppercase border border-primary/20">Contact Us</span>
                            <h3 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 text-foreground uppercase italic">Get in Touch</h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Have a project in mind? We'd love to hear from you. Fill out the form or reach out directly via phone or email.
                            </p>
                        </div>
                        <div className="space-y-6">
                            {[
                                { icon: 'call', label: 'Phone', value: '+61 448 481 515', href: 'tel:+61448481515' },
                                { icon: 'mail', label: 'Email', value: 'hello@illution.com.au', href: 'mailto:hello@illution.com.au' }
                            ].map((contact, i) => (
                                <motion.a 
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-4 group p-4 -ml-4 rounded-xl hover:bg-card transition-all" 
                                    href={contact.href}
                                >
                                    <div className="size-12 bg-card border border-white/10 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground rounded-full flex items-center justify-center transition-colors shadow-sm text-primary">
                                        <span className="material-symbols-outlined">{contact.icon}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">{contact.label}</span>
                                        <span className="text-lg font-bold text-foreground">{contact.value}</span>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                        <div className="pt-4">
                            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-widest">Follow Us</h4>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    { name: 'Instagram', url: 'https://www.instagram.com/illution_ent?igsh=MXNiZG5md25pYzNyeA==' },
                                    { name: 'YouTube', url: 'https://youtube.com/@illutionentertainment747?si=BSewPQPg-Zu3HeuL' }
                                ].map((social, i) => (
                                    <motion.a 
                                        key={i}
                                        whileHover={{ y: -5, backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }}
                                        className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-card text-foreground transition-all" 
                                        href={social.url}
                                        target="_blank" rel="noopener noreferrer"
                                    >
                                        <span className="text-sm font-medium">{social.name}</span>
                                        <span className="material-symbols-outlined text-sm">north_east</span>
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                    <div className="lg:col-span-7">
                       <PageContactForm />
                    </div>
                </div>
            </section>

            <FaqSection />

            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="w-full h-[550px] relative bg-background border-t border-white/5"
            >
                <Map
                    center={[144.9631, -37.8136]}
                    zoom={12}
                    scrollZoom={false}
                >
                    <MapMarker longitude={144.9631} latitude={-37.8136}>
                        <MarkerContent>
                           <div className="relative">
                                <div className="absolute -inset-1.5 bg-primary rounded-full animate-ping" />
                                <div className="relative size-4 rounded-full bg-primary border-2 border-background" />
                            </div>
                        </MarkerContent>
                    </MapMarker>
                </Map>
                <motion.div 
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="absolute bottom-6 left-6 right-6 md:left-auto md:right-12 md:top-12 md:bottom-auto md:w-80 bg-card p-6 rounded-2xl shadow-elevation-3 z-20 border border-white/10"
                >
                    <div className="flex items-start justify-between mb-4">
                        <Image src="/uploads/logo1.png" alt="ILLUTION Studios Logo" width={40} height={40} className="rounded-full" />
                        <span className="bg-green-500/10 text-green-400 text-xs font-bold px-2 py-1 rounded-md border border-green-500/20">OPEN NOW</span>
                    </div>
                    <h4 className="text-xl font-bold mb-1 text-foreground">ILLUTION ENTERTAINMENT</h4>
                    <p className="text-muted-foreground text-sm mb-4">Melbourne, AU</p>
                    <div className="border-t border-white/10 pt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground font-medium">Hours</span>
                            <span className="font-bold text-foreground">Always Open</span>
                        </div>
                    </div>
                    <button className="w-full mt-6 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all text-sm font-bold flex items-center justify-center gap-2 text-foreground">
                        Get Directions
                        <span className="material-symbols-outlined text-sm">directions</span>
                    </button>
                </motion.div>
            </motion.section>
        </main>
    );
}

    

    

    