import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ShoppingBag, 
  PhoneCall, 
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface Props {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCatalogBook: () => void;
}

export const Navbar: React.FC<Props> = ({
  activeSection,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenCatalogBook
}) => {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'inici', label: t.navbar.links.inici, path: '/inici' },
    { id: 'cataleg', label: t.navbar.links.cataleg, path: '/cataleg' },
    { id: 'quisom', label: t.navbar.links.quisom, path: '/quisom' },
    { id: 'blog', label: t.navbar.links.blog, path: '/blog' },
    { id: 'contacte', label: t.navbar.links.contacte, path: '/contacte' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 bg-[#FFFFFF] border-b ${
        isScrolled
          ? 'border-[#CBD2DC] shadow-sm'
          : 'border-[#CBD2DC]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-1.5 sm:gap-3 xl:gap-4 min-h-[68px] sm:min-h-[84px] xl:min-h-[96px] py-1.5">
          
          {/* Logo & Corporate Name */}
          <a
            href="/inici"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('inici');
            }}
            className="flex items-center gap-1.5 sm:gap-2.5 xl:gap-3 cursor-pointer group py-1 min-w-0"
          >
            {/* Motorsport official emblem - Responsive scale, 100% transparent PNG */}
            <div className="relative flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
              <img
                src="/assets/aistudio/logo_final_nobg.png"
                alt="PreparadorsEsportius.cat - Equipament Competició"
                className="h-8 sm:h-14 lg:h-16 xl:h-[72px] w-auto object-contain select-none"
              />
            </div>

            <div className="flex flex-col justify-center min-w-0">
              <div className="flex items-baseline">
                <span className="font-round-title font-extrabold text-[10px] sm:text-sm md:text-[15px] xl:text-lg tracking-tight text-[#111215] uppercase group-hover:text-[#E10600] transition-colors whitespace-nowrap">
                  Preparadors<span className="text-[#E10600]">Esportius</span>{' '}
                  <span className="text-[8.5px] sm:text-[11px] xl:text-xs font-extrabold text-[#B45309]">
                    S.A.
                  </span>
                </span>
              </div>
              <div className="hidden md:flex lg:hidden xl:flex items-center text-[10px] xl:text-[11px] font-medium text-[#4B5563] mt-0.5 whitespace-nowrap">
                <span>{t.navbar.subtitle}</span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`px-2 xl:px-2.5 py-2 text-[13px] xl:text-sm font-semibold rounded-lg transition-colors duration-200 cursor-pointer relative whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#111215] bg-[#E4E7EC] font-bold'
                      : 'text-[#4B5563] hover:text-[#111215] hover:bg-[#F4F5F7]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action Tools: Download Digital Catalog CTA, Cart, Language Selector & Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Digital Catalog Book Mode CTA (Tablet md+ & Desktop) */}
              <button
                onClick={onOpenCatalogBook}
                className="hidden md:inline-flex h-10 px-2.5 xl:px-3.5 rounded-md bg-[#E10600] hover:bg-[#C40500] border border-transparent text-[#FFFFFF] text-xs font-bold uppercase tracking-wider items-center justify-center gap-2 transition-colors cursor-pointer group whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 text-[#FFFFFF] group-hover:scale-110 transition-transform shrink-0" />
                <span className="hidden xl:inline">{t.navbar.downloadCatalogFull}</span>
                <span className="inline xl:hidden">{t.navbar.downloadCatalogShort}</span>
              </button>

              {/* FIA Quote Cart Button */}
              <button
                onClick={onOpenCart}
                className="relative h-10 px-2.5 sm:px-3 xl:px-3.5 rounded-md bg-[#E4E7EC] hover:bg-[#D5DAE2] border border-[#CBD2DC] text-[#111215] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 sm:gap-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                title={t.navbar.cartTitle}
                aria-label={t.navbar.cartAria}
              >
                <div className="relative shrink-0">
                  <ShoppingBag className="w-4 h-4 text-[#B45309]" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#E10600] text-[#FFFFFF] font-mono text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline">{t.navbar.cart}</span>
              </button>

              {/* Compact Language Selector Tab (Flag + Language Name) */}
              <LanguageSelector />
            </div>

            {/* Mobile/Tablet Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-10 w-10 flex items-center justify-center rounded-md bg-[#E4E7EC] hover:bg-[#D5DAE2] border border-[#CBD2DC] text-[#111215] shrink-0 cursor-pointer"
              aria-label={t.navbar.menuAria}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#E10600]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F4F5F7] border-b border-[#CBD2DC] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 shadow-xl">
          <div className="grid gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#E4E7EC] text-[#111215] border border-[#CBD2DC]'
                      : 'text-[#4B5563] hover:bg-[#E4E7EC] hover:text-[#111215]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#E10600]' : 'text-[#4B5563]'}`} />
                </a>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#CBD2DC] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCatalogBook();
              }}
              className="w-full py-3 rounded-lg bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              {t.navbar.downloadCatalogFull}
            </button>
            <div className="flex items-center justify-center gap-2 text-xs text-[#4B5563] pt-1">
              <PhoneCall className="w-3.5 h-3.5 text-[#B45309]" />
              <span>{t.navbar.emergencyLine}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
