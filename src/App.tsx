/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StudentDisclaimerBanner } from './components/StudentDisclaimerBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TechnicalModal } from './components/TechnicalModal';
import { QuoteCartDrawer, CartItem } from './components/QuoteCartDrawer';
import { LegalModals, LegalModalType } from './components/LegalModals';
import { CatalogFlipbookViewer } from './components/CatalogFlipbookViewer';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { ProductItem } from './data/mockData';
import { CheckCircle2 } from 'lucide-react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { translateProduct } from './i18n/translateProduct';

export type PageTabId = 'inici' | 'cataleg' | 'quisom' | 'blog' | 'contacte';

const ROUTE_PATHS: Record<PageTabId, string> = {
  inici: '/inici',
  cataleg: '/cataleg',
  quisom: '/quisom',
  blog: '/blog',
  contacte: '/contacte',
};

function resolveTabFromPath(pathname: string): PageTabId {
  let clean = pathname;
  try {
    clean = decodeURIComponent(pathname);
  } catch {
    clean = pathname;
  }
  const normalized = clean.toLowerCase().replace(/\/+$/, '') || '/inici';
  if (normalized === '/' || normalized === '/inici') return 'inici';
  if (normalized === '/cataleg' || normalized === '/catàleg') return 'cataleg';
  if (normalized === '/quisom') return 'quisom';
  if (normalized === '/blog') return 'blog';
  if (normalized === '/contacte') return 'contacte';
  return 'inici';
}

function AppContent() {
  const { lang, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<PageTabId>(() =>
    resolveTabFromPath(window.location.pathname)
  );
  const [selectedProductForModal, setSelectedProductForModal] = useState<ProductItem | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCatalogBookOpen, setIsCatalogBookOpen] = useState<boolean>(() =>
    window.location.pathname.toLowerCase().includes('/cataleg-2026')
  );
  const [legalModalType, setLegalModalType] = useState<LegalModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync URL on initial mount and handle browser back/forward navigation
  useEffect(() => {
    const isBookUrl = window.location.pathname.toLowerCase().includes('/cataleg-2026');
    const initialTab = resolveTabFromPath(window.location.pathname);
    setActiveSection(initialTab);
    setIsCatalogBookOpen(isBookUrl);
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState({ tab: initialTab }, '', ROUTE_PATHS[initialTab]);
    }

    const handlePopState = () => {
      const nextIsBook = window.location.pathname.toLowerCase().includes('/cataleg-2026');
      setIsCatalogBookOpen(nextIsBook);
      if (!nextIsBook) {
        const nextTab = resolveTabFromPath(window.location.pathname);
        setActiveSection(nextTab);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update browser tab title when switching pages or language
  useEffect(() => {
    document.title = t.pageTitles[activeSection];
  }, [activeSection, t]);

  const handleNavigate = (sectionId: string) => {
    const tabId = (sectionId in ROUTE_PATHS ? sectionId : 'inici') as PageTabId;
    const targetPath = ROUTE_PATHS[tabId];
    setIsCatalogBookOpen(false);
    setActiveSection(tabId);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ tab: tabId }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCatalogBook = () => {
    setIsCatalogBookOpen(true);
    if (window.location.pathname !== '/cataleg-2026') {
      window.history.pushState({ tab: activeSection, catalogBook: true }, '', '/cataleg-2026');
    }
  };

  const handleCloseCatalogBook = () => {
    setIsCatalogBookOpen(false);
    const targetPath = ROUTE_PATHS[activeSection];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ tab: activeSection }, '', targetPath);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleAddToCart = (product: ProductItem) => {
    const localized = translateProduct(product, lang);
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`"${localized.name.slice(0, 32)}..." ${t.toast.addedToCartSuffix}`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleProceedToForm = () => {
    handleNavigate('contacte');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartProductIds = cartItems.map(i => i.product.id);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F4F5F7] text-[#111215] flex flex-col font-sans selection:bg-[#E10600] selection:text-[#FFFFFF]">
      
      {/* 1. Mandatory Student Academic Disclaimer Banner */}
      <StudentDisclaimerBanner />

      {/* 2. Top Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCatalogBook={handleOpenCatalogBook}
      />

      {/* Main Content Area: Dedicated Page per Header Tab */}
      <main className="flex-1 bg-[#F4F5F7]">
        {activeSection === 'inici' && (
          <Hero
            onExploreCatalog={() => handleNavigate('cataleg')}
            onRequestQuote={() => handleNavigate('contacte')}
            onExploreRegulations={() => handleNavigate('blog')}
          />
        )}

        {activeSection === 'cataleg' && (
          <CatalogSection
            onOpenSpecsModal={(product) => setSelectedProductForModal(product)}
            onAddToCart={handleAddToCart}
            cartProductIds={cartProductIds}
            onConsultEngineer={() => handleNavigate('contacte')}
          />
        )}

        {activeSection === 'quisom' && <AboutSection />}

        {activeSection === 'blog' && <BlogSection />}

        {activeSection === 'contacte' && (
          <ContactSection
            cartItems={cartItems}
            onUpdateCartQty={handleUpdateQty}
            onRemoveCartItem={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onExploreCatalog={() => handleNavigate('cataleg')}
          />
        )}
      </main>

      {/* 6. Corporate Dark Footer */}
      <Footer
        onOpenLegal={(type) => setLegalModalType(type)}
        onNavigate={handleNavigate}
      />

      {/* Modal: FIA Technical Specification Sheet */}
      <TechnicalModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
        onAddToQuote={(product) => handleAddToCart(product)}
      />

      {/* Slide-over Drawer: Interactive Quote Cart */}
      <QuoteCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveFromCart}
        onProceedToForm={handleProceedToForm}
        onClearCart={handleClearCart}
        onExploreCatalog={() => handleNavigate('cataleg')}
      />

      {/* Legal & Educational Modals */}
      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* Interactive Book-Mode Digital Catalog 2026 (Flipsnack-style) */}
      <CatalogFlipbookViewer
        isOpen={isCatalogBookOpen}
        onClose={handleCloseCatalogBook}
      />

      {/* Temporary Feedback Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#FFFFFF] border border-[#CBD2DC] text-[#111215] text-xs px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 animate-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Cookie Acceptance Banner */}
      <CookieConsentBanner onOpenCookiePolicy={() => setLegalModalType('cookies')} />

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
