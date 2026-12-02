'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function FloatingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll(); // set correct state on mount / refresh mid-page
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        .slide-link {
          position: relative;
          text-decoration: none;
          padding-bottom: 2px;
          background-image: linear-gradient(currentColor, currentColor);
          background-repeat: no-repeat;
          background-size: 0% 2px;
          background-position: 100% 100%;
          transition: background-size 0.35s cubic-bezier(0.65, 0, 0.35, 1);
        }
        .slide-link:hover {
          background-size: 100% 2px;
          background-position: 0% 100%;
        }
      `}</style>

      {/* Fixed-height wrapper: its size never changes, so no layout shift */}
      <div className="sticky top-0 z-50 h-[84px] w-full px-4 pt-4 pl-0 pr-0">
        <header
          className={`relative mx-auto flex items-center justify-between border transition-all duration-300 ease-out ${
            scrolled
              ? 'max-w-5xl rounded-[40px] border-gray-200/80 bg-white/80 px-6 py-3 shadow-lg backdrop-blur-md'
              : 'max-w-7xl rounded-none border-transparent bg-white/0 px-6 py-4 shadow-none backdrop-blur-none'
          }`}
        >
          <div className="flex flex-1 items-center justify-start">
            <Link href="/" className="text-lg font-bold text-gray-900 hover:text-black">
              OVIQO
            </Link>
          </div>

          <nav className="hidden items-center space-x-8 text-sm font-medium text-gray-700 lg:flex">
            <Link href="/" className="slide-link hover:text-gray-900">Solutions</Link>
            <Link href="/plans" className="slide-link hover:text-gray-900">Plans</Link>
            <Link href="/resource" className="slide-link hover:text-gray-900">Resources</Link>
            <Link href="/about" className="slide-link hover:text-gray-900">About us</Link>
          </nav>

          <div className="flex flex-1 items-center justify-end">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="ml-4 px-4 text-black lg:hidden"
            >
              {menuOpen ? '✕' : '☰'}
            </button>

            <Link
              href="/contact"
              className="hidden rounded-full bg-[#9d96e9] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#8b84dd] lg:inline-flex"
            >
              Book a demo
            </Link>
          </div>
        </header>

        {/* Absolute so opening it doesn't change the wrapper's height */}
        {menuOpen && (
          <nav className="absolute left-4 right-4 top-[84px] flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-4 text-black shadow-lg lg:hidden">
            <Link href="/" onClick={() => setMenuOpen(false)}>Solutions</Link>
            <Link href="/plans" onClick={() => setMenuOpen(false)}>Plans</Link>
            <Link href="/resource" onClick={() => setMenuOpen(false)}>Resources</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>About us</Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 w-fit rounded-full bg-[#9d96e9] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#8b84dd]"
            >
              Book a demo
            </Link>
          </nav>
        )}
      </div>
    </>
  );
}