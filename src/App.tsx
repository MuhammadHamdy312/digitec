import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardList, Shield, ShieldCheck, ShoppingCart, HelpCircle, User, Wrench, ChevronRight, Menu, X } from 'lucide-react';
import { AppTab, CatalogItem, CartItem } from './types';
import { CATALOG_ITEMS } from './data';
import Logo from './components/Logo';

// Import our modular child pages
import PrintersLanding from './components/PrintersLanding';
import PartsCatalog from './components/PartsCatalog';
import TechnicalConsole from './components/TechnicalConsole';
import ExplodedExplorer from './components/ExplodedExplorer';
import CartOverlay from './components/CartOverlay';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Faqs from './components/Faqs';

export default function App() {
  const [currentTab, setCurrentTab] = useState<AppTab>('printers');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Helper Toast Notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add Item to cart logic
  const handleAddToCart = (item: CatalogItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) {
        triggerToast(`Increased quantity of ${item.name} in quote list.`);
        return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      triggerToast(`Added ${item.name} ($${item.price.toFixed(2)}) to quote.`);
      return [...prev, { item, quantity: 1 }];
    });
  };

  // Update quantity in cart logic
  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems(prev => prev.map(item => item.item.id === itemId ? { ...item, quantity } : item));
  };

  // Remove individual item from cart logic
  const handleRemoveItem = (itemId: string) => {
    const itemToRemove = cartItems.find(i => i.item.id === itemId);
    if (itemToRemove) {
      triggerToast(`Removed ${itemToRemove.item.name} from quote.`);
    }
    setCartItems(prev => prev.filter(item => item.item.id !== itemId));
  };

  // Clear cart helper
  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, current) => acc + current.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col justify-between text-[#191c1e]">
      
      {/* Navigation Header */}
      <header className="sticky top-0 bg-white border-b border-brand-border z-40">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Logo & Platform Label */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => { setCurrentTab('printers'); setIsMobileMenuOpen(false); }}
              className="flex items-center gap-2 cursor-pointer group outline-none"
            >
              <Logo size="md" />
            </button>
            
            <span className="font-mono text-[9px] font-semibold text-secondary tracking-widest hidden md:block border-l border-brand-border pl-3">
              PRECISION HARDWARE ENGINE
            </span>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {[
              { id: 'printers', label: 'Printers' },
              { id: 'replacement-parts', label: 'Spare Parts' },
              { id: 'technical-support', label: 'Diagnostic Hub' },
              { id: 'specs', label: 'Copier Explorer' },
              { id: 'about-us', label: 'About Us' },
              { id: 'contact-us', label: 'Contact Us' },
              { id: 'faqs', label: 'FAQs' }
            ].map((tab) => {
              const active = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id as AppTab)}
                  className={`px-3.5 py-2 text-xs font-sans font-bold tracking-wide uppercase transition-all duration-150 cursor-pointer border-b-2 hover:text-primary ${
                    active 
                      ? 'border-primary text-gray-950 font-extrabold' 
                      : 'border-transparent text-secondary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Control Utility Toolbar */}
          <div className="flex items-center gap-3">
            
            {/* Shopping Quote Generator Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-brand-surface border border-brand-border rounded-lg text-gray-800 hover:border-primary hover:text-primary cursor-pointer transition-colors flex items-center gap-2 group shadow-sm active:scale-95"
              title="Open Procurement List"
            >
              <ShoppingCart className="w-4.5 h-4.5 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline font-sans text-xs font-bold uppercase tracking-wider">Quote List</span>
              
              {/* Badge Overlay */}
              <AnimatePresence>
                {totalCartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[9px] font-mono leading-none w-5 h-5 rounded-full flex items-center justify-center font-extrabold shadow-sm"
                  >
                    {totalCartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Nav Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 border border-brand-border bg-white rounded-lg hover:border-primary transition-colors text-gray-700 block lg:hidden cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>

        {/* Mobile Navigation Dropdown Canvas */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-brand-border bg-white overflow-hidden shadow-inner"
            >
              <div className="py-4 px-6 flex flex-col gap-2.5">
                {[
                  { id: 'printers', label: 'Copier Fleets' },
                  { id: 'replacement-parts', label: 'Spare Parts Catalog' },
                  { id: 'technical-support', label: 'Diagnostic Hub' },
                  { id: 'specs', label: 'Interactive Exploded CAD' },
                  { id: 'about-us', label: 'About Us' },
                  { id: 'contact-us', label: 'Contact Us' },
                  { id: 'faqs', label: 'FAQs & Answers' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setCurrentTab(tab.id as AppTab); setIsMobileMenuOpen(false); }}
                    className={`w-full py-3 text-left px-4 rounded text-xs font-sans font-bold uppercase tracking-wide transition-colors ${
                      currentTab === tab.id
                        ? 'bg-primary/5 text-primary border-l-4 border-primary font-extrabold'
                        : 'text-[#545f73] hover:bg-brand-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Core Container Router View Frame */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentTab === 'printers' && (
              <PrintersLanding
                onNavigate={setCurrentTab}
                onAddToCart={handleAddToCart}
                catalogItems={CATALOG_ITEMS}
              />
            )}

            {currentTab === 'replacement-parts' && (
              <PartsCatalog
                onNavigate={setCurrentTab}
                onAddToCart={handleAddToCart}
                catalogItems={CATALOG_ITEMS}
              />
            )}

            {currentTab === 'technical-support' && (
              <TechnicalConsole />
            )}

            {currentTab === 'specs' && (
              <ExplodedExplorer
                onAddToCart={handleAddToCart}
                catalogItems={CATALOG_ITEMS}
              />
            )}

            {currentTab === 'about-us' && (
              <AboutUs />
            )}

            {currentTab === 'contact-us' && (
              <ContactUs />
            )}

            {currentTab === 'faqs' && (
              <Faqs />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Technical System Toast Message Loop overlay */}
      <AnimatePresence>
        {toastMessage && (
          <div className="fixed bottom-6 left-6 z-50 pointer-events-none max-w-sm">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="bg-gray-900 border border-black text-white p-3.5 px-4 rounded-lg shadow-2xl flex items-center gap-3"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
              <p className="font-mono text-[11px] font-bold uppercase tracking-wide leading-tight">
                {toastMessage}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Persistent Procurement Order Quote Drawer Overlay */}
      <CartOverlay
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Technical engineering footer credentials */}
      <footer className="bg-white border-t border-brand-border py-12 select-none">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4 md:col-span-2">
            <Logo size="md" />
            
            <p className="font-sans text-xs text-secondary leading-relaxed max-w-sm">
              We provide parts, digital telemetry diagnostic platforms, and documentation specifications to configure, repair, and engineer high-uptime precision industrial systems.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="font-mono text-[9px] bg-brand-bg text-[#545f73] font-bold px-2 py-0.5 rounded">
                ISO 9001:2015 REGISTERED
              </span>
              <span className="font-mono text-[9px] bg-[#dcfce7] text-[#15803d] font-bold px-2 py-0.5 rounded">
                OEM AUTHENTICITY ASSURED
              </span>
            </div>
          </div>

          <div className="space-y-3.5">
            <h4 className="font-headline text-xs font-extrabold uppercase tracking-widest text-[#545f73]">
              Fleet Platforms
            </h4>
            <ul className="space-y-2 font-sans text-xs">
              <li>
                <button onClick={() => setCurrentTab('printers')} className="text-secondary hover:text-primary text-left transition-colors cursor-pointer">
                  Digitec Fleets Overview
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('replacement-parts')} className="text-secondary hover:text-primary text-left transition-colors cursor-pointer">
                  Component Spares Catalog
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('technical-support')} className="text-secondary hover:text-primary text-left transition-colors cursor-pointer">
                  Diagnostic Telemetries
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('specs')} className="text-secondary hover:text-primary text-left transition-colors cursor-pointer">
                  Copier CAD Assembly Explorer
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3.5">
            <h4 className="font-headline text-xs font-extrabold uppercase tracking-widest text-[#545f73]">
              Corporate Support
            </h4>
            <ul className="space-y-2 font-sans text-xs">
              <li>
                <button onClick={() => setCurrentTab('about-us')} className="text-secondary hover:text-primary text-left transition-colors cursor-pointer">
                  About Our Partnerships
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('contact-us')} className="text-secondary hover:text-primary text-left transition-colors cursor-pointer">
                  Contact Giza/Cairo Depot
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('faqs')} className="text-secondary hover:text-primary text-left transition-colors cursor-pointer">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <span className="font-mono text-[9px] text-gray-400 block pt-1">
                  CALIBRATION: <span className="text-green-700 font-bold">100% OK</span>
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-brand-bg flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="font-mono text-[9px] text-[#545f73] font-semibold tracking-wide">
            © 2026 DIGITEC PRECISION HARDWARE WORKSPACE. ALL HARDWARE RIGHTS REGISTERED.
          </p>
          <div className="flex gap-4 font-sans text-[11px] text-secondary">
            <a href="#privacy" className="hover:underline">Security Rules</a>
            <span>•</span>
            <a href="#terms" className="hover:underline">OEM Policies</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
