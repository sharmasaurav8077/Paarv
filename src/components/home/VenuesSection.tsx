"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { venuesData } from "@/data/venues";
import Link from "next/link";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function VenuesSection() {
  return (
    <section className="py-24 bg-espresso text-white w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="OUR BANQUET SPACES" 
          subtitle="SPACES DESIGNED TO IMPRESS" 
          className="[&>h2]:text-white"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {venuesData.slice(0, 4).map((venue, index) => (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group flex flex-col bg-espresso border border-gold/30 hover:border-gold-bright transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img loading="lazy" 
                  src={venue.image} 
                  alt={`${venue.name} - PAARV Banquet Celebration Venue in Modinagar`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-serif font-semibold text-2xl lg:text-3xl text-gold mb-3 transition-colors">{venue.name}</h3>
                
                <div className="flex items-center text-sm text-muted mb-4 font-medium">
                  <Users size={16} className="mr-2 text-gold-bright" />
                  {venue.capacity}
                </div>

                <p className="text-cream/80 text-sm md:text-base leading-relaxed font-medium mb-8 flex-grow line-clamp-3">
                  {venue.facilities.join(" \u2022 ")}
                </p>

                <div className="mt-auto">
                  <Link href={`/venues#${venue.id}`}>
                    <Button variant="goldOutline" className="w-full">
                      Explore Venue
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
