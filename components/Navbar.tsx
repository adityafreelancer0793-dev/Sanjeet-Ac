'use client';

import { useState, useEffect } from 'react';
import { Phone, Mail, Clock, MapPin, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export const TopBar = () => (
  <div className="bg-primary text-white py-2 px-4 text-xs md:text-sm hidden md:block">
    <div className="container mx-auto flex justify-between items-center">
      <div className="flex items-center gap-6">
        <span className="flex items-center gap-2"><MapPin size={14} className="text-accent" /> Delhi | Narela | Bawana | Industrial Area | Rohini</span>
        <span className="flex items-center gap-2"><Clock size={14} className="text-accent" /> Mon - Sun: 8:00 AM - 10:00 PM</span>
      </div>
      <div className="flex items-center gap-6">
        <a href="tel:9599493986" className="flex items-center gap-2 hover:text-accent transition-colors"><Phone size={14} className="text-accent" /> +91 9599493986</a>
        <a href="mailto:sanjeetkumar59665@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors"><Mail size={14} className="text-accent" /> sanjeetkumar59665@gmail.com</a>
      </div>
    </div>
  </div>
);

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Areas', href: '#areas' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 md:top-auto w-full z-50 transition-all duration-300",
      isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-3 top-0!" : "bg-transparent py-5 md:py-8"
    )}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">S</div>
          <div>
            <h1 className={cn("font-display font-bold leading-tight", isScrolled ? "text-primary" : "text-white")}>
              Sanjeet AC<br/><span className="text-accent text-sm md:text-base leading-none">Technician</span>
            </h1>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "font-medium transition-colors hover:text-accent underline-offset-4 hover:underline",
                isScrolled ? "text-slate-700" : "text-white"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-accent hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 active:scale-95"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={cn("md:hidden p-2", isScrolled ? "text-primary" : "text-white")}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-slate-800 text-lg font-medium border-b border-slate-100 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:9599493986" 
                className="bg-primary text-white flex items-center justify-center gap-2 py-4 rounded-xl font-bold"
              >
                <Phone size={20} /> Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
