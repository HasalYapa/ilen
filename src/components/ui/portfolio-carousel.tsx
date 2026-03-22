
'use client';
import { Carousel } from "@ark-ui/react/carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function PortfolioCarousel() {
    const projects = [
        {
            type: 'video',
            title: "The Future of Finance: Global Summit",
            client: "Veridian Capital",
            service: "Corporate Event & Live Streaming",
            full: "/uploads/Show Reel.mp4",
            thumb: "/uploads/gal5.png",
        },
        {
            type: 'image',
            title: "Concert 2023",
            client: "Music Live",
            service: "Event Production",
            full: "/uploads/gal4.png",
            thumb: "/uploads/gal4.png"
        },
        {
            type: 'image',
            title: "Tech Launch",
            client: "Nexus Tech",
            service: "Product Reveal",
            full: "/uploads/gal5.png",
            thumb: "/uploads/gal5.png"
        }
    ];

    const [currentPage, setCurrentPage] = useState(0);


  return (
    <Carousel.Root
      className="max-w-4xl mx-auto"
      onPageChange={(details) => setCurrentPage(details.page)}
    >
        <Carousel.ItemGroup className="overflow-hidden rounded-lg shadow-2xl mb-6 bg-card">
            {projects.map((project, index) => (
            <Carousel.Item key={index} index={index}>
                {project.type === 'video' ? (
                    <video
                        src={project.full}
                        className="w-full h-full object-cover"
                        autoPlay={currentPage === index}
                        loop
                        muted
                        controls
                    />
                ) : (
                    <img
                        src={project.full}
                        alt={`Slide ${project.title}`}
                        className="w-full h-full object-cover"
                    />
                )}
               
            </Carousel.Item>
            ))}
        </Carousel.ItemGroup>

      <div className="flex items-center gap-4">
        <Carousel.PrevTrigger className="p-2 bg-brand-card hover:bg-brand-card/80 text-white rounded-lg transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed">
          <ChevronLeft />
        </Carousel.PrevTrigger>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar flex-1 px-2">
          {projects.map((project, index) => (
            <Carousel.Indicator
              key={index}
              index={index}
              className="shrink-0 border-2 border-transparent data-[current]:border-brand-gold rounded-md overflow-hidden cursor-pointer transition-all hover:border-white/50"
            >
              <img
                src={project.thumb}
                alt={`Thumbnail ${project.title}`}
                className="w-24 h-16 object-cover"
              />
            </Carousel.Indicator>
          ))}
        </div>

        <Carousel.NextTrigger className="p-2 bg-brand-card hover:bg-brand-card/80 text-white rounded-lg transition-colors shrink-0 disabled:opacity-50 disabled:cursor-not-allowed">
          <ChevronRight />
        </Carousel.NextTrigger>
      </div>
    </Carousel.Root>
  );
}
