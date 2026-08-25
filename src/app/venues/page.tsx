"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { venuesData } from "@/data/venues";
import { motion } from "framer-motion";
import { Users, LayoutTemplate, Check } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function VenuesPage() {
  return (
    <>
      <PageHeader 
        title="OUR VENUES" 
        subtitle="Spaces Designed to Impress" 
        image="/Images/7.jpeg"
      />
      
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {venuesData.map((venue, index) => (
          <div key={venue.id} id={venue.id} className="scroll-mt-32">
            <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2 h-[500px]"
              >
                <img 
                  src={venue.image} 
                  alt={venue.name} 
                  className="w-full h-full object-cover rounded-none shadow-lg"
                />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full lg:w-1/2"
              >
                <h2 className="font-serif text-4xl text-espresso mb-6">{venue.name}</h2>
                
                <div className="flex flex-wrap gap-6 text-sm tracking-wider uppercase opacity-80 mb-8 border-b border-beige pb-6">
                  <span className="flex items-center"><Users size={16} className="mr-2 text-gold" /> {venue.capacity}</span>
                  <span className="flex items-center"><LayoutTemplate size={16} className="mr-2 text-gold" /> Best for: {venue.eventTypes.join(", ")}</span>
                </div>
                
                <div className="mb-10">
                  <h4 className="text-sm tracking-widest uppercase text-espresso font-medium mb-4">Venue Facilities</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                    {venue.facilities.map((facility, i) => (
                      <li key={i} className="flex items-center text-espresso/70 text-sm">
                        <Check size={16} className="text-gold mr-3 shrink-0" />
                        {facility}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link href="/contact">
                  <Button variant="primary">Request Quote</Button>
                </Link>
              </motion.div>
              
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
