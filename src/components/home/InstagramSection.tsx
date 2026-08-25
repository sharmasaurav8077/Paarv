"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { hotelData } from "@/data/hotel";

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const igImages = [
  "/Images/11.jpeg",
  "/Images/12.jpeg",
  "/Images/13.jpeg",
  "/Images/14.jpeg",
  "/Images/15.jpeg",
  "/Images/16.jpeg",
];

export default function InstagramSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading 
        title="LIFE AT @PAARVHOTEL" 
        subtitle="Social" 
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 mt-12">
        {igImages.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative aspect-square overflow-hidden group cursor-pointer"
          >
            <img 
              src={src} 
              alt={`Instagram post ${index + 1}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-espresso/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <InstagramIcon size={32} className="text-white" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a 
          href={hotelData.social.instagram} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center text-espresso tracking-widest uppercase text-sm hover:text-gold transition-colors font-medium"
        >
          <InstagramIcon size={18} className="mr-2" />
          Follow @PAARVHOTEL
        </a>
      </div>
    </section>
  );
}
