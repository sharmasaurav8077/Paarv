import Link from "next/link";
import { hotelData } from "@/data/hotel";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream pt-20 pb-[80px] md:pb-8 w-full max-w-full overflow-hidden">
      {/* 1px Luxury Gold Top Border */}
      <div className="w-full h-px bg-gold absolute top-0 left-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1 - Brand */}
          <div>
            <Link href="/" className="mb-6 block">
              <img src={hotelData.logo} alt="PAARV Banquet Celebration Venue Modinagar Logo" className="h-16 w-auto" />
            </Link>
            <p className="text-muted tracking-widest text-sm uppercase mb-6 font-medium">
              {hotelData.tagline}
            </p>
            <div className="flex space-x-4">
              <a href={hotelData.social.instagram} target="_blank" rel="noopener noreferrer" className="w-11 h-11 flex items-center justify-center text-gold hover:text-white transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href={hotelData.social.facebook} target="_blank" rel="noopener noreferrer" className="w-11 h-11 flex items-center justify-center text-gold hover:text-white transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href={`https://wa.me/${hotelData.contact.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-11 h-11 flex items-center justify-center text-gold hover:text-white transition-colors duration-300">
                <MessageCircle size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-gold font-serif font-semibold text-xl tracking-wider mb-6">QUICK LINKS</h4>
            <ul className="space-y-3 font-medium text-muted">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About</Link></li>
              <li><Link href="/venues" className="hover:text-gold transition-colors">Banquet</Link></li>
              <li><Link href="/celebrations" className="hover:text-gold transition-colors">Celebrations</Link></li>
              <li><Link href="/dining" className="hover:text-gold transition-colors">Dining</Link></li>
              <li><Link href="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Plan Your Event</Link></li>
            </ul>
          </div>

          {/* Column 3 - Contact Us */}
          <div>
            <h4 className="text-gold font-serif font-semibold text-xl tracking-wider mb-6">CONTACT US</h4>
            <ul className="space-y-4 font-medium text-muted">
              <li className="flex items-start">
                <MapPin size={20} strokeWidth={1.5} className="text-gold mr-3 mt-1 flex-shrink-0" />
                <span>{hotelData.location.address},<br />{hotelData.location.city}, {hotelData.location.state}</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} strokeWidth={1.5} className="text-gold mr-3 flex-shrink-0" />
                <a href={`tel:${hotelData.contact.phone}`} className="hover:text-gold transition-colors">
                  {hotelData.contact.phone}
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={20} strokeWidth={1.5} className="text-gold mr-3 flex-shrink-0" />
                <a href={`mailto:${hotelData.contact.email}`} className="hover:text-gold transition-colors">
                  {hotelData.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Follow Us */}
          <div>
            <h4 className="text-gold font-serif font-semibold text-xl tracking-wider mb-6">FOLLOW US</h4>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <a 
                  key={num} 
                  href={hotelData.social.instagram}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block aspect-square overflow-hidden border border-transparent hover:border-gold transition-colors"
                >
                  <img 
                    src={`/Images/${num}.jpeg`} 
                    alt={`Gallery ${num}`} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                  />
                </a>
              ))}
            </div>
            <a 
              href={hotelData.social.instagram}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-xs tracking-widest uppercase text-gold hover:text-white transition-colors"
            >
              @paarvhotel
            </a>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gold/30 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-medium text-muted gap-4">
          <p>&copy; 2026 PAARV. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Terms & Conditions</Link>
          </div>
        </div>
        
        {/* Credit */}
        <div className="mt-8 pt-[18px] pb-[18px] text-center w-full flex flex-col items-center justify-center">
          <span className="text-[#C8BFAE] text-[11px] sm:text-[12px] md:text-[14px] uppercase tracking-[0.2em] mb-1">
            Designed & Developed by
          </span>
          <a 
            href="https://arvinitatechnology.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#C99A32] text-[11px] sm:text-[12px] md:text-[14px] uppercase tracking-[0.2em] font-semibold hover:text-white transition-colors"
          >
            ARVINITA TECHNOLOGY
          </a>
        </div>
      </div>
    </footer>
  );
}
