"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function DiningSection() {
  return (
    <section className="py-24 bg-cream text-espresso w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 lg:gap-20">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 h-[500px] lg:h-[650px] relative"
          >
            <img loading="lazy" 
              src="/Images/9.jpeg" 
              alt="Fine Dining at PAARV Event Venue Modinagar" 
              className="w-full h-full object-cover rounded-none"
            />
            <div className="absolute inset-0 border-2 border-gold/40 m-6 pointer-events-none"></div>
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <span className="block text-gold text-sm tracking-[0.2em] uppercase mb-4 font-semibold">
              Dining & Catering
            </span>
            <SectionHeading 
              title="A TASTE WORTH REMEMBERING" 
              centered={false} 
              className="mb-8"
            />
            
            <p className="text-espresso/80 text-lg leading-relaxed mb-10 font-medium">
              Beautiful presentation, memorable flavours and an experience designed to complement every celebration.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dining">
                <Button variant="primary" className="w-full sm:w-auto">Explore Dining</Button>
              </Link>
              <Link href="/dining#menu">
                <Button variant="outline" className="w-full sm:w-auto">View Menu</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
