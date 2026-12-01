'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/constants';
import { ChevronDown, Menu, X } from '@/components/Icons';

export default function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleQuickExit = () => {
    window.location.replace('https://www.google.com');
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E5E0D8] shadow-sm" ref={headerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/homenet-logo.webp"
              alt="HomeNet South Asia"
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2.5">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <div key={link.href} className="relative">
                  {link.children ? (
                    <button
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                        isActive || openDropdown === link.href
                          ? 'bg-[#9E1830] text-white ring-2 ring-[#C41E3A]/30'
                          : 'bg-[#C41E3A] text-white hover:bg-[#9E1830]'
                      }`}
                      onClick={() =>
                        setOpenDropdown(openDropdown === link.href ? null : link.href)
                      }
                      aria-expanded={openDropdown === link.href}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform text-white ${openDropdown === link.href ? 'rotate-180' : ''}`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={`inline-flex items-center px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                        isActive
                          ? 'bg-[#9E1830] text-white ring-2 ring-[#C41E3A]/30'
                          : 'bg-[#C41E3A] text-white hover:bg-[#9E1830]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {link.children && openDropdown === link.href && (
                    <div className="absolute top-full left-0 mt-1 w-60 bg-white border border-[#E5E0D8] border-t-2 border-t-[#C41E3A] rounded-b shadow-lg py-1 z-50">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            pathname === child.href
                              ? 'text-[#C41E3A] font-semibold bg-[#F5E6E9]/60'
                              : 'text-[#1A1A1A] hover:text-[#C41E3A] hover:bg-[#F9F7F4]'
                          }`}
                          onClick={() => setOpenDropdown(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="#get-help"
              className="hidden sm:inline-flex items-center px-4 py-2 bg-[#C41E3A] text-white text-sm font-semibold rounded hover:bg-[#9E1830] transition-colors"
            >
              Get help
            </Link>

            {/* Language Toggle */}
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 border border-[#E5E0D8] rounded text-sm text-gray-600">
              <span
                className={`cursor-pointer px-1 py-0.5 rounded text-xs font-medium transition-colors ${lang === 'EN' ? 'bg-[#C41E3A] text-white' : 'hover:text-[#C41E3A]'}`}
                onClick={() => setLang('EN')}
              >EN</span>
              <span className="text-gray-300">|</span>
              <span
                className={`cursor-pointer px-1 py-0.5 rounded text-xs font-medium transition-colors ${lang === 'HI' ? 'bg-[#C41E3A] text-white' : 'hover:text-[#C41E3A]'}`}
                onClick={() => setLang('HI')}
              >HI</span>
            </div>

            {/* Quick Exit */}
            <button
              onClick={handleQuickExit}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 border-2 border-[#1A1A1A] text-sm font-semibold rounded hover:bg-[#1A1A1A] hover:text-white transition-colors"
              title="Leave this site quickly"
            >
              Quick exit ×
            </button>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 text-gray-700 hover:text-[#C41E3A] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E0D8] bg-white">
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#C41E3A] hover:bg-gray-50 rounded transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="pl-4 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-3 py-1.5 text-sm text-gray-600 hover:text-[#C41E3A] hover:bg-gray-50 rounded transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 border-t border-[#E5E0D8] flex flex-col gap-2">
              <Link
                href="#get-help"
                className="flex items-center justify-center px-4 py-2 bg-[#C41E3A] text-white text-sm font-semibold rounded"
                onClick={() => setMobileOpen(false)}
              >
                Get help
              </Link>
              <button
                onClick={handleQuickExit}
                className="flex items-center justify-center gap-1 px-3 py-2 border-2 border-[#1A1A1A] text-sm font-semibold rounded"
              >
                Quick exit ×
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
