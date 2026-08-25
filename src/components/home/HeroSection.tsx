"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const slides = Array.from({ length: 16 }, (_, i) => {
  const index = i + 1;
  const headings = [
    "WHERE EVERY CELEBRATION BECOMES TIMELESS",
    "CRAFTED FOR BEAUTIFUL MOMENTS",
    "CELEBRATE IN STYLE",
    "YOUR OCCASION. OUR SPACE.",
    "A SETTING LIKE NO OTHER",
    "MOMENTS TO CHERISH FOREVER"
  ];
  
  const order = [16, 2, 7, 4, 1, 3, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15];
  const imgId = order[i];

  return {
    id: imgId,
    image: `/Images/${imgId}.jpeg`,
    heading: headings[i % headings.length]
  };
});

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const SLIDE_DURATION = 6000;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [nextSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <section className="relative min-h-[100svh] lg:h-[100vh] w-full max-w-full flex flex-col justify-end overflow-hidden bg-espresso">
      
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={slides[currentIndex].image}
              alt="Paarv Event Space"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
            {/* Very subtle cinematic overlay to ensure text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#100A06]/90 via-[#100A06]/30 to-black/40"></div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-4 md:left-8 flex items-center z-20 pointer-events-none">
        <button 
          onClick={prevSlide}
          aria-label="Previous slide"
          className="pointer-events-auto w-12 h-12 flex items-center justify-center rounded-full border border-gold bg-transparent text-gold hover:bg-gold hover:text-espresso hover:border-gold-bright transition-all duration-300 group"
        >
          <ChevronLeft size={24} strokeWidth={1.5} className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-4 md:right-8 flex items-center z-20 pointer-events-none">
        <button 
          onClick={nextSlide}
          aria-label="Next slide"
          className="pointer-events-auto w-12 h-12 flex items-center justify-center rounded-full border border-gold bg-transparent text-gold hover:bg-gold hover:text-espresso hover:border-gold-bright transition-all duration-300 group"
        >
          <ChevronRight size={24} strokeWidth={1.5} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Center Content Panel */}
      <div className="relative z-10 w-full px-4 mb-24 md:mb-32 flex justify-center pointer-events-none">
        <div className="bg-[#100A06]/60 backdrop-blur-md border border-white/10 p-8 md:p-12 text-center max-w-3xl w-full pointer-events-auto">
          <motion.div
            key={`text-${currentIndex}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block text-gold text-xs tracking-[0.3em] uppercase mb-4 font-semibold">
              Welcome to PAARV
            </span>
            <h1 className="font-serif font-semibold text-[clamp(27px,5vw,54px)] text-cream mb-8 tracking-wide leading-tight drop-shadow-md">
              {slides[currentIndex].heading}
            </h1>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button 
                  className="w-full sm:w-auto px-8 bg-gold text-espresso hover:bg-gold-bright border-gold hover:bg-gold-bright tracking-widest text-[13px]"
                >
                  Plan Your Event
                </Button>
              </Link>
              <Link href="/venues">
                <Button 
                  className="w-full sm:w-auto px-8 bg-transparent text-gold border-gold hover:bg-gold hover:text-espresso hover:border-gold-bright tracking-widest text-[13px]"
                >
                  Explore Banquets
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Indicators */}
      <div className="absolute bottom-0 inset-x-0 h-24 pb-14 md:pb-0 flex items-center justify-center px-6 md:px-12 z-20">
        {/* Scroll Indicator */}
        <div className="flex flex-col items-center justify-center absolute bottom-8">
          <span className="text-cream/70 text-[10px] tracking-[0.2em] uppercase mb-3">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <motion.div
              animate={{ y: [0, 48, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-full h-1/3 bg-gold absolute top-0"
            />
          </div>
        </div>
      </div>

    </section>
  );
}
