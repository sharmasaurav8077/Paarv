"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function DiningPage() {
  return (
    <>
      <PageHeader 
        title="CULINARY EXCELLENCE" 
        subtitle="Dining at Paarv" 
        image="/Images/7.jpeg"
      />
      
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <SectionHeading 
              title="A FEAST FOR\nTHE SENSES" 
              centered={false}
              className="mb-8"
            />
            <p className="text-espresso/80 font-medium text-lg leading-relaxed mb-8">
              At Paarv, we believe that exceptional food is at the heart of every great experience. Beautiful presentation, memorable flavours and an experience designed to complement every celebration.
            </p>
            <p className="text-espresso/80 font-medium text-lg leading-relaxed mb-10">
              Whether you are enjoying a quiet dinner, hosting a grand banquet, or indulging in our lavish buffet, every meal is prepared with passion and presented with elegance.
            </p>
            <Link href="/contact">
              <Button variant="primary">Reserve a Table</Button>
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 h-[600px]"
          >
            <img 
              src="/Images/7.jpeg" 
              alt="Dining Experience" 
              className="w-full h-full object-cover rounded-none shadow-xl"
            />
          </motion.div>
        </div>

        {/* Menu Section */}
        <div id="menu" className="scroll-mt-32">
          <SectionHeading 
            title="OUR MENUS" 
            subtitle="Discover Our Offerings" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {['À La Carte', 'Banquet Menu', 'Special Events'].map((menu, index) => (
              <motion.div
                key={menu}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-beige/20 p-10 text-center border border-beige hover:border-gold/30 transition-colors"
              >
                <h3 className="font-serif text-2xl text-espresso mb-4">{menu}</h3>
                <p className="text-espresso/70 text-sm font-medium mb-8">
                  Carefully curated selections designed to elevate your dining experience.
                </p>
                <Button variant="outline" className="w-full">Download PDF</Button>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}
