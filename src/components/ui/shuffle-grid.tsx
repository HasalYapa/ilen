
"use client"

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "./button";
import Image from "next/image";

export const ShuffleHero = () => {
  return (
    <section className="w-full px-8 py-32 grid grid-cols-1 md:grid-cols-2 items-center gap-8 max-w-6xl mx-auto">
      <div>
        <span className="block mb-4 text-xs md:text-sm text-primary font-medium">
          Creative Powerhouse
        </span>
        <h3 className="text-4xl md:text-6xl font-semibold text-foreground">
          ILLUTION Entertainment
        </h3>
        <p className="text-base md:text-lg text-muted-foreground my-4 md:my-6">
          We are a creative powerhouse, crafting compelling visual narratives and immersive experiences that elevate your brand. From cinematic productions to large-scale events, we bring your vision to life.
        </p>
        <Button asChild>
          <Link href="/case-studies">Our Work</Link>
        </Button>
      </div>
      <ShuffleGrid />
    </section>
  );
};

const shuffle = (array: (typeof squareData)[0][]) => {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

const squareData = [
  {
    id: 1,
    src: "/uploads/a (1).jpg",
  },
  {
    id: 2,
    src: "/uploads/a (2).jpg",
  },
  {
    id: 3,
    src: "/uploads/a (3).jpg",
  },
  {
    id: 4,
    src: "/uploads/a (4).jpg",
  },
  {
    id: 5,
    src: "/uploads/a (5).jpg",
  },
  {
    id: 6,
    src: "/uploads/a (6).jpg",
  },
  {
    id: 7,
    src: "/uploads/a (7).jpg",
  },
  {
    id: 8,
    src: "/uploads/a (8).jpg",
  },
  {
    id: 9,
    src: "/uploads/a (9).jpg",
  },
  {
    id: 10,
    src: "/uploads/a (10).jpg",
  },
  {
    id: 11,
    src: "/uploads/a (11).jpg",
  },
  {
    id: 12,
    src: "/uploads/a (12).jpg",
  },
  {
    id: 13,
    src: "/uploads/a (13).jpg",
  },
  {
    id: 14,
    src: "/uploads/a (14).jpg",
  },
  {
    id: 15,
    src: "/uploads/a (15).jpg",
  },
  {
    id: 16,
    src: "/uploads/a (16).jpg",
  },
];

const generateSquares = () => {
  return shuffle(squareData).map((sq) => (
    <motion.div
      key={sq.id}
      layout
      transition={{ duration: 1.5, type: "spring" }}
      className="w-full h-full rounded-md overflow-hidden relative"
    >
        <Image
            src={sq.src}
            alt={`Shuffle image ${sq.id}`}
            fill
            className="object-cover"
        />
    </motion.div>
  ));
};

const ShuffleGrid = () => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [squares, setSquares] = useState(generateSquares());

  useEffect(() => {
    shuffleSquares();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const shuffleSquares = () => {
    setSquares(generateSquares());

    timeoutRef.current = setTimeout(shuffleSquares, 3000);
  };

  return (
    <div className="grid grid-cols-4 grid-rows-4 h-[450px] gap-1">
      {squares.map((sq) => sq)}
    </div>
  );
};
