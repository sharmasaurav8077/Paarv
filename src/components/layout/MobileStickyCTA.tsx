"use client";

import { Phone, MessageCircle } from "lucide-react";
import { hotelData } from "@/data/hotel";

export default function MobileStickyCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-[#F7F0DF] border-t border-gold/20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40 overflow-hidden">
      <div className="flex items-center justify-between h-[60px] w-full">
        <a 
          href={`tel:${hotelData.contact.phone.replace(/[^+\d]/g, "")}`} 
          className="w-1/2 flex flex-col items-center justify-center h-full text-[#100A06] hover:text-[#C99A32] transition-colors border-r border-[#100A06]/10"
        >
          <Phone size={18} strokeWidth={1.5} className="mb-1" />
          <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Call</span>
        </a>
        
        <a 
          href={`https://wa.me/${hotelData.contact.whatsapp.replace(/[^+\d]/g, "")}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-1/2 flex flex-col items-center justify-center h-full text-[#100A06] hover:text-[#C99A32] transition-colors"
        >
          <MessageCircle size={18} strokeWidth={1.5} className="mb-1" />
          <span className="text-[10px] tracking-[0.2em] uppercase font-medium">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
