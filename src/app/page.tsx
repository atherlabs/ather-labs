'use client';

import Navbar from '@/components/ui/Navbar';
import Hero from '@/components/sections/Hero';
import GifStrip from '@/components/ui/GifStrip';
import Services from '@/components/sections/Services';
import Process from '@/src/components/sections/Process';
import PricingPreview from '@/components/sections/PricingPreview';
import WebsiteDev from '@/components/sections/WebsiteDev';
import AppDev from '@/components/sections/AppDev';
import Work from '@/components/sections/Work';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import MagnificationDock from '@/src/components/ui/MagnificationDock';

const FILM_GRAIN_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

export default function Home() {
  return (
    <main className="relative bg-[#060608] text-[#F5F5F7] overflow-x-clip">
      {/* Layered Ambient Lighting System (z-0, pure CSS, zero horizontal overflow) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      >
        {/* Top-right electric cobalt ambient bloom */}
        <div
          className="absolute -top-40 right-[-10%] w-[680px] h-[540px] rounded-full blur-[130px] opacity-[0.12]"
          style={{
            background:
              'radial-gradient(circle, #4F7DF3 0%, rgba(79, 125, 243, 0.2) 50%, transparent 75%)',
          }}
        />

        {/* Mid-left deep violet ambient wash */}
        <div
          className="absolute top-[36%] -left-48 w-[600px] h-[600px] rounded-full blur-[140px] opacity-[0.09]"
          style={{
            background:
              'radial-gradient(circle, #7C3AED 0%, rgba(124, 58, 237, 0.15) 50%, transparent 75%)',
          }}
        />

        {/* Lower-right subtle ice-blue & cobalt ambient lift */}
        <div
          className="absolute bottom-[8%] -right-40 w-[560px] h-[520px] rounded-full blur-[140px] opacity-[0.09]"
          style={{
            background:
              'radial-gradient(circle, #38BDF8 0%, rgba(79, 125, 243, 0.25) 45%, transparent 75%)',
          }}
        />

        {/* Ultra-subtle fine film-grain noise texture */}
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{ backgroundImage: FILM_GRAIN_DATA_URI }}
        />
      </div>

      <Navbar />
      <Hero />
      <GifStrip />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <Services />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <Process />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <PricingPreview />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <WebsiteDev />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <AppDev />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <Work />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <About />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <Contact />
      <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
      <Footer />
      <MagnificationDock />
    </main>
  );
}
