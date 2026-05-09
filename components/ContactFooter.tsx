'use client';

import { motion } from 'motion/react';
import { 
  Phone, Mail, Instagram, Facebook, 
  Linkedin, MessageCircle, ArrowUp, CheckCircle
} from 'lucide-react';
import { useState, useEffect } from 'react';

export const ContactFooter = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

    useEffect(() => {
        const toggleVisibility = () => setIsVisible(window.scrollY > 500);
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const service = formData.get('service');
        const message = formData.get('message');

        const whatsappMessage = `Hey, I want to book a service.

Full Name: ${name}
Phone Number: ${phone}
Service Type: ${service}
Your Message: ${message}

Please contact me regarding AC service.`;

        const encodedMessage = encodeURIComponent(whatsappMessage);
        window.open(`https://wa.me/919773631799?text=${encodedMessage}`, '_blank');
        setFormStatus('success');
    };

    return (
        <>
            {/* Contact Section */}
            <section id="contact" className="py-24 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
                        <div className="grid lg:grid-cols-2">
                            <div className="p-8 md:p-20 bg-primary text-white space-y-10 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[80px] -mr-32 -mt-32 rounded-full"></div>
                                
                                <div className="relative z-10 space-y-4">
                                    <h2 className="text-3xl md:text-4xl font-display font-bold">Have an Emergency? <br/><span className="text-accent underline decoration-accent/30">Call Us Now</span></h2>
                                    <p className="text-white/60 text-base md:text-lg">We are available 24/7 for urgent repairs. Our typical response time is less than 60 minutes.</p>
                                </div>

                                <div className="space-y-6 md:space-y-8 relative z-10">
                                    <div className="flex items-center gap-4 md:gap-6 group">
                                        <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all transform group-hover:scale-110">
                                            <Phone size={24} className="md:w-7 md:h-7" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-white/50 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Customer Support</p>
                                            <a href="tel:9599493986" className="text-xl md:text-2xl font-bold hover:text-accent transition-colors block truncate">+91 9599493986</a>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 md:gap-6 group">
                                        <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all transform group-hover:scale-110">
                                            <MessageCircle size={24} className="md:w-7 md:h-7" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-white/50 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">WhatsApp Chat</p>
                                            <a href="https://wa.me/919773631799" className="text-xl md:text-2xl font-bold hover:text-accent transition-colors block truncate">+91 9773631799</a>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 md:gap-6 group">
                                        <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-white/5 border border-white/10 rounded-xl md:rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all transform group-hover:scale-110">
                                            <Mail size={24} className="md:w-7 md:h-7" />
                                        </div>
                                        <div className="min-w-0 flex-grow">
                                            <p className="text-white/50 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Write to Us</p>
                                            <a href="mailto:sanjeetkumar59665@gmail.com" className="text-xs sm:text-base md:text-lg font-bold hover:text-accent transition-colors block break-all">sanjeetkumar59665@gmail.com</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 md:pt-10 relative z-10 border-t border-white/10">
                                    <p className="text-white/50 font-medium mb-4 md:mb-6 text-sm">Service Area Excellence</p>
                                    <div className="flex flex-wrap gap-2 md:gap-3">
                                        {['Delhi', 'Narela', 'Industrial Area', 'Bawana', 'Rohini'].map(tag => (
                                            <span key={tag} className="px-3 py-1.5 md:px-4 md:py-2 bg-white/5 rounded-full text-[10px] md:text-xs font-bold border border-white/10">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 md:p-20">
                                <h3 className="text-3xl font-display font-bold text-primary mb-8">Send an Inquiry</h3>
                                {formStatus === 'success' ? (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-green-50 border border-green-100 p-8 rounded-3xl text-center space-y-4"
                                    >
                                        <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                                            <CheckCircle size={32} />
                                        </div>
                                        <h4 className="text-xl font-bold text-green-800">WhatsApp Application Opened!</h4>
                                        <p className="text-green-600">Please send the pre-filled message on WhatsApp to complete your booking.</p>
                                        <button 
                                            onClick={() => setFormStatus('idle')}
                                            className="text-green-800 font-bold underline"
                                        >
                                            Send another inquiry
                                        </button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid md:grid-cols-2 gap-5">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
                                                <input required name="name" type="text" placeholder="Your Full Name" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl focus:ring-2 focus:ring-accent outline-none" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Phone Number</label>
                                                <input required name="phone" type="tel" placeholder="Your Phone Number" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl focus:ring-2 focus:ring-accent outline-none" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Service Type</label>
                                            <select name="service" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl focus:ring-2 focus:ring-accent outline-none appearance-none">
                                                <option>AC Repair & Maintenance</option>
                                                <option>AC Installation & Uninstallation</option>
                                                <option>Gas Charging (AC/Fridge)</option>
                                                <option>Additional Electrical Work</option>
                                                <option>Commercial HVAC Services</option>
                                                <option>Fridge Repair</option>
                                                <option>House Wiring</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Your Message</label>
                                            <textarea required name="message" rows={4} placeholder="Tell us more about the issue..." className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl focus:ring-2 focus:ring-accent outline-none"></textarea>
                                        </div>
                                        <button 
                                            disabled={formStatus === 'sending'}
                                            className="w-full bg-accent hover:bg-orange-600 disabled:bg-slate-300 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl transition-all"
                                        >
                                            {formStatus === 'sending' ? 'Sending...' : <>Send Inquiry on WhatsApp <MessageCircle size={20} /></>}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12 mb-16">
                        <div className="space-y-6">
                            <div className="flex items-center gap-2">
                                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-white font-bold text-2xl">S</div>
                                <h4 className="text-2xl font-display font-bold text-primary">Sanjeet AC<br/><span className="text-accent text-sm leading-none">Technician</span></h4>
                            </div>
                            <p className="text-slate-500 leading-relaxed max-w-md">Delhi&apos;s premier HVAC service provider. Quality repair, maintenance, and installation with a focus on customer satisfaction.</p>
                            <div className="flex items-center gap-4">
                                {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                                    <a key={i} href="#" className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-accent hover:text-white transition-all"><Icon size={18} /></a>
                                ))}
                            </div>
                        </div>

                        <div className="lg:justify-self-end">
                            <h5 className="text-primary font-bold mb-8 text-lg underline decoration-accent decoration-2 underline-offset-8">Quick Links</h5>
                            <ul className="space-y-4 text-slate-500 font-medium grid grid-cols-2 gap-x-12">
                                {['Home', 'About Us', 'Services', 'Our Process', 'Contact'].map(link => (
                                    <li key={link}><a href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-accent transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-accent rounded-full"></div> {link}</a></li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-slate-400 text-sm">© 2024 Sanjeet AC Technician. All rights reserved.</p>
                        <p className="text-slate-400 text-sm flex gap-6">
                            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                        </p>
                    </div>
                </div>
            </footer>

            {/* Floating Actions */}
            <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
                {isVisible && (
                    <button 
                        onClick={scrollToTop}
                        className="bg-white text-primary w-14 h-14 rounded-full flex items-center justify-center shadow-2xl border border-slate-100 hover:bg-slate-50 transition-all transform active:scale-90"
                    >
                        <ArrowUp size={24} />
                    </button>
                )}
                <a 
                    href="https://wa.me/919773631799" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce"
                >
                    <MessageCircle size={28} fill="currentColor" />
                </a>
            </div>

            {/* Mobile Sticky CTA */}
            <div className="fixed bottom-0 left-0 w-full z-[90] grid grid-cols-2 md:hidden">
                <a href="tel:9599493986" className="bg-primary text-white py-4 font-bold flex items-center justify-center gap-2 border-r border-white/10 uppercase tracking-widest text-xs">
                    <Phone size={18} /> Call Specialist
                </a>
                <a href="https://wa.me/919773631799" className="bg-accent text-white py-4 font-bold flex items-center justify-center gap-2 uppercase tracking-widest text-xs">
                    <MessageCircle size={18} /> WhatsApp Now
                </a>
            </div>
        </>
    );
};
