"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Menu, X, MessageCircle } from "lucide-react";
import { hotelData } from "@/data/hotel";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "BANQUET", href: "/venues" },
  { name: "CELEBRATIONS", href: "/celebrations" },
  { name: "DINING", href: "/dining" },
  { name: "GALLERY", href: "/gallery" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          
          setIsScrolled(currentScrollY > 50);

          if (currentScrollY === 0) {
            setIsHidden(false);
          } else if (!isMobileMenuOpen) {
            // Scroll Down
            if (currentScrollY > lastScrollY && currentScrollY > 100 && currentScrollY - lastScrollY > 10) {
              setIsHidden(true);
            } 
            // Scroll Up
            else if (currentScrollY < lastScrollY && lastScrollY - currentScrollY > 10) {
              setIsHidden(false);
            }
          }
          
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: isHidden ? "-100%" : 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed w-full z-50 transition-colors duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-espresso shadow-lg border-b border-gold/10"
            : "bg-[#100A06]/45 backdrop-blur-md"
        }`}
      >
        {/* Top Info Bar - Hidden on Mobile/Tablet, collapses on scroll */}
        <div
          className={`hidden lg:flex justify-between items-center px-8 border-b border-white/10 transition-all duration-500 overflow-hidden ${
            isScrolled ? "h-0 opacity-0 border-transparent" : "h-10 opacity-100"
          }`}
        >
          {/* Contact Info (Left) */}
          <div className="flex space-x-6 text-[11px] font-medium tracking-widest text-cream/80">
            <a href={`mailto:${hotelData.contact.email}`} className="flex items-center hover:text-gold transition-colors">
              <Mail size={12} className="mr-2" />
              {hotelData.contact.email}
            </a>
            <a href={`tel:${hotelData.contact.phone}`} className="flex items-center hover:text-gold transition-colors">
              <Phone size={12} className="mr-2" />
              {hotelData.contact.phone}
            </a>
          </div>

          {/* Social (Right) */}
          <div className="flex items-center space-x-4">
            <a href={hotelData.social.instagram} target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-gold transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href={hotelData.social.facebook} target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-gold transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href={`https://wa.me/${hotelData.contact.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-gold transition-colors">
              <MessageCircle size={14} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center transition-all duration-500 ${isScrolled ? "h-16 md:h-20" : "h-20 md:h-24"}`}>
            
            {/* Logo */}
            <div className="flex-shrink-0 z-50">
              <Link href="/">
                <img
                  src={hotelData.logo}
                  alt="PAARV Banquet Celebration Venue Modinagar Logo"
                  className={`w-auto object-contain transition-all duration-500 max-w-[120px] sm:max-w-[140px] md:max-w-[160px] ${
                    isScrolled ? "h-12" : "h-14 md:h-16"
                  }`}
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] font-semibold tracking-[0.2em] transition-colors relative group ${
                    pathname === link.href ? "text-gold" : "text-cream hover:text-gold"
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-[1px] bg-gold transition-all duration-300 ${
                    pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}></span>
                </Link>
              ))}
              <div className="pl-4">
                <Link href="/contact">
                  <Button variant="primary" className="py-2 px-6 text-[11px]">
                    PLAN YOUR EVENT
                  </Button>
                </Link>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden z-50">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gold p-2 hover:bg-white/5 rounded-full transition-colors focus:outline-none"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Full-screen Dark Luxury Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-40 bg-espresso flex flex-col justify-center px-8 sm:px-12"
          >
            <div className="flex flex-col space-y-8 mt-12 w-full max-w-sm mx-auto">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className={`block text-xl sm:text-2xl font-serif font-semibold tracking-widest ${
                      pathname === link.href ? "text-gold" : "text-cream hover:text-gold"
                    } transition-colors`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.05, duration: 0.4 }}
                className="pt-8 border-t border-white/10"
              >
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full justify-center py-4 text-sm">
                    PLAN YOUR EVENT
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
