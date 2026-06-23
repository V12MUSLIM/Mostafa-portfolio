'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full border-b-4 border-black bg-white sticky top-0 z-50">
      
      {/* Top bar */}
      <div className="px-6 py-5 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter uppercase text-black">
          <Link href="/" aria-label="Home">
            Mostafa Mohamed
          </Link>
        </div>

        {/* Desktop nav */}
        <ul className="hidden md:flex space-x-8 font-bold text-black uppercase tracking-wide">
          <li>
            <Link href="#about" className="hover:bg-yellow-300 px-2 py-1 transition-colors border-2 border-transparent hover:border-black">
              About
            </Link>
          </li>
          <li>
            <Link href="#projects" className="hover:bg-pink-300 px-2 py-1 transition-colors border-2 border-transparent hover:border-black">
              Projects
            </Link>
          </li>
          <li>
            <Link href="#contact" className="hover:bg-blue-300 px-2 py-1 transition-colors border-2 border-transparent hover:border-black">
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden border-2 border-black bg-yellow-300 px-4 py-2 font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col border-t-2 border-black font-bold text-black uppercase tracking-wide">
          <li>
            <Link
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 border-b-2 border-black hover:bg-yellow-300 transition-colors"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 border-b-2 border-black hover:bg-pink-300 transition-colors"
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 hover:bg-blue-300 transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}