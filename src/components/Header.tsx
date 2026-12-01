'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from '@/components/Icons';
import { useLanguage, DynamicMenuItem } from '@/components/LanguageContext';

export default function Header() {
  const pathname = usePathname();
  const { locale, locales, setLocale, t, headerConfig } = useLanguage();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  const fallbackNavLinks: DynamicMenuItem[] = [
    { label: t.nav.about, href: '/about' },
    {
      label: t.nav.findings,
      href: '/findings',
      children: [
        { label: t.nav.findingsSub.findings, href: '/findings' },
        { label: t.nav.findingsSub.whatWorks, href: '/findings/what-works' },
        { label: t.nav.findingsSub.recommendations, href: '/findings/recommendations' },
      ],
    },
    {
      label: t.nav.approaches,
      href: '/approaches',
      children: [
        { label: t.nav.approachesSub.india, href: '/approaches/india' },
        { label: t.nav.approachesSub.nepal, href: '/approaches/nepal' },
      ],
    },
    { label: t.nav.stories, href: '/stories' },
  ];

  const navLinks =
    headerConfig?.menuItems && headerConfig.menuItems.length > 0
      ? headerConfig.menuItems
      : fallbackNavLinks;

  const logoSrc = headerConfig?.logoUrl || '/images/homenet-logo.webp';
  const getHelpLabel = headerConfig?.getHelpLabel || t.getHelp;
  const getHelpUrl = headerConfig?.getHelpUrl || '#get-help';
  const quickExitLabel = headerConfig?.quickExitLabel || t.quickExit;
  const quickExitUrl = headerConfig?.quickExitUrl || 'https://www.google.com';

  const currentLocaleObj = locales.find((l) => l.code === locale) || locales[0];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleQuickExit = () => {
    window.location.replace(quickExitUrl);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E5E0D8] shadow-sm" ref={headerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="HomeNet South Asia"
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              const hasChildren = Boolean(link.children && link.children.length > 0);
              return (
                <div key={`${link.href}-${link.label}`} className="relative">
                  {hasChildren ? (
                    <button
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                        isActive || openDropdown === link.href
                          ? 'bg-[#9E1830] text-white ring-2 ring-[#C41E3A]/30'
                          : 'bg-[#C41E3A] text-white hover:bg-[#9E1830]'
                      }`}
                      onClick={() => {
                        setLangOpen(false);
                        setOpenDropdown(openDropdown === link.href ? null : link.href);
                      }}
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
                  {hasChildren && openDropdown === link.href && (
                    <div className="absolute top-full left-0 mt-1 w-60 bg-white border border-[#E5E0D8] border-t-2 border-t-[#C41E3A] rounded-b shadow-lg py-1 z-50">
                      {link.children!.map((child) => (
                        <Link
                          key={`${child.href}-${child.label}`}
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
              href={getHelpUrl}
              className="hidden sm:inline-flex items-center px-4 py-2 bg-[#C41E3A] text-white text-sm font-semibold rounded hover:bg-[#9E1830] transition-colors"
            >
              {getHelpLabel}
            </Link>

            {/* Dynamic Language Dropdown */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  setOpenDropdown(null);
                  setLangOpen(!langOpen);
                }}
                aria-expanded={langOpen}
                aria-label="Select language"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E0D8] rounded text-sm font-semibold text-gray-700 hover:border-[#C41E3A] hover:text-[#C41E3A] bg-white transition-colors cursor-pointer"
              >
                <span>{currentLocaleObj?.short || locale.toUpperCase()}</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform ${langOpen ? 'rotate-180 text-[#C41E3A]' : ''}`}
                />
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-[#E5E0D8] border-t-2 border-t-[#C41E3A] rounded-b shadow-lg py-1 z-50">
                  {locales.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLocale(item.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between transition-colors cursor-pointer ${
                        locale === item.code
                          ? 'bg-[#F5E6E9] text-[#C41E3A] font-semibold'
                          : 'text-[#1A1A1A] hover:bg-[#F9F7F4] hover:text-[#C41E3A]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="text-xs opacity-70">{item.short}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Exit */}
            <button
              onClick={handleQuickExit}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 border-2 border-[#1A1A1A] text-sm font-semibold rounded hover:bg-[#1A1A1A] hover:text-white transition-colors"
              title={t.quickExitTitle}
            >
              {quickExitLabel}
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
            {navLinks.map((link) => (
              <div key={`${link.href}-${link.label}`}>
                <Link
                  href={link.href}
                  className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#C41E3A] hover:bg-gray-50 rounded transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
                {link.children && link.children.length > 0 && (
                  <div className="pl-4 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={`${child.href}-${child.label}`}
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

            {/* Mobile Language Selector */}
            <div className="pt-2 pb-1">
              <div className="flex flex-wrap gap-2">
                {locales.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLocale(item.code);
                      setMobileOpen(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded border ${
                      locale === item.code
                        ? 'bg-[#C41E3A] text-white border-[#C41E3A]'
                        : 'bg-white text-gray-700 border-[#E5E0D8]'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E0D8] flex flex-col gap-2">
              <Link
                href={getHelpUrl}
                className="flex items-center justify-center px-4 py-2 bg-[#C41E3A] text-white text-sm font-semibold rounded"
                onClick={() => setMobileOpen(false)}
              >
                {getHelpLabel}
              </Link>
              <button
                onClick={handleQuickExit}
                className="flex items-center justify-center gap-1 px-3 py-2 border-2 border-[#1A1A1A] text-sm font-semibold rounded"
              >
                {quickExitLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
