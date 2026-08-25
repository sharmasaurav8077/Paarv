"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function IntroSection() {
  return (
    <section className="py-24 md:py-32 bg-cream text-espresso overflow-hidden w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="block text-gold text-sm tracking-[0.2em] uppercase mb-4 font-semibold">
              THE PAARV EXPERIENCE
            </span>
            <SectionHeading 
              title="A PLACE MADE\nFOR MOMENTS" 
              centered={false} 
              className="mb-8"
            />
            
            <p className="text-espresso/80 text-lg leading-relaxed mb-10 font-medium max-w-lg">
              From grand celebrations to intimate gatherings, Paarv offers the perfect setting to make your moments truly unforgettable.
            </p>
            
            <div>
              <Link href="/about">
                <Button variant="outline" className="border-gold text-espresso hover:bg-gold hover:text-espresso">
                  DISCOVER PAARV
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] md:h-[700px] w-full"
          >
            <div className="absolute inset-0 border-2 border-gold/30 m-4 pointer-events-none z-10"></div>
            <img loading="lazy" 
              src="/Images/8.jpeg" 
              alt="PAARV Banquet Celebration Venue in Modinagar Interior" 
              className="w-full h-full object-cover shadow-2xl relative z-0"
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
