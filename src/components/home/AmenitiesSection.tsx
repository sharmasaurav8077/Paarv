"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { amenitiesData } from "@/data/hotel";
import * as LucideIcons from "lucide-react";

export default function AmenitiesSection() {
  return (
    <section className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="EVERYTHING FOR\nYOUR EVENT" 
          subtitle="Our Facilities" 
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mt-16">
          {amenitiesData.map((amenity, index) => {
            // @ts-ignore - dynamic icon access
            const Icon = LucideIcons[amenity.icon] || LucideIcons.CheckCircle;
            
            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 border border-transparent hover:border-gold/20 hover:bg-white rounded-none transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-full bg-beige flex items-center justify-center mb-4 group-hover:bg-gold/10 transition-colors">
                  <Icon size={28} className="text-gold stroke-[1.5]" />
                </div>
                <h4 className="font-serif text-lg text-espresso">{amenity.name}</h4>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
