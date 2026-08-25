"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { hotelData } from "@/data/hotel";
import { MapPin, Phone, Mail, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="LET'S PLAN YOUR\nCELEBRATION" 
          subtitle="Get in Touch" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mt-16">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="prose prose-lg text-espresso/80 font-medium mb-12">
              <p>
                Whether you are planning a grand wedding, a corporate retreat, or an intimate gathering, our team is here to assist you in curating the perfect experience.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mr-6 shrink-0">
                  <MapPin size={24} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Visit Us</h4>
                  <p className="text-espresso/70 text-sm leading-relaxed">
                    {hotelData.location.address}<br />
                    {hotelData.location.city}, {hotelData.location.state}<br />
                    {hotelData.location.country}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mr-6 shrink-0">
                  <Phone size={24} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Call PAARV</h4>
                  <p className="text-espresso/70 text-sm mb-1">For event enquiries:</p>
                  <a href={`tel:${hotelData.contact.phone}`} className="text-gold hover:text-espresso transition-colors">
                    {hotelData.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mr-6 shrink-0">
                  <Mail size={24} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Email Us</h4>
                  <p className="text-espresso/70 text-sm mb-1">For general information:</p>
                  <a href={`mailto:${hotelData.contact.email}`} className="text-gold hover:text-espresso transition-colors">
                    {hotelData.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 md:p-12 shadow-xl border border-beige/50 rounded-none relative overflow-hidden"
          >
            <AnimatePresence>
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-white flex flex-col items-center justify-center text-center p-12 z-10"
                >
                  <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} className="text-gold" />
                  </div>
                  <h3 className="font-serif text-3xl text-espresso mb-4">Enquiry Sent Successfully</h3>
                  <p className="text-espresso/70 font-medium mb-8">
                    Thank you for reaching out to {hotelData.name}. Our dedicated event team will get back to you shortly to assist with your request.
                  </p>
                  <Button onClick={() => setIsSuccess(false)} variant="outline">
                    Send Another Enquiry
                  </Button>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <h3 className="font-serif text-3xl mb-8">Request a Quote</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-wider text-espresso/70">Full Name *</label>
                  <input type="text" id="name" required className="w-full bg-beige/20 border border-beige focus:border-gold focus:ring-1 focus:ring-gold outline-none px-4 py-3 transition-all rounded-none" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs uppercase tracking-wider text-espresso/70">Phone Number *</label>
                  <input type="tel" id="phone" required className="w-full bg-beige/20 border border-beige focus:border-gold focus:ring-1 focus:ring-gold outline-none px-4 py-3 transition-all rounded-none" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs uppercase tracking-wider text-espresso/70">Email Address *</label>
                <input type="email" id="email" required className="w-full bg-beige/20 border border-beige focus:border-gold focus:ring-1 focus:ring-gold outline-none px-4 py-3 transition-all rounded-none" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2 md:col-span-1">
                  <label htmlFor="eventType" className="text-xs uppercase tracking-wider text-espresso/70">Event Type</label>
                  <select id="eventType" className="w-full bg-beige/20 border border-beige focus:border-gold focus:ring-1 focus:ring-gold outline-none px-4 py-3 transition-all text-espresso/80 appearance-none rounded-none">
                    <option value="wedding">Wedding</option>
                    <option value="reception">Reception</option>
                    <option value="engagement">Engagement</option>
                    <option value="birthday">Birthday</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="private">Private Celebration</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-1">
                  <label htmlFor="date" className="text-xs uppercase tracking-wider text-espresso/70">Event Date</label>
                  <input type="date" id="date" className="w-full bg-beige/20 border border-beige focus:border-gold focus:ring-1 focus:ring-gold outline-none px-4 py-3 transition-all text-espresso/80 rounded-none" />
                </div>
                <div className="space-y-2 md:col-span-1">
                  <label htmlFor="guests" className="text-xs uppercase tracking-wider text-espresso/70">No. of Guests</label>
                  <input type="number" id="guests" min="1" className="w-full bg-beige/20 border border-beige focus:border-gold focus:ring-1 focus:ring-gold outline-none px-4 py-3 transition-all text-espresso/80 rounded-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-wider text-espresso/70">Additional Requirements / Message</label>
                <textarea id="message" rows={4} className="w-full bg-beige/20 border border-beige focus:border-gold focus:ring-1 focus:ring-gold outline-none px-4 py-3 transition-all resize-none rounded-none"></textarea>
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Get Event Quote"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
