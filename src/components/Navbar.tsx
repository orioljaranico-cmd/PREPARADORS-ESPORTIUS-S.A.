import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ShoppingBag, 
  PhoneCall, 
  ChevronRight,
  Wrench
} from 'lucide-react';

interface Props {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAssessorament: () => void;
}

export const Navbar: React.FC<Props> = ({
  activeSection,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenAssessorament
}) => {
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
    { id: 'inici', label: 'Inici', path: '/inici' },
    { id: 'cataleg', label: 'Serveis/Catàleg', path: '/cataleg' },
    { id: 'quisom', label: 'Qui Som', path: '/quisom' },
    { id: 'blog', label: 'Blog', path: '/blog' },
    { id: 'contacte', label: 'Contacte', path: '/contacte' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 bg-[#111215] border-b ${
        isScrolled
          ? 'border-[#2A2D36] shadow-md shadow-black/40'
          : 'border-[#2A2D36]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-1.5 sm:gap-3 xl:gap-5 min-h-[68px] sm:min-h-[84px] xl:min-h-[96px] py-1.5">
          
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
                <span className="font-round-title font-extrabold text-[10px] sm:text-sm md:text-[15px] xl:text-lg tracking-tight text-[#F4F5F7] uppercase group-hover:text-[#E10600] transition-colors whitespace-nowrap">
                  Preparadors<span className="text-[#E10600]">Esportius</span>{' '}
                  <span className="text-[8.5px] sm:text-[11px] xl:text-xs font-extrabold text-[#FFD100]">
                    S.A.
                  </span>
                </span>
              </div>
              <div className="hidden md:flex lg:hidden xl:flex items-center text-[10px] xl:text-[11px] font-medium text-[#9CA3AF] mt-0.5 whitespace-nowrap">
                <span>Homologacions FIA & Reprogramacions ECU</span>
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
                  className={`px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-semibold rounded-lg transition-colors duration-200 cursor-pointer relative whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#F4F5F7] bg-[#1C1E24] border border-[#E10600] font-bold'
                      : 'text-[#9CA3AF] hover:text-[#F4F5F7] hover:bg-[#1C1E24]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#E10600] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Tools: Unified Quote Cart, CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* FIA Quote Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 sm:px-3 sm:py-2.5 rounded-xl bg-[#1C1E24] hover:bg-[#2A2D36] border border-[#2A2D36] hover:border-[#FFD100] text-[#F4F5F7] transition-colors cursor-pointer flex items-center gap-2 text-xs font-semibold whitespace-nowrap shrink-0"
              title="Veure Cistella"
              aria-label="Cistella de productes FIA"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFD100]" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#E10600] text-[#F4F5F7] font-mono text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden 2xl:inline">Cistella</span>
            </button>

            {/* Quick Assessorament Tècnic CTA (Tablet md+ & Desktop) */}
            <button
              onClick={onOpenAssessorament}
              className="hidden md:inline-flex px-3.5 xl:px-4 py-2.5 rounded-xl bg-[#E10600] hover:bg-[#C40500] text-[#F4F5F7] text-xs font-bold uppercase tracking-wider items-center gap-2 transition-colors cursor-pointer group whitespace-nowrap shrink-0"
            >
              <Wrench className="w-4 h-4 text-[#F4F5F7] group-hover:rotate-12 transition-transform shrink-0" />
              <span className="hidden xl:inline">Assessorament Tècnic</span>
              <span className="inline xl:hidden">Assessorament</span>
            </button>

            {/* Mobile/Tablet Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#1C1E24] hover:bg-[#2A2D36] border border-[#2A2D36] text-[#F4F5F7] shrink-0 cursor-pointer"
              aria-label="Menú de navegació"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#E10600]" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1C1E24] border-b border-[#2A2D36] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 shadow-xl">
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
                      ? 'bg-[#111215] text-[#F4F5F7] border border-[#E10600]'
                      : 'text-[#9CA3AF] hover:bg-[#111215] hover:text-[#F4F5F7]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#E10600]' : 'text-[#9CA3AF]'}`} />
                </a>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#2A2D36] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAssessorament();
              }}
              className="w-full py-3 rounded-lg bg-[#E10600] hover:bg-[#C40500] text-[#F4F5F7] text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <Wrench className="w-4 h-4" />
              Assessorament Tècnic
            </button>
            <div className="flex items-center justify-center gap-2 text-xs text-[#9CA3AF] pt-1">
              <PhoneCall className="w-3.5 h-3.5 text-[#FFD100]" />
              <span>Urgències de Ral·li: +34 670 123 456</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
