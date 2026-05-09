'use client';

import { motion } from 'motion/react';
import { 
  Wrench, Settings, Droplets, Wind, Zap, Sparkles, 
  Thermometer, Monitor, Fan, Hammer 
} from 'lucide-react';
import Image from 'next/image';

const mainServices = [
  {
    title: 'AC Repair',
    price: '₹3000',
    description: 'Expert diagnostics and high-quality repairs for all AC brands and models.',
    icon: Wrench,
    image: 'https://picsum.photos/seed/repair/600/400'
  },
  {
    title: 'AC Installation',
    price: '₹1700',
    description: 'Professional precision installation for split and window AC units.',
    icon: Settings,
    image: 'https://picsum.photos/seed/install/600/400'
  },
  {
    title: 'AC Gas Refill',
    price: '₹3000',
    description: 'Premium quality refrigerant charging for optimal cooling performance.',
    icon: Droplets,
    image: 'https://picsum.photos/seed/gas/600/400'
  },
  {
    title: 'Fridge Gas Filling',
    price: '₹1700 - ₹3000',
    description: 'Reliable refrigerator gas charging to restore freezing power.',
    icon: Thermometer,
    image: 'https://picsum.photos/seed/fridge/600/400'
  }
];

const additionalServices = [
  { title: 'Fridge Repair', price: 'Expert Service', icon: Settings },
  { title: 'Noise Reduction Repair', price: 'Solution', icon: Wind },
  { title: 'Water Leakage Repair', price: '₹500', icon: Droplets },
  { title: 'AC Uninstallation', price: 'Standard Rate', icon: Hammer },
  { title: 'Premium AC Service', price: 'Top Quality', icon: Sparkles },
  { title: 'HVAC Work Available', price: 'Consultation', icon: Monitor },
];

const electricalServices = [
  { name: 'House Wiring', icon: Zap },
  { name: 'Washing Machine Repair', icon: Settings },
  { name: 'Fan Repair', icon: Fan },
  { name: 'Cooler Repair', icon: Wind },
  { name: 'Mixer Repair', icon: Sparkles },
  { name: 'Iron Press Repair', icon: Hammer },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-widest text-sm"
          >
            Our Expertise
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-primary"
          >
            Professional Cooling & <span className="text-slate-400">Repair Solutions</span>
          </motion.h2>
          <p className="text-slate-600">We offer specialized AC and electrical services with transparent pricing and guaranteed satisfaction.</p>
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {mainServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full"
            >
              <div className="relative h-48 overflow-hidden">
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-accent font-bold text-sm shadow-lg whitespace-nowrap">
                   {service.price}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-slate-500 mb-6 flex-grow">{service.description}</p>
                <a 
                  href={`https://wa.me/919773631799?text=Hey, I want to book ${service.title} service. Please contact me.`}
                  className="w-full bg-slate-50 group-hover:bg-accent text-primary group-hover:text-white font-bold py-3 rounded-xl text-center border border-slate-100 transition-all"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Services Grid */}
        <div className="bg-primary rounded-[3rem] p-8 md:p-16 mb-24 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-display font-bold text-white mb-12 text-center">Other Expert <span className="text-accent underline decoration-accent/30 underline-offset-4">AC Services</span></h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {additionalServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4 bg-white/10 hover:bg-white/15 border border-white/10 p-4 rounded-2xl transition-all"
                >
                   <div className="w-10 h-10 bg-accent text-white rounded-xl flex items-center justify-center">
                      <service.icon size={20} />
                   </div>
                   <div className="flex-grow">
                      <p className="text-white font-bold">{service.title}</p>
                      <p className="text-accent text-sm font-medium">{service.price}</p>
                   </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Work Section */}
        <div className="space-y-12">
          <div className="text-center">
             <h3 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Additional Electrical & Appliance Services</h3>
             <p className="text-slate-500 max-w-2xl mx-auto">Providing complete home solutions beyond cooling. Safe, fast, and professional wiring and repair work for all appliances.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {electricalServices.map((item) => (
              <motion.div
                key={item.name}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-3xl text-center shadow-sm hover:shadow-xl border border-slate-100 transition-all"
              >
                <div className="w-14 h-14 bg-accent/10 text-accent mx-auto mb-4 rounded-2xl flex items-center justify-center">
                  <item.icon size={28} />
                </div>
                <p className="font-bold text-primary text-sm whitespace-nowrap">{item.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
