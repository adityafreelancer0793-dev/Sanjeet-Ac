'use client';

import { motion } from 'motion/react';
import { Phone, ArrowRight, Camera } from 'lucide-react';
import Image from 'next/image';

export const GallerySection = () => {
  const images = [
      'https://picsum.photos/seed/work1/600/600',
      'https://picsum.photos/seed/work2/600/600',
      'https://picsum.photos/seed/work3/600/600',
      'https://picsum.photos/seed/work4/600/600',
      'https://picsum.photos/seed/work5/600/600',
      'https://picsum.photos/seed/work6/600/600',
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Our Recent <span className="text-accent underline decoration-accent/30">Work Gallery</span></h2>
                <p className="text-slate-500 max-w-xl">Take a look at our professional AC installations, repairs, and electrical maintenance projects across Delhi.</p>
            </div>
            <div className="flex items-center gap-2 text-primary font-bold">
                <Camera className="text-accent" /> 1,500+ Projects Completed
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {images.map((src, i) => (
                <motion.div
                    key={i}
                    whileHover={{ scale: 0.98 }}
                    className={`relative rounded-3xl overflow-hidden shadow-lg group ${i === 0 ? 'md:row-span-2 md:col-span-1' : ''} ${i === 4 ? 'md:col-span-2' : ''}`}
                >
                    <Image 
                        src={src} 
                        alt="Work Gallery" 
                        width={800} 
                        height={i === 0 ? 1200 : 800} 
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export const EmergencyBanner = () => {
    return (
        <section className="py-12 bg-white px-4">
            <div className="container mx-auto">
                <div className="bg-primary rounded-[3rem] p-10 md:p-20 relative overflow-hidden text-white">
                    <div className="absolute inset-0 z-0">
                        <Image 
                            src="https://picsum.photos/seed/emergency/1200/600" 
                            alt="Emergency HVAC" 
                            fill 
                            className="object-cover opacity-20"
                            referrerPolicy="no-referrer"
                        />
                         <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
                    </div>
                    
                    <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="bg-accent text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-block">Flash Response</div>
                            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight">Emergency Repair?<br/><span className="text-accent">Available 24/7</span></h2>
                            <p className="text-white/70 text-lg md:text-xl max-w-md">Our specialized quick-response team is ready to fix your cooling problems even at midnight.</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-6 lg:justify-end">
                            <a href="tel:9599493986" className="bg-accent hover:bg-orange-600 text-white px-10 py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-4 transition-all transform hover:scale-105 shadow-2xl shadow-accent/30">
                                <Phone size={32} /> Call Now: 9599493986
                            </a>
                            <a href="https://wa.me/919773631799" className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-4 transition-all">
                                Chat Now <ArrowRight />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
