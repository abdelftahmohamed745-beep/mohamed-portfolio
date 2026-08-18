'use client';

import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'الرئيسية', href: '#home' },
    { label: 'عني', href: '#about' },
    { label: 'المشاريع', href: '#projects' },
    { label: 'طريقة العمل', href: '#approach' },
    { label: 'تواصل', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-300 bg-neutral-50/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-english text-lg font-bold text-neutral-900">
              MOHAMED
            </span>
            <span className="text-xs font-medium text-neutral-500">/</span>
            <span className="text-xs font-medium text-neutral-600">DEV</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 sm:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Status Badge */}
          <div className="hidden items-center gap-2 sm:flex">
            <div className="h-2 w-2 rounded-full bg-green-600" />
            <span className="text-xs font-medium text-neutral-600">متاح للعمل</span>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <div
              className={`h-0.5 w-5 bg-neutral-900 transition-all ${
                isMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <div
              className={`h-0.5 w-5 bg-neutral-900 transition-all ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <div
              className={`h-0.5 w-5 bg-neutral-900 transition-all ${
                isMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-neutral-300 py-4 sm:hidden">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block py-3 text-sm font-medium text-neutral-600 hover:text-neutral-900"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="border-t border-neutral-300 mt-4 pt-4 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-600" />
              <span className="text-xs font-medium text-neutral-600">متاح للعمل</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;