'use client';

import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';

export const BeforeAfterSlider = () => {
    const [sliderPos, setSliderPos] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        setSliderPos((x / rect.width) * 100);
    };

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2 space-y-6">
                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-600 px-4 py-2 rounded-full font-bold text-sm">
                            <Sparkles size={16} /> Deep Cleaning Transformation
                        </div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-primary leading-tight">
                            Realistic <span className="text-accent underline decoration-accent/30 underline-offset-4">Deep Clean</span> Results You Can See
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            A dirty AC doesn&apos;t just cool poorly—it wastes energy and blows dust into your home. Our professional deep service restores your unit to like-new condition, improving air quality and cooling speed.
                        </p>
                        <div className="space-y-4 pt-4">
                            {[
                                'Improved Airflow & Cooling Speed',
                                '99% Bacteria & Dust Removal',
                                'Reduced Electricity Bills',
                                'Extended AC Lifespan'
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white">
                                        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>✓</motion.div>
                                    </div>
                                    <span className="font-bold text-primary">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 w-full">
                        <div 
                            ref={containerRef}
                            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl cursor-ew-resize select-none border-8 border-slate-50"
                            onMouseMove={handleMove}
                            onTouchMove={handleMove}
                        >
                            {/* Before Image */}
                            <div className="absolute inset-0">
                                <Image
                                    src="https://picsum.photos/seed/dirty-ac/800/600"
                                    alt="Before Cleaning"
                                    fill
                                    className="object-cover grayscale brightness-75"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute bottom-4 left-6 bg-black/50 backdrop-blur-md text-white px-4 py-1 rounded-full font-bold text-sm border border-white/20">BEFORE SERVICE</div>
                            </div>

                            {/* After Image (Clipped) */}
                            <div 
                                className="absolute inset-0 z-10" 
                                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                            >
                                <Image
                                    src="https://picsum.photos/seed/clean-ac/800/600"
                                    alt="After Cleaning"
                                    fill
                                    className="object-cover"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute bottom-4 right-6 bg-accent text-white px-4 py-1 rounded-full font-bold text-sm shadow-xl">AFTER SERVICE</div>
                            </div>

                            {/* Slider Line */}
                            <div 
                                className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-ew-resize"
                                style={{ left: `${sliderPos}%` }}
                            >
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center gap-1 border-4 border-slate-100">
                                    <div className="w-1 h-4 bg-slate-300 rounded-full"></div>
                                    <div className="w-1 h-6 bg-accent rounded-full"></div>
                                    <div className="w-1 h-4 bg-slate-300 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                        <p className="text-center mt-4 text-slate-400 font-medium italic text-sm">Drag the slider to compare</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
