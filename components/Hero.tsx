'use client';

import { motion } from 'motion/react';
import { Phone, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 md:py-0 overflow-hidden">
      {/* Background Layer with Advanced Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/hvac-hero-elite/1920/1080"
          alt="Premium HVAC System"
          fill
          priority
          className="object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Multi-layered Gradients for Cinematic Contrast */}
        <div className="absolute inset-0 bg-primary/80 md:bg-transparent md:bg-gradient-to-r md:from-primary via-primary/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40 opacity-60"></div>
        {/* Subtle Cyan Hub Glow */}
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-cyan-glow/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white space-y-8"
          >
            {/* Elite Badge */}
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-5 py-2.5 rounded-full font-bold text-sm tracking-wide shadow-xl">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              24/7 EMERGENCY AC SUPPORT IN DELHI
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[0.95] tracking-tight">
              Premium <span className="text-accent underline decoration-accent/20 underline-offset-8">Cooling</span><br />
              <span className="text-white/90">Solutions.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-200 font-medium max-w-xl leading-relaxed">
              Sanjeet AC Technician provides elite-grade HVAC repairs and luxury-standard maintenance for discerning homeowners.
            </p>

            {/* Elite CTA Group */}
            <div className="flex flex-col sm:flex-row gap-5 pt-6">
              <a 
                href="#contact" 
                className="bg-accent hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-accent/40 transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">Book Specialist <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" /></span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </a>
              <a 
                href="tel:9599493986" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-xl transition-all flex items-center justify-center gap-3 hover:border-white/40"
              >
                <Phone size={24} className="text-accent" /> Call Now
              </a>
            </div>

            {/* Social Proof Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 pt-10 border-t border-white/10">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-primary overflow-hidden shadow-xl ring-2 ring-white/10">
                    <Image src={`https://picsum.photos/seed/elite-user${i}/100/100`} width={48} height={48} alt="Happy Customer" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-primary bg-accent flex items-center justify-center text-white text-xs font-black shadow-xl ring-2 ring-white/10">
                  +1.2k
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-accent">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={20} fill="currentColor" /> )}
                  <span className="text-white font-bold ml-2">4.9/5</span>
                </div>
                <p className="text-sm font-bold text-white/60 tracking-wider uppercase">Voted #1 AC Service in Delhi NCR</p>
              </div>
            </div>
          </motion.div>

          {/* Elite Desktop Visuals / Form */}
          <div className="hidden lg:block relative group">
             <motion.div
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1, delay: 0.3 }}
               className="relative z-10"
             >
                {/* Main Visual */}
                <div className="relative rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border-[12px] border-white/5 group-hover:border-white/10 transition-colors duration-500">
                   <Image
                      src="https://picsum.photos/seed/hvac-pro-elite/1000/1200"
                      alt="Elite Technician at Work"
                      width={1000}
                      height={1200}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
                </div>

                {/* Modern Floating Badges */}
                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-10 -right-10 z-20 bg-white/95 backdrop-blur-2xl p-6 rounded-[2.5rem] shadow-2xl border border-white/20 flex flex-col items-center gap-3 max-w-[180px] text-center"
                >
                  <div className="w-16 h-16 bg-accent rounded-[1.5rem] flex items-center justify-center text-white shadow-lg shadow-accent/20">
                    <ShieldCheck size={36} />
                  </div>
                  <div>
                    <p className="text-primary font-black text-xl leading-tight">PREMIUM WARRANTY</p>
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-1">90 Days Coverage</p>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-10 -left-10 z-20 bg-primary/90 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-2xl border border-white/10 flex items-center gap-6"
                >
                   <div className="flex flex-col items-center">
                      <p className="text-accent text-5xl font-black leading-none">10<span className="text-2xl">+</span></p>
                      <p className="text-[10px] font-black uppercase text-white/40 tracking-[0.2em] mt-2">Years</p>
                   </div>
                   <div className="h-16 w-[1px] bg-white/20"></div>
                   <div>
                      <p className="text-white font-black text-xl leading-snug uppercase tracking-tight">Elite Master<br/>Technicians</p>
                   </div>
                </motion.div>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
