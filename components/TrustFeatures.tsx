'use client';

import { motion } from 'motion/react';
import { 
  Users, CheckCircle, Award, Clock, 
  MapPin, Verified, ShieldCheck, Heart,
  CalendarCheck, Activity, Search, Hammer, GraduationCap
} from 'lucide-react';
import Image from 'next/image';

const stats = [
  { label: 'Happy Customers', value: '5k+', icon: Users, color: 'bg-blue-500' },
  { label: 'Completed Repairs', value: '12k+', icon: CheckCircle, color: 'bg-green-500' },
  { label: 'Expert Technicians', value: '15+', icon: GraduationCap, color: 'bg-orange-500' },
  { label: 'Years Experience', value: '10+', icon: Award, color: 'bg-purple-500' },
];

const steps = [
  { 
    title: 'Book Service', 
    description: 'Schedule your visit via call, WhatsApp, or our online form.',
    icon: CalendarCheck
  },
  { 
    title: 'Expert Visit', 
    description: 'Our senior technician reaches your location within 60 minutes.',
    icon: MapPin 
  },
  { 
    title: 'Diagnosis & Quote', 
    description: 'Complete inspection and a transparent upfront price quote.',
    icon: Search
  },
  { 
    title: 'Quality Repair', 
    description: 'Quick repair using genuine spare parts and latest tools.',
    icon: Hammer
  },
  { 
    title: 'Satisfaction', 
    description: 'Testing and cleanup followed by a 90-day service warranty.',
    icon: Heart
  }
];

const whyChoose = [
  { title: 'Same Day Service', desc: 'Fast emergency repair across Delhi within 2 hours.', icon: Clock },
  { title: 'Verified Pros', desc: 'Background checked and certified HVAC experts.', icon: Verified },
  { title: 'Affordable Rates', desc: 'Transparent pricing with no hidden charges.', icon: Activity },
  { title: 'Genuine Parts', desc: 'We only use original high-quality spare parts.', icon: ShieldCheck },
];

export const TrustFeatures = () => {
    return (
        <>
            {/* Stats Bar */}
            <section className="py-16 bg-primary overflow-hidden relative">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, i) => (
                            <motion.div 
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center space-y-2"
                            >
                                <div className={`w-16 h-16 ${stat.color} mx-auto rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-black/20`}>
                                    <stat.icon size={32} />
                                </div>
                                <h3 className="text-4xl font-display font-bold text-white">{stat.value}</h3>
                                <p className="text-white/60 font-medium uppercase tracking-widest text-xs">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Work Process */}
            <section id="process" className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">How We <span className="text-accent underline decoration-accent/30">Work</span></h2>
                        <p className="text-slate-500">Our streamlined 5-step process ensures a hassle-free and professional repair experience for every customer.</p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 hidden lg:block"></div>
                        
                        <div className="grid lg:grid-cols-5 gap-12 relative z-10">
                            {steps.map((step, i) => (
                                <motion.div 
                                    key={step.title}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="text-center group"
                                >
                                    <div className="w-20 h-20 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl group-hover:border-accent transition-all relative">
                                        <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                                            {i + 1}
                                        </div>
                                        <step.icon size={32} className="text-primary group-hover:text-accent transition-colors" />
                                    </div>
                                    <h4 className="text-xl font-bold text-primary mb-3">{step.title}</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-slate-900 border-t border-white/5">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                             <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8 border-l-8 border-accent pl-8">Why Thousands <span className="text-accent">Trust Us</span> Every Month</h2>
                             <div className="grid sm:grid-cols-2 gap-6">
                                {whyChoose.map((item) => (
                                    <motion.div 
                                        key={item.title}
                                        whileHover={{ x: 10 }}
                                        className="bg-white/5 p-6 rounded-3xl border border-white/10"
                                    >
                                        <div className="w-12 h-12 bg-accent/20 text-accent rounded-2xl flex items-center justify-center mb-4">
                                            <item.icon size={24} />
                                        </div>
                                        <h5 className="text-white font-bold mb-2">{item.title}</h5>
                                        <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                                    </motion.div>
                                ))}
                             </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/10 relative">
                                <Image src="https://picsum.photos/seed/hvac-why/800/800" alt="Why Trust Us" fill className="object-cover" referrerPolicy="no-referrer" />
                            </div>
                            {/* Floating Review */}
                            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl max-w-xs border border-slate-100 hidden sm:block">
                                <div className="flex items-center gap-1 text-accent mb-3">
                                    {[1, 2, 3, 4, 5].map(j => <Activity key={j} size={14} fill="currentColor" /> )}
                                </div>
                                <p className="text-slate-700 font-bold italic mb-2">&quot;Best AC service in Rohini. Sanjeet is punctual and very honest with pricing.&quot;</p>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">— Amit Kumar, Rohini Sector 11</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
