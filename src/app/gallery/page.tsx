"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { galleryData, GalleryCategory } from "@/data/gallery";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const categories: GalleryCategory[] = ["ALL", "BANQUET", "WEDDINGS", "EVENTS", "DINING", "CELEBRATIONS"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("ALL");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filteredImages = activeCategory === "ALL" 
    ? galleryData 
    : galleryData.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => setSelectedImageIndex(index);
  const closeLightbox = () => setSelectedImageIndex(null);
  
  const nextImage = (e?: React.MouseEvent | KeyboardEvent) => {
    if (e && 'stopPropagation' in e) e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredImages.length);
    }
  };
  
  const prevImage = (e?: React.MouseEvent | KeyboardEvent) => {
    if (e && 'stopPropagation' in e) e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage(e);
      if (e.key === "ArrowLeft") prevImage(e);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, nextImage, prevImage]);

  return (
    <div className="bg-cream min-h-screen">
      <PageHeader 
        title="GALLERY" 
        subtitle="VISUAL JOURNEY" 
        image="/Images/7.jpeg"
      />
      
      <div className="py-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedImageIndex(null);
              }}
              className={cn(
                "text-xs md:text-sm tracking-[0.2em] uppercase font-medium transition-all duration-300 pb-1 border-b-2",
                activeCategory === cat 
                  ? "text-espresso border-gold" 
                  : "text-espresso/60 border-transparent hover:text-gold hover:border-gold/50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 
          Grid Layout 
          Mobile: 2 cols, Gap 12px
          Tablet: 3 cols, Gap 16px
          Desktop: 4 cols, Gap 20px
        */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[12px] md:gap-[16px] lg:gap-[20px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, index) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer overflow-hidden border border-[rgba(201,154,50,0.25)] h-[240px] md:h-[280px] lg:h-[320px] w-full bg-espresso"
                onClick={() => openLightbox(index)}
              >
                <img
                  loading="lazy"
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-[1.04]"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center text-gold transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <Plus size={20} strokeWidth={1.5} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-espresso/95 backdrop-blur-sm flex flex-col items-center justify-center"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-6 right-6 text-gold/80 hover:text-gold transition-colors p-2"
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              aria-label="Close lightbox"
            >
              <X size={32} strokeWidth={1} />
            </button>

            <div className="relative w-full max-w-6xl max-h-[85vh] px-4 md:px-16 flex items-center justify-center">
              
              <button 
                className="absolute left-4 md:left-8 text-gold/60 hover:text-gold transition-colors p-2 z-10"
                onClick={prevImage}
                aria-label="Previous image"
              >
                <ChevronLeft size={40} strokeWidth={1} />
              </button>

              <motion.img
                key={selectedImageIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                src={filteredImages[selectedImageIndex].src}
                alt={filteredImages[selectedImageIndex].alt}
                className="max-w-full max-h-[85vh] object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />

              <button 
                className="absolute right-4 md:right-8 text-gold/60 hover:text-gold transition-colors p-2 z-10"
                onClick={nextImage}
                aria-label="Next image"
              >
                <ChevronRight size={40} strokeWidth={1} />
              </button>
            </div>
            
            <div className="absolute bottom-8 text-gold/80 tracking-widest text-sm font-medium">
              {selectedImageIndex + 1} / {filteredImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
