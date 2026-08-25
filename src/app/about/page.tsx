"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { hotelData } from "@/data/hotel";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <>
      <PageHeader 
        title="OUR STORY" 
        subtitle="About Paarv" 
        image="/Images/7.jpeg"
      />
      
      <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title={"REDEFINING LUXURY\nIN MODINAGAR"} 
        />
        
        <div className="prose prose-lg mx-auto text-espresso/80 font-medium text-center leading-relaxed space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Welcome to {hotelData.name}, a premier destination where elegance and heartfelt hospitality seamlessly intertwine. Located in the heart of Modinagar at the CMD Campus, we have created a space designed for those who appreciate the finer things in life.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Our vision was to establish a landmark that doesn't just offer banquet halls, but provides a canvas for life's most precious moments. From intimate gatherings to grand weddings, {hotelData.name} stands as a testament to unparalleled service and sophisticated design.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Every space within our property has been meticulously crafted to exude warmth, luxury, and comfort. We invite you to experience hospitality that goes beyond expectations, where every detail is curated to make your celebrations truly timeless.
          </motion.p>
        </div>
      </div>
      
      {/* Large Image Break */}
      <div className="w-full h-[60vh] min-h-[400px]">
        <img 
          src="/Images/7.jpeg" 
          alt="Paarv Interior Design" 
          className="w-full h-full object-cover"
        />
      </div>
    </>
  );
}
