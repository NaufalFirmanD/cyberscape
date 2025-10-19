// src/app/layout.tsx
'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scrollbar from 'smooth-scrollbar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import "./globals.css";

gsap.registerPlugin(ScrollTrigger);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mainRef.current) return;

    const scrollbar = Scrollbar.init(document.body, { damping: 0.1 });

    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        if (arguments.length) { scrollbar.scrollTop = value as number; }
        return scrollbar.scrollTop;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });

    scrollbar.addListener(ScrollTrigger.update);
    ScrollTrigger.defaults({ scroller: document.body });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
      scrollbar.destroy();
    };
  }, []);

  return (
    <html lang="en">
      <body>
        <Navbar />
        {/* children (page.tsx) adalah konten utama, Footer di luar */}
        {children}
        <Footer />
      </body>
    </html>
  );
}