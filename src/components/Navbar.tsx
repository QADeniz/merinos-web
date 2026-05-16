'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';

const MARQUEE_ITEMS = [
  'Dostava na adresu — 12 KM',
  'Plaćanje pouzećem',
  'Besplatna dostava iznad 200 KM',
  '97.000+ zadovoljnih kupaca',
  'Brza dostava · Cijela BiH',
  'Tepih Centar Merinos · Sarajevo',
];

const NAV_LINKS = [
  { href: '/shop', label: 'Svi tepisi' },
  { href: '/shop?category=asude', label: 'Asude' },
  { href: '/shop?category=klasicni', label: 'Klasični' },
  { href: '/shop?category=moderni', label: 'Moderni' },
  { href: '/shop?category=stazaci', label: 'Stazači' },
  { href: '/shop?category=djeciji', label: 'Dječiji' },
];

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* ── Announcement marquee bar ── */}
      <div className="bg-[#1C1A18] text-white h-9 overflow-hidden flex items-center">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-0 whitespace-nowrap">
              <span className="text-[11px] font-medium tracking-wide px-6">{item}</span>
              <span className="text-white/20 text-[8px]">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Main nav ── */}
      <div
        className={`bg-white transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_2px_24px_rgba(0,0,0,0.09)]'
            : 'border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="h-16 flex items-center justify-between gap-4">

            {/* Logo */}
            <Link href="/" className="shrink-0 flex items-center">
              <Image
                src="/logo-merinos-lockup.png"
                alt="Merinos Tepih Centar"
                width={816}
                height={686}
                priority
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-3.5 py-2 text-[13px] font-medium text-gray-500 hover:text-gray-900 transition-colors tracking-wide group"
                >
                  {link.label}
                  <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-[#cc0000] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full" />
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-0.5">
              <a
                href="tel:+38762758310"
                className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-gray-400 hover:text-gray-700 transition-colors rounded-lg hover:bg-gray-50"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+387 62 758 310</span>
              </a>
              <a
                href="tel:+38762758310"
                className="hidden sm:flex lg:hidden p-2 text-gray-400 hover:text-gray-700 transition-colors rounded-lg hover:bg-gray-50"
                aria-label="Pozovi"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={openCart}
                className="relative p-2 text-gray-500 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-50"
                aria-label="Korpa"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#cc0000] text-white text-[10px] min-w-[16px] h-4 px-0.5 rounded-full flex items-center justify-center font-bold leading-none">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                className="md:hidden p-2 text-gray-500 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Meni"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            mobileOpen ? 'max-h-96 border-t border-gray-100' : 'max-h-0'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 py-2 pb-4 flex flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-sm font-medium text-gray-600 hover:text-gray-900 border-b border-gray-50 last:border-0 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+38762758310"
              className="pt-3 flex items-center gap-2 text-sm text-gray-400"
              onClick={() => setMobileOpen(false)}
            >
              <Phone className="w-4 h-4" />
              +387 62 758 310
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
