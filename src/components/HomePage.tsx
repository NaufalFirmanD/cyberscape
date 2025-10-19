'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scrollbar from 'smooth-scrollbar';
import LiquidChrome from '@/components/LiquidChrome';
import CollectionsGrid from '@/components/CollectionsGrid';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollbarRef = useRef<Scrollbar | null>(null);
  const blackSectionRef = useRef<HTMLDivElement>(null);

  // --- INISIALISASI SMOOTH SCROLLBAR ---
  useEffect(() => {
    if (!scrollerRef.current) return;

    scrollbarRef.current = Scrollbar.init(scrollerRef.current, {
      damping: 0.1,
      delegateTo: document,
    });

    ScrollTrigger.scrollerProxy(scrollerRef.current, {
      scrollTop(value) {
        if (arguments.length) {
          scrollbarRef.current!.scrollTop = value;
        }
        return scrollbarRef.current!.scrollTop;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    scrollbarRef.current.addListener(ScrollTrigger.update);

    return () => {
      if (scrollbarRef.current) {
        scrollbarRef.current.destroy();
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // --- ANIMASI PANEL DAN TEKS ---
  useEffect(() => {
    // Gunakan setTimeout agar eksekusi setelah DOM benar-benar selesai
    const timer = setTimeout(() => {
      if (!blackSectionRef.current || !panelRefs.current.length || !textRefs.current.length) return;

      const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];
      const texts = textRefs.current.filter(Boolean) as HTMLDivElement[];

      // Set z-index
      gsap.set(panels, { zIndex: (i, target, targets) => targets.length - i });
      gsap.set(texts, { zIndex: (i, target, targets) => targets.length - i });

      // Animasi Panel: lebar menyusut ke 0 saat scroll
      panels.forEach((panel, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: blackSectionRef.current!,
            scroller: scrollerRef.current!,
            start: () => `top -${window.innerHeight * (i + 0.5)}`,
            end: () => `+=${window.innerHeight}`,
            scrub: true,
            toggleActions: 'play none reverse none',
            invalidateOnRefresh: true,
          },
        });

        tl.to(panel, { width: '0%', duration: 1, ease: 'none' });
      });

      // Animasi Teks: slide dari kiri
      texts.forEach((text, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: blackSectionRef.current!,
            scroller: scrollerRef.current!,
            start: () => `top -${window.innerHeight * i}`,
            end: () => `+=${window.innerHeight}`,
            scrub: true,
            toggleActions: 'play none reverse none',
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          text,
          { opacity: 0, x: '-100%' },
          { opacity: 1, x: '0%', duration: 0.6, ease: 'power2.out' }
        );
      });

      // Pin section
      ScrollTrigger.create({
        trigger: blackSectionRef.current!,
        scroller: scrollerRef.current!,
        scrub: true,
        pin: true,
        start: 'top top',
        end: () => `+=${(panels.length + 1) * window.innerHeight}`,
        invalidateOnRefresh: true,
      });
    }, 100); // Delay kecil untuk memastikan DOM selesai

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="h-screen overflow-hidden">
      {/* SEMUA KONTEN HARUS ADA DI DALAM scrollerRef */}
      <div ref={scrollerRef} className="h-full">
        <div className="relative">
          {/* Hero Section dengan LiquidChrome */}
          <section className="relative h-screen bg-black">
            <LiquidChrome
              baseColor={[0.0, 0.0, 0.20]}
              speed={0.8}
              amplitude={0.7}
              interactive={true}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-white text-center z-10">
              <h1 className="text-6xl md:text-9xl font-bold drop-shadow-2xl mb-4">CYBERSCAPE</h1>
              <p className="text-xl md:text-2xl text-gray-300 drop-shadow-lg mb-2">
                Where Digital Art Meets Craftsmanship
              </p>
              <p className="mt-8 text-lg drop-shadow-md animate-pulse">
                Scroll Down to Explore ↓
              </p>
            </div>
          </section>

          {/* Black Section (Pinned) - Product Showcase */}
          <section
            ref={blackSectionRef}
            className="black-section relative h-screen flex items-center justify-center bg-black"
          >
            {/* Left Column: Text */}
            <div className="w-1/2 px-8 text-left space-y-4">
              {[
                { text: 'Rings', color: 'text-blue-500' },
                { text: 'Bracelets', color: 'text-red-500' },
                { text: 'Necklaces', color: 'text-orange-500' },
                { text: 'Key Chain', color: 'text-purple-600' },
              ].map((item, index) => (
                <div
                  key={index}
                  ref={(el) => { textRefs.current[index] = el; }}
                  className={`text-5xl md:text-7xl font-black uppercase transition-opacity duration-300 ${item.color}`}
                >
                  {item.text}
                </div>
              ))}
            </div>

            {/* Right Column: Panels */}
            <div className="w-1/2 relative h-full overflow-hidden">
              {[
                { image: '/images/cincin-eyes.jpg' },
                { image: '/images/gelang-butterfly.jpg' },
                { image: '/images/kalung-sun.jpg' },
                { image: '/images/keychain-1.jpg' },
              ].map((item, index) => (
                <div
                  key={index}
                  ref={(el) => { panelRefs.current[index] = el; }}
                  className="absolute inset-0 bg-cover bg-center transition-width duration-1000"
                  style={{
                    zIndex: 4 - index,
                    height: '100%',
                    width: '100%',
                    backgroundImage: item.image ? `url(${item.image})` : 'none',
                  }}
                />
              ))}
            </div>
          </section>

          {/* Collections Grid Section */}
          <CollectionsGrid />
        </div>
      </div>
    </div>
  );
}