"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonialsData } from "@/data/testimonials";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <section className="py-24 bg-emerald text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="MOMENTS SHARED BY OUR GUESTS" 
          subtitle="Testimonials" 
          className="[&>h2]:text-ivory"
        />

        <div className="relative max-w-4xl mx-auto mt-12 px-12 md:px-24">
          
          <button 
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-ivory/50 hover:text-gold transition-colors p-2"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={32} strokeWidth={1} />
          </button>

          <div className="min-h-[250px] flex items-center justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonialsData[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-gold text-gold mx-1" />
                  ))}
                </div>
                <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-relaxed text-ivory mb-8">
                  "{testimonialsData[currentIndex].text}"
                </p>
                <p className="text-sm tracking-widest uppercase text-gold">
                  {testimonialsData[currentIndex].name}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button 
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-ivory/50 hover:text-gold transition-colors p-2"
            aria-label="Next testimonial"
          >
            <ChevronRight size={32} strokeWidth={1} />
          </button>
          
        </div>
        
        <div className="flex justify-center mt-8 space-x-2">
          {testimonialsData.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-gold w-6' : 'bg-white/30 hover:bg-white/50'}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
