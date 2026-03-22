
"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface PortfolioGalleryProps {
  title?: string;
  archiveButton?: {
    text: string;
    href: string;
  };
  images?: Array<{
    src: string;
    alt: string;
    title?: string;
  }>;
  className?: string;
  maxHeight?: number;
  spacing?: string;
  onImageClick?: (index: number) => void;
  /**
   * Whether to pause marquee animation on hover (mobile only)
   * @default true
   */
  pauseOnHover?: boolean;
  /**
   * Number of times to repeat the content in marquee (mobile only)
   * @default 4
   */
  marqueeRepeat?: number;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};


export function PortfolioGallery({
  title = "Creative Excellence",
  archiveButton = {
    text: "View Our Work",
    href: "#video-showcase"
  },
  images: customImages,
  className = "",
  maxHeight = 120,
  spacing = "-space-x-72 md:-space-x-80",
  onImageClick,
  pauseOnHover = true,
  marqueeRepeat = 4
}: PortfolioGalleryProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  
  const defaultImages = [
    {
        src: "/uploads/gal1.png",
        alt: "TechCorp",
    },
    {
        src: "/uploads/gal2.png",
        alt: "Prestige Properties",
    },
    {
        src: "/uploads/tech1.jpg",
        alt: "Gourmet Inc",
    },
    {
        src: "/uploads/gal4.png",
        alt: "Innovate Co",
    },
    {
        src: "/uploads/gl1.jpg",
        alt: "City Lights",
    },
    {
        src: "/uploads/gl2.jpg",
        alt: "Artisan's Path",
    },
    {
        src: "/uploads/gl3.jpg",
        alt: "Urban Rhythms",
    },
    {
        src: "/uploads/gl4.jpg",
        alt: "Chef's Story",
    },
    {
        src: "/uploads/gl5.jpg",
        alt: "Mountain Echoes",
    },
    {
        src: "/uploads/gl6.jpg",
        alt: "Ocean's Whisper",
    },
  ]
  
  const images = customImages || defaultImages

  return (
    <section
      aria-label={title}
      className={cn("relative py-20 px-4", className)}
      id="archives"
    >

      <div className="relative max-w-7xl mx-auto bg-background/50 backdrop-blur-sm rounded-2xl border border-border overflow-hidden">
        {/* Header Section */}
        <motion.div 
          className="relative z-10 text-center pt-16 pb-8 px-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
            <motion.span variants={fadeInUp} className="block text-xl md:text-2xl font-light tracking-[0.3em] uppercase mb-8 text-brand-gold font-sans">Illusion —</motion.span>
          <motion.h2 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight tracking-wide text-foreground mb-8 text-balance">{title}</motion.h2>
          <motion.p variants={fadeInUp} className="max-w-2xl mx-auto text-lg text-brand-gray-text mb-10 leading-relaxed">
            A showcase of our recent video production, corporate event coverage, and creative brand storytelling.
          </motion.p>

          <motion.div variants={fadeInUp}>
            <Link
              href={archiveButton.href}
              className="inline-flex items-center gap-3 bg-brand-gold text-brand-dark px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-brand-gold/90 transition-colors group mb-20"
            >
              <span>{archiveButton.text}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Desktop 3D overlapping layout - hidden on mobile */}
        <div className="hidden md:block relative h-[400px] -mb-[200px] overflow-hidden">
          <div className={`flex ${spacing} pb-8 pt-40 items-end justify-center`}>
            {images.map((image, index) => {
              // Calculate stagger height - peak in middle, descending to edges
              const totalImages = images.length
              const middle = Math.floor(totalImages / 2)
              const distanceFromMiddle = Math.abs(index - middle)
              const staggerOffset = maxHeight - distanceFromMiddle * 20

              const zIndex = totalImages - index

              const isHovered = hoveredIndex === index
              const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index

              // When hovering: hovered card moves to consistent top position, others move to baseline
              const yOffset = isHovered ? -120 : isOtherHovered ? 0 : -staggerOffset

              return (
                <motion.div
                  key={index}
                  className="group cursor-pointer flex-shrink-0"
                  style={{
                    zIndex: zIndex,
                  }}
                  initial={{
                    transform: `perspective(5000px) rotateY(-45deg) translateY(200px)`,
                    opacity: 0,
                  }}
                  animate={{
                    transform: `perspective(5000px) rotateY(-45deg) translateY(${yOffset}px)`,
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.2, // Much faster hover animation
                    delay: index * 0.05, // Faster entrance stagger
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  onClick={() => onImageClick?.(index)}
                >
                  <div
                    className="relative aspect-video w-64 md:w-80 lg:w-96 rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105"
                    style={{
                      boxShadow: `
                        rgba(0, 0, 0, 0.01) 0.796192px 0px 0.796192px 0px,
                        rgba(0, 0, 0, 0.03) 2.41451px 0px 2.41451px 0px,
                        rgba(0, 0, 0, 0.08) 6.38265px 0px 6.38265px 0px,
                        rgba(0, 0, 0, 0.25) 20px 0px 20px 0px
                      `,
                    }}
                  >
                    <img
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      className="w-full h-full object-cover object-left-top"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Mobile marquee layout */}
        <div className="md:hidden overflow-hidden">
          <div className="block relative pb-8">
            <div
              className={cn(
                "group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]",
                "flex-row"
              )}
            >
              {Array(marqueeRepeat)
                .fill(0)
                .map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex shrink-0 justify-around [gap:var(--gap)]",
                      "animate-marquee flex-row",
                      {
                        "group-hover:[animation-play-state:paused]": pauseOnHover,
                      }
                    )}
                  >
                    {images.map((image, index) => (
                      <div
                        key={`${i}-${index}`}
                        className="group cursor-pointer flex-shrink-0"
                        onClick={() => onImageClick?.(index)}
                      >
                        <div
                          className="relative aspect-video w-64 rounded-lg overflow-hidden transition-transform duration-300 group-hover:scale-105"
                          style={{
                            boxShadow: `
                              rgba(0, 0, 0, 0.01) 0.796192px 0px 0.796192px 0px,
                              rgba(0, 0, 0, 0.03) 2.41451px 0px 2.41451px 0px,
                              rgba(0, 0, 0, 0.08) 6.38265px 0px 6.38265px 0px,
                              rgba(0, 0, 0, 0.25) 20px 0px 20px 0px
                            `,
                          }}
                        >
                          <img
                            src={image.src || "/placeholder.svg"}
                            alt={image.alt}
                            className="w-full h-full object-cover object-left-top"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
