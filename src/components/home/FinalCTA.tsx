"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative py-32 flex items-center justify-center overflow-hidden w-full max-w-full">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img loading="lazy" 
          src="/Images/15.jpeg" 
          alt="PAARV Event Celebration Venue Modinagar" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/80"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-cream mb-8 leading-tight">
            YOUR MOMENT DESERVES<br />
            <span className="italic text-gold font-medium">A BEAUTIFUL SETTING.</span>
          </h2>
          <p className="text-cream/80 text-lg mb-10 max-w-2xl mx-auto font-medium">
            Contact our dedicated event team to begin planning your extraordinary celebration at PAARV.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/contact">
              <Button variant="primary" className="w-full sm:w-auto px-8">Plan Your Event</Button>
            </Link>
            <Link href="/contact">
              <Button variant="goldOutline" className="w-full sm:w-auto px-8">Contact PAARV</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
