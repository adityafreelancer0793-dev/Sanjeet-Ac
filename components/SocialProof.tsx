'use client';

import { motion } from 'motion/react';
import { Star, MapPin, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  { name: 'Arjun Mehra', area: 'Narela', text: 'Highly recommend Sanjeet for AC repair. He fixed my split AC which was not cooling at all. Very reasonable price.', rating: 5 },
  { name: 'Priya Sharma', area: 'Rohini', text: 'Professional service. They reached my home within 45 minutes for gas filling. AC is working like new now.', rating: 5 },
  { name: 'Vikram Singh', area: 'Delhi', text: 'Best technician for window AC servicing. Very clean work and polite behavior.', rating: 5 },
  { name: 'Sanjay Gupta', area: 'Bawana', text: 'Excellent AMC service for my shop. They are very reliable and fast.', rating: 5 },
];

const brands = [
  'Daikin', 'LG', 'Samsung', 'Voltas', 'Blue Star', 'Hitachi', 
  'Panasonic', 'Carrier', 'Whirlpool', 'Lloyd', 'IFB', 'Mitsubishi'
];

const faqs = [
  { q: 'What are the AC repair charges in Delhi?', a: 'Our basic AC repair visit starts at ₹300. Complete repair costs depend on the issue, but standard repair is around ₹3000.' },
  { q: 'Do you provide same-day AC service?', a: 'Yes! We guarantee same-day service if you book before 4 PM. We usually reach within 60-90 minutes.' },
  { q: 'Is there any warranty on repairs?', a: 'We provide a 90-day warranty on our workmanship and any genuine spare parts we replace.' },
  { q: 'Which brands of AC do you repair?', a: 'We service all major brands including LG, Samsung, Daikin, Voltas, Blue Star, Lloyd, Whirlpool, and more.' },
  { q: 'Do you offer commercial AC maintenance?', a: 'Yes, we provide specialized AMC and repair services for offices, shops, and industries in Delhi.' }
];

const areas = ['Delhi', 'Narela', 'Bawana', 'Industrial Area', 'Rohini'];

export const SocialProof = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Brands Slider */}
      <section className="py-12 bg-white border-b border-slate-50 overflow-hidden">
        <div className="container mx-auto px-4">
            <p className="text-center text-slate-400 font-bold uppercase tracking-widest text-xs mb-8">Trusted by Customers with these Brands</p>
            <div className="flex gap-12 items-center flex-wrap justify-center opacity-40 hover:opacity-100 transition-opacity">
                {brands.map(brand => (
                    <span key={brand} className="text-2xl font-display font-black text-slate-400 grayscale hover:grayscale-0 transition-all cursor-default">{brand}</span>
                ))}
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16">
                <div className="max-w-2xl space-y-4">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">What Our <span className="text-accent underline decoration-accent/30">Customers Say</span></h2>
                    <p className="text-slate-500">Real feedback from homeowners and business owners across Delhi who trust us for their comfort.</p>
                </div>
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
                    <div className="bg-orange-500 text-white w-12 h-12 flex items-center justify-center rounded-xl">
                        <Star fill="currentColor" size={24} />
                    </div>
                    <div>
                        <p className="font-bold text-primary">4.9/5 Rating</p>
                        <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Google Verified Reviews</p>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {testimonials.map((t, i) => (
                    <motion.div 
                        key={t.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col"
                    >
                        <div className="flex items-center gap-1 text-orange-400 mb-6">
                            {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                        </div>
                        <p className="text-slate-600 mb-8 italic flex-grow">&quot;{t.text}&quot;</p>
                        <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                            <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary font-bold text-xl uppercase italic">
                                {t.name[0]}
                            </div>
                            <div>
                                <p className="font-bold text-primary">{t.name}</p>
                                <p className="text-xs text-slate-400 font-medium">{t.area}, Delhi</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* FAQ & Areas */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-20">
                {/* FAQs */}
                <div>
                    <h2 className="text-3xl font-display font-bold text-primary mb-10">Frequently Asked <span className="text-accent underline decoration-accent/30 underline-offset-4">Questions</span></h2>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                                <button 
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full text-left p-6 flex justify-between items-center group bg-white hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-bold text-primary pr-8">{faq.q}</span>
                                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                                        {openFaq === i ? <Minus size={18} /> : <Plus size={18} />}
                                    </div>
                                </button>
                                {openFaq === i && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        className="p-6 pt-0 text-slate-500 bg-white"
                                    >
                                        <p>{faq.a}</p>
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Service Areas */}
                <div id="areas" className="bg-primary rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 blur-[120px] -mr-48 -mt-48 rounded-full"></div>
                    
                    <div className="relative z-10 space-y-8">
                        <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/20 text-accent px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest">
                            <MapPin size={14} /> Service Area
                        </div>
                        <h2 className="text-4xl font-display font-bold leading-tight">Fast Service in <span className="text-accent">North & West Delhi</span></h2>
                        <p className="text-white/60">Our technicians are strategically located across these areas to ensure a 60-minute reach time for emergencies.</p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {areas.map(area => (
                                <div key={area} className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-colors group">
                                    <div className="w-2 h-2 bg-accent rounded-full group-hover:scale-150 transition-transform flex-shrink-0"></div>
                                    <span className="font-bold text-sm tracking-wide truncate">{area}</span>
                                </div>
                            ))}
                        </div>

                        <div className="pt-6">
                            <a href="tel:9599493986" className="w-full bg-accent hover:bg-orange-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-accent/20 transition-all">
                                < Star fill="white" size={20} /> Request Local Tech
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </>
  );
};
