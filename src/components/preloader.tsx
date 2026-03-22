'use client';

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const duration = 2500;
    const interval = 30;
    const increment = (100 / duration) * interval;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsExiting(true);
          setTimeout(onComplete, 800);
          return 100;
        }
        return Math.min(prev + increment, 100);
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-dark"
        >
          {/* Animated background elements */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[400px] h-[400px] bg-brand-gold/20 rounded-full blur-2xl"
          />

          {/* Logo container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Logo with glow effect */}
            <motion.div
              animate={{
                filter: [
                  "drop-shadow(0 0 20px rgba(212, 175, 55, 0.3))",
                  "drop-shadow(0 0 40px rgba(212, 175, 55, 0.5))",
                  "drop-shadow(0 0 20px rgba(212, 175, 55, 0.3))",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="mb-12"
            >
              <motion.div
                initial={{ opacity: 0, rotateY: -90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="flex flex-col items-center gap-4"
              >
                <Image 
                  src="/uploads/logo2.png" 
                  alt="Illution Entertainment Logo" 
                  width={300} 
                  height={100} 
                  className="h-24 md:h-32 object-contain"
                  priority
                />
              </motion.div>
            </motion.div>

            {/* Progress bar container */}
            <div className="relative w-64 md:w-80">
              {/* Progress bar background */}
              <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-gold via-brand-gold to-white rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: "linear" }}
                />
              </div>

              {/* Animated glow on progress bar */}
              <motion.div
                className="absolute top-0 h-[2px] w-16 bg-gradient-to-r from-transparent via-brand-gold/80 to-transparent blur-sm"
                animate={{
                  left: ["0%", "100%"],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Progress percentage */}
              <motion.div
                className="flex justify-center mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tight">
                  {Math.round(progress)}
                </span>
                <span className="text-lg text-white/60 font-mono self-end mb-1 ml-1">
                  %
                </span>
              </motion.div>
            </div>

            {/* Loading text with animated dots */}
            <motion.div
              className="mt-8 flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="text-sm text-white/60 uppercase tracking-[0.3em]">
                Loading
              </span>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 h-1.5 bg-brand-gold rounded-full"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Corner decorations */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 0.5, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-brand-gold/20"
          />
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 0.5, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-brand-gold/20"
          />
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 0.5, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-brand-gold/20"
          />
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 0.5, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-brand-gold/20"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
