"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { eventsData } from "@/data/events";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function CelebrationsSection() {
  return (
    <section className="py-24 bg-brown text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="YOUR CELEBRATION.\nOUR GRAND STAGE." 
          subtitle="Events" 
          className="[&>h2]:text-cream"
        />
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-muted font-medium text-lg">
            From intimate gatherings to grand celebrations, Paarv provides an elegant setting for life's most important moments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {eventsData.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-80 overflow-hidden border border-gold/20"
            >
            <img loading="lazy" 
              src={event.image} 
              alt={`${event.title} - PAARV Celebration Venue in Modinagar`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-transparent transition-opacity duration-300"></div>
            
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-left">
              <h3 className="font-serif text-2xl text-cream mb-2">{event.title}</h3>
              <p className="text-cream/80 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                {event.description}
              </p>
              <Link href={`/celebrations#${event.id}`} className="text-gold text-xs tracking-widest uppercase hover:text-cream transition-colors">
                Explore &rarr;
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
      
        <div className="mt-16 text-center">
          <Link href="/contact">
            <Button variant="primary">Start Planning</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
