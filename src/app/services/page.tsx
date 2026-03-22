
'use client';

import type { Metadata } from 'next';
import Image from 'next/image';
import { PhotoGallery } from '@/components/ui/gallery';
import { LetsWorkTogether } from '@/components/ui/lets-work-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExpandableListItem } from '@/components/ui/expandable-list-item';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const TheChallenge = () => (
  <section className="py-20 md:py-32 bg-brand-dark overflow-hidden">
    <div className="container mx-auto px-4 text-center max-w-[700px]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={fadeInUp} className="mb-4">
          <span className="text-brand-gold font-bold tracking-widest text-sm uppercase border-b border-brand-gold pb-1">The Challenge:</span>
        </motion.div>
        <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl text-white mb-8 font-serif">
          Standing Out in a Crowded Digital World
        </motion.h2>
        <motion.p variants={fadeInUp} className="text-brand-gray-text text-lg leading-relaxed">
          Illution Entertainment offers film and video production, audio and music creation, live event management, AV technology solutions, and digital marketing. We deliver creative content, immersive experiences, and effective promotions tailored to your brand and audience.
        </motion.p>
      </motion.div>
    </div>
  </section>
);

const CoreCapabilities = () => (
  <section className="py-20 bg-brand-dark relative overflow-hidden" id="services">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5 }}
      style={{
        transform: "translate(-50%, -50%)",
      }}
      className="absolute left-1/2 top-1/2 -z-10 mx-auto size-[800px] rounded-full bg-brand-card/20 p-16 [mask-image:linear-gradient(to_top,transparent,transparent,white,white,white,transparent,transparent)] md:size-[1300px] md:p-32"
    >
      <div className="size-full rounded-full bg-brand-card/20 p-16 md:p-32">
        <div className="size-full rounded-full bg-brand-card/20"></div>
      </div>
    </motion.div>
    <div className="container mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
          <h2 className="text-3xl md:text-5xl text-white mb-4 font-serif">Our Core Capabilities</h2>
          <p className="text-brand-gray-text max-w-2xl mx-auto">We provide a complete ecosystem for digital and live experiences, specializing in the synergy between advanced AV technology and creative content.</p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <Tabs defaultValue="av-tech" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="av-tech">AV Tech</TabsTrigger>
            <TabsTrigger value="digital-content">Digital Content</TabsTrigger>
            <TabsTrigger value="event-management">Event Management</TabsTrigger>
          </TabsList>
          <TabsContent value="av-tech">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="border-l-2 border-brand-gold/30 pl-6 py-4"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-brand-card flex items-center justify-center text-brand-gold">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
                <h3 className="text-2xl text-white font-serif">Multi media and AV tech</h3>
              </div>
              <div className="text-brand-gray-text space-y-4">
                  <p>Engineering the technical backbone of your experience.</p>
                  <div className="space-y-3">
                    <ExpandableListItem title="Professional Stage Lighting & Atmospherics">
                      High-fidelity lighting systems ranging from precision fixture profiles to advanced intelligent moving heads. We provide custom aesthetic design and technical console operation for immersive environments.
                    </ExpandableListItem>
                    <ExpandableListItem title="LED Systems & Spatial Projection Mapping">
                      Turnkey LED wall planning, structural rigging, and real-time image processing. Our team specializes in complex video mapping, VDJ services, and large-scale projection for non-traditional surfaces.
                    </ExpandableListItem>
                    <ExpandableListItem title="Technical Stage Design & AV Integration">
                      Comprehensive stage architecture and logistics. We manage the seamless coordination of all AV assets to ensure technical precision from load-in to showtime.
                    </ExpandableListItem>
                  </div>
              </div>
            </motion.div>
          </TabsContent>
          <TabsContent value="digital-content">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="border-l-2 border-brand-gold/30 pl-6 py-4"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-brand-card flex items-center justify-center text-brand-gold">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
                <h3 className="text-2xl text-white font-serif">Digital Content Creating</h3>
              </div>
              <div className="text-brand-gray-text space-y-4">
                  <p>High-impact storytelling through broadcast-grade production.</p>
                  <div className="space-y-3">
                    <ExpandableListItem title="Cinematography & Post-Production (Motion Master)">
                      End-to-end 4K and 8K film production utilizing state-of-the-art capture and editing suites. An all-in-one solution for camera, lighting, and specialized cinematic effects.
                    </ExpandableListItem>
                    <ExpandableListItem title="Professional Audio Engineering & Acoustic Design">
                      From location sound to multi-track studio environments. We offer high-end music recording, dubbing, and foley, finalized with immersive mixing from 5.1 Surround to Dolby Atmos standards.
                    </ExpandableListItem>
                    <ExpandableListItem title="Broadcast, Studio & Podcast Production">
                      Specialized multi-camera live production and TV studio workflows. We provide full-service execution for professional podcasts and broadcast television, from pre-production to air.
                    </ExpandableListItem>
                    <ExpandableListItem title="Commercial & Strategic Social Media Content">
                      High-conversion TV commercials and viral-ready social media assets. We produce everything from cinematic Reels to professional radio and graphic advertisements tailored for brand growth.
                    </ExpandableListItem>
                    <ExpandableListItem title="Creative Design & Visual Identity">
                      Strategic concept development, including mood boarding and visual ideation. We translate ideas into final digital and print assets, ensuring brand consistency across all media.
                    </ExpandableListItem>
                  </div>
              </div>
            </motion.div>
          </TabsContent>
          <TabsContent value="event-management">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="border-l-2 border-brand-gold/30 pl-6 py-4"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-brand-card flex items-center justify-center text-brand-gold">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
                <h3 className="text-2xl text-white font-serif">Events &amp; Concerts management</h3>
              </div>
              <div className="text-brand-gray-text space-y-4">
                <div className="space-y-3">
                  <ExpandableListItem title="Large-Scale Live Productions (Indoor & Outdoor)">
                    <ul className="space-y-2 list-disc list-inside pl-2">
                        <li><strong className="text-white/80">Strategic Event Architecture:</strong> Full-scale planning and concept development for stadium, arena, and outdoor festival environments.</li>
                        <li><strong className="text-white/80">Operational Logistics:</strong> Comprehensive site coordination, ensuring seamless technical and crowd management in any environment.</li>
                    </ul>
                  </ExpandableListItem>
                  <ExpandableListItem title="Concerts & Gala Dinner Dances">
                    <ul className="space-y-2 list-disc list-inside pl-2">
                        <li><strong className="text-white/80">Theatrical Concept Design:</strong> Creative direction and theme development tailored for high-energy concerts and prestigious gala events.</li>
                        <li><strong className="text-white/80">Performance Coordination:</strong> Expert management of artist riders, stage schedules, and technical cues to deliver a world-class show.</li>
                    </ul>
                  </ExpandableListItem>
                  <ExpandableListItem title="Corporate Activations & Brand Promotions">
                    <ul className="space-y-2 list-disc list-inside pl-2">
                        <li><strong className="text-white/80">Strategic Brand Integration:</strong> Concept-driven planning designed to align your event with corporate identity and marketing goals.</li>
                        <li><strong className="text-white/80">Seamless Executive Execution:</strong> Professional coordination of product launches, conferences, and promotional tours with a focus on precision and prestige.</li>
                    </ul>
                  </ExpandableListItem>
                  <ExpandableListItem title="Bespoke Weddings & Private Celebrations">
                    <ul className="space-y-2 list-disc list-inside pl-2">
                          <li><strong className="text-white/80">Cinematic Event Planning:</strong> Crafting intimate and grand concepts that reflect personal style with the production value of a major event.</li>
                          <li><strong className="text-white/80">End-to-End Signature Coordination:</strong> Managing every delicate detail to ensure a stress-free, high-end experience for your most significant life moments.</li>
                      </ul>
                  </ExpandableListItem>
                </div>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative group cursor-pointer mt-20 max-w-4xl mx-auto"
      >
        <div className="absolute inset-0 bg-brand-gold/10 transform translate-x-4 translate-y-4 rounded-lg -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
        <div className="relative overflow-hidden rounded-lg shadow-2xl border border-white/10">
          <div className="w-full">
              <video
                  src="/uploads/showreel.mp4"
                  poster="/uploads/un2.png"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  autoPlay
                  loop
                  muted
                  playsInline
              />
          </div>
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-20 h-20 rounded-full bg-brand-gold/80 flex items-center justify-center">
              <svg className="w-8 h-8 text-brand-dark ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
);

const TechEquip = () => (
    <section className="py-20 bg-brand-dark overflow-hidden">
        <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-8 md:p-12 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -z-10"></div>
                <div className="text-center mb-12">
                    <motion.h2 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="text-3xl md:text-4xl text-brand-gold font-serif uppercase tracking-wider"
                    > 
                      Services we provide 
                    </motion.h2>
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: 96 }}
                      className="bg-brand-gold mx-auto mt-4 rounded-full opacity-50 h-px"
                    ></motion.div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    {[
                      {
                        title: "Digital Content Creating",
                        price: "$75",
                        items: ["Film & Video Production", "Audio & Music Production", "TV Commercials & Social Media", "Print & Digital Media Design"]
                      },
                      {
                        title: "Multi media and AV tech",
                        price: "$200",
                        items: ["Stage plan and organizing", "Live stage lighting and atmosphere effects", "LED wall riging and designing", "Real time video processing"],
                        border: true
                      },
                      {
                        title: "Events & Concerts management",
                        price: "$250",
                        items: ["In door or out door Live events", "Concerts and dinner dancers", "Corporative events & promotions", "Weddings and personal events"],
                        border: true
                      }
                    ].map((service, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className={`p-4 ${service.border ? 'border-t md:border-t-0 md:border-l border-white/10' : ''}`}
                      >
                          <h4 className="text-xl text-white font-serif mb-4 flex items-center justify-center md:justify-start gap-2 flex-wrap">
                              <span className="w-2 h-2 bg-brand-gold rounded-full shrink-0"></span> {service.title}
                              <span className="px-1.5 py-0.5 bg-brand-charcoal border border-brand-gold/30 text-[10px] text-brand-gold uppercase tracking-wider rounded">STARTING FROM {service.price}</span>
                          </h4>
                          <ul className="space-y-2 text-brand-gray-text text-sm md:text-base text-left">
                              {service.items.map((item, i) => (
                                <motion.li 
                                  key={i}
                                  initial={{ opacity: 0, x: -10 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  transition={{ delay: (index * 0.2) + (i * 0.1) }}
                                >
                                  {item}
                                </motion.li>
                              ))}
                          </ul>
                      </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    </section>
);

export default function ServicesPage() {
  return (
    <div className="bg-brand-dark">
      <PhotoGallery />
      <main>
        <TheChallenge />
        <CoreCapabilities />
        <TechEquip />
        <div className="overflow-x-hidden">
          <LetsWorkTogether />
        </div>
      </main>
    </div>
  );
}
