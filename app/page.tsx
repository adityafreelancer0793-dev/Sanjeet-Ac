'use client';

import { TopBar, Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { TrustFeatures } from '@/components/TrustFeatures';
import { SocialProof } from '@/components/SocialProof';
import { ContactFooter } from '@/components/ContactFooter';
import { GallerySection, EmergencyBanner } from '@/components/GalleryAndEmergency';

export default function Home() {
  return (
    <main className="relative">
      <TopBar />
      <Navbar />
      
      <Hero />
      
      <div className="relative z-10 -mt-10 md:-mt-20">
         <TrustFeatures />
      </div>

      <Services />

      <EmergencyBanner />

      <BeforeAfterSlider />

      <GallerySection />

      <SocialProof />

      <ContactFooter />
    </main>
  );
}
