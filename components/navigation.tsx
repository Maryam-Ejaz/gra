"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-[#444444] transform hover:scale-110 transition-transform duration-300">
              <img src="/logo1.png" alt="Logo" className="w-20 h-20" />
            </Link>
          </div>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/#about"
              className="text-[#444444] hover:text-[#00E083] transition-all duration-300 hover:scale-110"
            >
              About
            </Link>
            <Link
              href="/gallery"
              className="text-[#444444] hover:text-[#00E083] transition-all duration-300 hover:scale-110"
            >
              Gallery
            </Link>
            <Link
              href="#contact"
              className="text-[#444444] hover:text-[#00E083] transition-all duration-300 hover:scale-110"
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#444444] hover:text-[#00E083] transition-all duration-300 hover:scale-110 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu backdrop */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-20 bottom-0 z-40 backdrop-blur-xl bg-black/30"
          onClick={() => setIsOpen(false)}
        >
          {/* Mobile menu */}
          <div
            className="fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col justify-center items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl space-y-6">
              <Link
                href="/#about"
                className="block text-[#444444] hover:text-[#00E083] transition-all duration-300 text-xl font-medium hover:scale-110"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                href="/gallery"
                className="block text-[#444444] hover:text-[#00E083] transition-all duration-300 text-xl font-medium hover:scale-110"
                onClick={() => setIsOpen(false)}
              >
                Gallery
              </Link>
              <Link
                href="#contact"
                className="block text-[#444444] hover:text-[#00E083] transition-all duration-300 text-xl font-medium hover:scale-110"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
