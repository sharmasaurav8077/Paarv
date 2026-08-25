"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { eventsData } from "@/data/events";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function CelebrationsPage() {
  return (
    <>
      <PageHeader 
        title="MOMENTS TO REMEMBER" 
        subtitle="Celebrations & Events" 
        image="/Images/7.jpeg"
      />
      
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {eventsData.map((event, index) => (
          <div key={event.id} id={event.id} className="scroll-mt-32">
            <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2 h-[500px]"
              >
                <img 
                  src={event.image} 
                  alt={event.title} 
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
                <h2 className="font-serif text-4xl text-espresso mb-6">{event.title}</h2>
                <p className="text-espresso/80 text-lg font-medium leading-relaxed mb-10">
                  {event.description} Whether it is an intimate gathering or a grand affair, our spaces are designed to provide the perfect backdrop. Our event planners will work with you to ensure every detail is flawless, from catering and decor to seamless execution.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/venues">
                    <Button variant="outline" className="w-full sm:w-auto">Explore Venues</Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="primary" className="w-full sm:w-auto">Plan Your {event.title}</Button>
                  </Link>
                </div>
              </motion.div>
              
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
