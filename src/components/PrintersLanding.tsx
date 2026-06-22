import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Search, 
  Printer, 
  Settings, 
  ArrowRight, 
  CheckCircle, 
  FileText, 
  Mail, 
  ArrowUpRight, 
  Award, 
  BookOpen, 
  Sliders, 
  Layers, 
  Tv, 
  Check, 
  Info,
  ChevronRight,
  Sparkles,
  HelpCircle,
  Truck,
  Users
} from 'lucide-react';
import { AppTab, CatalogItem } from '../types';

interface PrintersLandingProps {
  onNavigate: (tab: AppTab) => void;
  onAddToCart: (item: CatalogItem) => void;
  catalogItems: CatalogItem[];
}

interface BrandDefinition {
  name: string;
  badge: string;
  status: string;
  founded: string;
  category: string;
  partnership: string;
  pitch: string;
  highlights: string[];
}

const AUTHORIZED_BRANDS: BrandDefinition[] = [
  {
    name: 'Xerox® VersaLink®',
    badge: 'Official Distributor & Service Hub',
    status: 'Authorized Elite Partner',
    founded: 'Premier Tier status since 2018',
    category: 'Color & Monochrome Smart A4/A3 MFPs',
    partnership: 'Authorized elite tier distribution rights in Egypt. Offering complete local replacement stocks & certified on-site maintenance engineers.',
    pitch: 'The benchmark of reliable desktop and professional multifunction paper printing systems. Built for cloud-integrated workflows.',
    highlights: ['Authorized Xerox warranty support', 'Immediate spare parts access', 'Intelligent ConnectKey dashboard']
  },
  {
    name: 'Xerox® AltaLink®',
    badge: 'Strategic Corporate Fleet Partner',
    status: 'Direct Enterprise System Supplier',
    founded: 'Premier contract partner since 2019',
    category: 'High-Volume Color & Mono A3 Copiers',
    partnership: 'Certified fleet coordinators. We supply, configure, and maintain high-volume AltaLink workplace assistants with custom card-reader auth.',
    pitch: 'Advanced office productivity workhorses built to withstand demanding heavy workloads. Outfitted with ironclad system-level security.',
    highlights: ['Multi-layered McAfee and Cisco security', 'Dual-head single-pass duplex copying', 'Custom finishings (booklets, staples)']
  },
  {
    name: 'Xerox® PrimeLink®',
    badge: 'Xerox Production Class Reseller',
    status: 'High-Capacity Digital Press Experts',
    founded: 'Production authorized since 2020',
    category: 'Commercial Production Servers & Digital Presses',
    partnership: 'We facilitate commercial print shop deployment, supporting advanced Fiery® print server configurations and heavy media calibrators.',
    pitch: 'Bridging the segment gap between office productivity and digital production. Incredible 2400 x 2400 dpi resolutions and banners.',
    highlights: ['Extrastretch banner length (660mm)', 'Heavy media support up to 350 gsm', 'Vibrant chemical EA low-melt toners']
  },
  {
    name: 'Xerox® ConnectKey®',
    badge: 'Official Software Integration Partner',
    status: 'Smart Cloud-Workflow Certified',
    founded: 'Authorized integration since 2018',
    category: 'Custom App Galleries & Secure Document Routing',
    partnership: 'Certified developers of custom Xerox ConnectKey widgets, helping Egyptian industries translate, digitalize, and route documents seamlessly.',
    pitch: 'Transforming traditional copy-print hardware into true smart workplace hubs with single-touch scanning workflows.',
    highlights: ['Instant cloud scanning (OneDrive, Drive)', 'Direct Arabic translation apps', 'Encrypted digital file sharing']
  }
];

export default function PrintersLanding({ onNavigate, onAddToCart, catalogItems }: PrintersLandingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [brandDialog, setBrandDialog] = useState<BrandDefinition | null>(null);

  // --- Smart B2B Configurator State ---
  const [configPrinterId, setConfigPrinterId] = useState<string>('p1');
  const [configSla, setConfigSla] = useState<'none' | 'basic' | 'premium'>('basic');
  const [configFilamentQty, setConfigFilamentQty] = useState<number>(10);
  const [configResinQty, setConfigResinQty] = useState<number>(5);
  const [configAddedMessage, setConfigAddedMessage] = useState<string | null>(null);

  // --- Newsletter Signup ---
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('replacement-parts');
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail('');
    }
  };

  // Find products from Catalog Items safely
  const printers = catalogItems.filter(item => item.category === '3D Printers');
  const consumables = catalogItems.filter(item => item.category === 'Consumables');
  const activePrinterConfig = printers.find(p => p.id === configPrinterId) || printers[0] || catalogItems[0];

  // Configurator pricing calculations
  const printerBasePrice = activePrinterConfig ? activePrinterConfig.price : 899;
  const slaPrice = configSla === 'none' ? 0 : configSla === 'basic' ? 149 : 399;
  const filamentBase = 24.99;
  const resinBase = 38.50;

  // B2B volume pricing logic (bulk discount rates)
  const getFilamentUnitPrice = (qty: number) => {
    if (qty >= 20) return 19.99; // 20% discount
    if (qty >= 10) return 21.99; // 12% discount
    return filamentBase;
  };

  const getResinUnitPrice = (qty: number) => {
    if (qty >= 15) return 29.99; // 22% discount
    if (qty >= 5) return 33.50;  // 13% discount
    return resinBase;
  };

  const filamentUnitPrice = getFilamentUnitPrice(configFilamentQty);
  const resinUnitPrice = getResinUnitPrice(configResinQty);

  const totalFilamentCost = filamentUnitPrice * configFilamentQty;
  const totalResinCost = resinUnitPrice * configResinQty;
  const bundleSubtotal = printerBasePrice + slaPrice + totalFilamentCost + totalResinCost;

  // Handler to generate whole custom bundle and push to Quote list
  const handleAddBundleToQuote = () => {
    if (!activePrinterConfig) return;

    // 1. Add active printer
    onAddToCart(activePrinterConfig);

    // 2. Add companion filaments (we take corresponding catalog items or create virtual representations)
    const filItem = catalogItems.find(i => i.id === 'c2') || catalogItems.find(i => i.category === 'Consumables') || catalogItems[3];
    if (filItem && configFilamentQty > 0) {
      // Trigger cart changes by iterating or multiple additions
      for (let i = 0; i < configFilamentQty; i++) {
        onAddToCart({
          ...filItem,
          price: filamentUnitPrice,
          name: `${filItem.name} (B2B Volume Tier)`
        });
      }
    }

    // 3. Add companion resins
    const resinItem = catalogItems.find(i => i.id === 'c3') || catalogItems.find(i => i.sku === 'EL-RES-ABS') || catalogItems[4];
    if (resinItem && configResinQty > 0) {
      for (let i = 0; i < configResinQty; i++) {
        onAddToCart({
          ...resinItem,
          price: resinUnitPrice,
          name: `${resinItem.name} (B2B Volume Tier)`
        });
      }
    }

    // 4. Add SLA contract representation
    if (configSla !== 'none') {
      onAddToCart({
        id: `sla-${configSla}`,
        sku: `SLA-${configSla.toUpperCase()}`,
        name: `${configSla === 'basic' ? 'B2B Standard 1-Year' : 'Priority 24/7 Enterprise'} SLA Contract Package`,
        category: 'Services & Support',
        price: slaPrice,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAod-eASfg7OniXrL06GZKJQbZmpSDjZ_tUZ5U-n7T_TEhfFir6kKO8Bi3jfTt-x7ifGmd8wtfdiC-pwQXdUciNQIodxbMzsbpiZgxW3MbkpbSY1vK84r0YhgxgLXRHhXYBI8A3AADKqfbLdEgHtcuKO_xEwr6rVahe_AbvvLinqpvJV0IQRTX-dTq8y3nnoNzu2dfbN-ChC8z-gJ2L-6eyzgJJ-kp8a9-L4hulR4OrwkIcQbDsL0F8WeFLhbiiDCTaL_Wh97rrjUyU',
        status: 'Verified',
        availability: 'Instant',
        description: `Digitec authorized hardware maintenance contract for professional print reliability, parts prioritized.`
      });
    }

    setConfigAddedMessage(`Successfully configured & injected whole B2B system build into quote sheet! Subtotal: $${bundleSubtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits:2})}`);
    setTimeout(() => {
      setConfigAddedMessage(null);
    }, 6000);
  };

  return (
    <div className="relative overflow-hidden bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#ffffff] overflow-hidden py-16 md:py-24 border-b border-brand-border">
        {/* Subtle geometric digital background layout */}
        <div className="absolute inset-0 tech-grid-pattern opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          <div className="md:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#fdf2f2] border border-[#fbd5d5] px-3.5 py-1 rounded-full">
              <ShieldCheck className="text-primary w-4.5 h-4.5" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#9b1c1c] font-black">
                Authorized Distribution Hub
              </span>
            </div>
            
            <h1 className="font-headline text-4xl md:text-6xl leading-tight font-extrabold tracking-tight text-[#191c1e]">
              Official Xerox® <br />
              <span className="text-primary relative inline-block">
                Print & Copier
                <span className="absolute left-0 bottom-1 w-full h-[6px] bg-primary/10 rounded" />
              </span>{' '}
              Solutions.
            </h1>
            
            <p className="font-sans text-base text-gray-600 max-w-xl leading-relaxed">
              Digitec Distribution is your certified Premier Xerox® Partner in Egypt. We provide state-of-the-art office multifunction copiers, production digital presses, genuine spare parts, premium papers, and immediate corporate maintenance SLAs.
            </p>

            {/* Combined Search / SKU lookup with clean hints */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-xl pt-2">
              <div className="flex items-center border border-[#e2e8f0] bg-white p-1.5 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
                <Search className="mx-3 text-secondary w-5 h-5 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Xerox copiers, original toner, drums, fusing rollers..."
                  className="w-full py-2.5 bg-transparent border-none text-sm font-sans outline-none focus:ring-0 placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  className="bg-primary text-white px-6 py-2.5 text-sm font-sans font-semibold rounded-lg hover:bg-primary-hover active:scale-[0.98] transition-all cursor-pointer shadow-sm shrink-0"
                >
                  Search Stock
                </button>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2 items-center text-xs">
                <span className="font-mono text-[10px] text-gray-500 font-bold tracking-wider uppercase">Quick Links:</span>
                <button
                  type="button"
                  onClick={() => { setSearchQuery('VersaLink'); onNavigate('replacement-parts'); }}
                  className="bg-[#f3f4f6] text-[#4b5563] hover:text-primary px-2.5 py-1 rounded transition-colors font-medium"
                >
                  VersaLink®
                </button>
                <button
                  type="button"
                  onClick={() => { setSearchQuery('AltaLink'); onNavigate('replacement-parts'); }}
                  className="bg-[#f3f4f6] text-[#4b5563] hover:text-primary px-2.5 py-1 rounded transition-colors font-medium"
                >
                  AltaLink® Enterprise
                </button>
                <button
                  type="button"
                  onClick={() => { setSearchQuery('Toner'); onNavigate('replacement-parts'); }}
                  className="bg-[#f3f4f6] text-[#4b5563] hover:text-primary px-2.5 py-1 rounded transition-colors font-medium"
                >
                  Genuine Toner
                </button>
              </div>
            </form>
          </div>

          {/* Premium Hero Visualizer block */}
          <div className="md:col-span-6 relative flex justify-center items-center h-[340px] md:h-[440px]">
            <div className="absolute inset-x-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl opacity-60 pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-full flex justify-center"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCt-8njCZ05HqVVEkP_ZnyrhVI_sZc6TZKh3N6wzmhDNhgx8h07YdAx1hr_2WUQoKghpZXOTiIOz4QNCjAUTh97wpgzIHTdvZYKqV773jyJDWeavJfwITGv9CAbMrE5UOQUDgwHjUXbpzpSmmcVs8lb64T157LfjBWMKtYA3GnnWBjszpHd9jVeCjlbmfLA8Hd8tV06a6B90U724gXp5zBrIhxvEt3P9TL7zmEm4XveavQ8Fgnmjwu4qGX4DAFCu3MJYwF52_v9IpaD"
                alt="Xerox enterprise multipoint digital printing system"
                referrerPolicy="no-referrer"
                className="relative w-full h-full object-contain filter drop-shadow-2xl z-10 select-none"
              />
              
              <div className="absolute bottom-6 left-4 bg-white/95 backdrop-blur border border-brand-border p-3.5 flex items-center gap-2.5 z-20 shadow-md rounded-xl">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1" />
                <div className="space-y-0.5">
                  <div className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-widest">AUTHORIZED XEROX STOCK</div>
                  <div className="font-headline text-xs font-black text-gray-900">DELIVERED & CONFIGURED</div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. INTERACTIVE BRAND SELECTOR & PARTNERSHIP TEASER */}
      <section className="bg-brand-bg/40 py-12 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-2 mb-8">
            <span className="font-mono text-[9px] font-black uppercase tracking-[0.2em] text-[#ad0012] block">
              Official Egypt Distribution Channels
            </span>
            <h2 className="font-headline text-xl md:text-2xl font-extrabold text-gray-900">
              Browse Authorized Brands
            </h2>
            <p className="font-sans text-xs text-gray-500">
              Select an authorized brand of Digitec to inspect local certification, parts logistics, and SLA packages.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {AUTHORIZED_BRANDS.map((brand) => (
              <button
                key={brand.name}
                onClick={() => setBrandDialog(brand)}
                className="bg-white hover:bg-white border border-brand-border hover:border-primary p-5 rounded-xl text-left transition-all hover:shadow-md cursor-pointer group flex flex-col justify-between"
                id={`brand-btn-${brand.name.toLowerCase()}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-headline text-lg font-black text-gray-900 group-hover:text-primary transition-colors">
                      {brand.name}
                    </span>
                    <span className="font-mono text-[8px] bg-primary/10 text-primary py-0.5 px-1.5 rounded tracking-wider uppercase font-bold">
                      Certified
                    </span>
                  </div>
                  <p className="font-sans text-[11px] text-gray-500 mt-2 line-clamp-2">
                    {brand.pitch}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-brand-border pt-3">
                  <span className="font-mono text-[9px] text-gray-400 font-bold">VIEW PARTNERSHIP</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND INFORMATION DIALOG MODAL */}
      <AnimatePresence>
        {brandDialog && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white border border-brand-border rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative"
            >
              <div className="bg-[#ad0012] p-6 text-white relative">
                <button
                  onClick={() => setBrandDialog(null)}
                  className="absolute right-4 top-4 hover:bg-white/10 p-2 rounded-full transition-colors text-white text-sm font-semibold"
                >
                  ✕
                </button>
                <div className="font-mono text-[10px] tracking-widest font-bold text-white/70 uppercase">
                  AUTHORIZED CHANNEL PROFILE
                </div>
                <h3 className="font-headline text-3xl font-black mt-1">
                  Digitec × {brandDialog.name}
                </h3>
                <p className="font-sans text-xs text-white/85 mt-1.5">
                  {brandDialog.badge}
                </p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h4 className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Official Relationship
                  </h4>
                  <p className="font-sans text-xs text-[#2d3135] mt-1 leading-relaxed">
                    {brandDialog.partnership}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Core Category Focus
                  </h4>
                  <p className="font-sans text-xs text-[#ad0012] font-semibold mt-1">
                    {brandDialog.category}
                  </p>
                </div>

                <div className="bg-brand-bg rounded-xl p-4 border border-brand-border">
                  <h4 className="font-mono text-[10px] font-bold text-[#ad0012] uppercase mb-2 tracking-wider">
                    Digitec Authorized Guarantees
                  </h4>
                  <ul className="space-y-2">
                    {brandDialog.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-center gap-2 font-sans text-xs text-gray-700">
                        <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={3} />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    onClick={() => {
                      setBrandDialog(null);
                      setSearchQuery(brandDialog.name);
                      onNavigate('replacement-parts');
                    }}
                    className="flex-1 bg-[#191c1e] text-white p-3 text-xs font-semibold rounded-lg hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Browse {brandDialog.name} Catalog <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setBrandDialog(null)}
                    className="border border-brand-border text-gray-700 px-4 py-3 text-xs font-semibold rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. FEATURED B2B HARDWARE & MATERIALS CONTAINER */}
      <section className="py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-[#ad0012] font-bold">
                Professional Inventory
              </span>
              <h2 className="font-headline text-3xl font-extrabold text-gray-900">
                Featured Xerox® Copiers & Presses
              </h2>
              <p className="font-sans text-xs text-gray-500 max-w-xl">
                Procure authorized document hardware. Instantly generate quote allocations with standard factory warranties and premier SLAs.
              </p>
            </div>
            
            <button
              onClick={() => onNavigate('replacement-parts')}
              className="font-mono text-xs text-primary hover:underline transition-colors flex items-center gap-1.5 font-bold uppercase tracking-wider"
            >
              ENTER ENTIRE CATALOG ({catalogItems.length} ITEMS) <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {printers.slice(0, 3).map((item) => (
              <div 
                key={item.id}
                className="border border-brand-border hover:border-primary p-6 bg-white transition-all rounded-xl hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-mono text-[9px] bg-[#fdf2f2] text-[#ad0012] border border-[#fde8e8] py-0.5 px-2 rounded-full font-bold uppercase tracking-wider">
                      {item.status}
                    </span>
                    <span className="font-mono text-[10px] text-gray-400 font-medium">SKU: {item.sku}</span>
                  </div>

                  <div className="aspect-video w-full bg-[#f8fafc] rounded-lg border border-brand-border flex items-center justify-center p-4 mb-5 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="max-h-36 object-contain hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  <h3 className="font-headline text-base font-bold text-gray-900 leading-snug hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  
                  <p className="font-sans text-xs text-[#545f73] line-clamp-3 mt-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 border-t border-b border-brand-border/60 py-3 my-4">
                    <div className="space-y-0.5">
                      <span className="font-mono text-[8px] text-gray-400 font-bold uppercase block tracking-wider">Print Resolution</span>
                      <span className="font-mono text-xs text-gray-700 font-bold">{item.maxTemp || '1200 x 2400 dpi'}</span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="font-mono text-[8px] text-gray-400 font-bold uppercase block tracking-wider">Engine Speed (PPM)</span>
                      <span className="font-mono text-xs text-gray-700 font-bold">{item.tolerances || '36-75 ppm'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="space-y-0.5">
                    <span className="font-mono text-[9px] text-[#4b5563] font-bold block uppercase tracking-wide">Single Unit Price</span>
                    <span className="font-headline text-lg font-black text-gray-900">${item.price.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => onAddToCart(item)}
                    className="bg-primary text-white text-xs font-semibold px-4.5 py-2.5 rounded-lg hover:bg-primary-hover active:scale-[0.97] transition-all cursor-pointer shadow-sm"
                  >
                    Add to Quote
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Consumables (Filaments & Resins) Sub-Row */}
          <div className="mt-12 bg-brand-bg/40 border border-brand-border p-6 rounded-2xl">
            <h3 className="font-headline text-lg font-extrabold text-gray-900 flex items-center gap-2 mb-4">
              <Layers className="text-primary w-5 h-5" />
              Certified Xerox® Consumables
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {consumables.slice(0, 3).map((item) => (
                <div 
                  key={item.id}
                  className="bg-white border border-brand-border/70 hover:border-primary p-4 rounded-xl flex items-center gap-4 transition-all hover:shadow-xs"
                >
                  <div className="w-16 h-16 bg-gray-50 border border-brand-border rounded-lg p-1.5 flex items-center justify-center shrink-0">
                    <img src={item.image} alt={item.name} className="object-contain max-h-12" referrerPolicy="no-referrer" />
                  </div>

                  <div className="flex-grow space-y-1">
                    <h4 className="font-headline text-xs font-extrabold text-[#191c1e] leading-snug line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="font-sans text-[11px] text-gray-500 line-clamp-1">{item.description}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-headline text-sm font-bold text-gray-900">${item.price.toFixed(2)}</span>
                      <button
                        onClick={() => onAddToCart(item)}
                        className="font-mono text-[9px] bg-primary/10 text-primary hover:bg-primary hover:text-white px-2 py-1 rounded transition-colors font-bold"
                      >
                        + ADD QUOTE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SMART B2B SYSTEM CONFIGURE-A-QUOTE PANEL */}
      <section className="py-20 bg-brand-bg/65 relative border-b border-brand-border" id="smart-quote-configurator">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-12">
            <div className="inline-flex items-center gap-1 bg-white border border-brand-border px-3 py-1 rounded-full shadow-xs">
              <Sliders className="text-primary w-4 h-4" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-gray-600 font-bold">
                Dynamic Bundle Assembler
              </span>
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-gray-950">
              Interactive B2B Quote Configurator
            </h2>
            <p className="font-sans text-xs text-[#545f73] leading-relaxed">
              Formulate full Xerox® paper printing fleets or high-volume multifunction office solutions instantly. Outlay certified copiers, apply professional training & on-site maintenance contracts, and scale up consumables to unlock Tier-1 Egyptian wholesale volume pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Interactive Options Box */}
            <div className="lg:col-span-7 bg-white border border-brand-border p-6 md:p-8 rounded-2xl space-y-8 shadow-sm">
              
              {/* Option 1: Base Printer selection */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[10px] uppercase text-gray-500 tracking-wider font-bold block">
                    Step 1: Choose Xerox® Multifunction System / Digital Press
                  </label>
                  <span className="font-sans text-xs font-semibold text-primary">Selected: {activePrinterConfig?.name}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {printers.map((p) => {
                    const isSelected = p.id === configPrinterId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setConfigPrinterId(p.id)}
                        className={`p-4 border rounded-xl text-left transition-all relative ${
                          isSelected 
                            ? 'border-primary bg-primary/[0.02] shadow-sm' 
                             : 'border-brand-border hover:border-gray-400'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-[9px] text-[#2d3135] font-bold">{p.sku}</span>
                          {isSelected && <span className="w-2.5 h-2.5 bg-primary rounded-full" />}
                        </div>
                        <div className="font-headline text-xs font-black text-gray-900 line-clamp-1">{p.name}</div>
                        <div className="font-headline text-sm font-black text-primary mt-1.5">${p.price.toFixed(2)}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Option 2: Maintenance SLA Contract Toggles */}
              <div className="space-y-4">
                <label className="font-mono text-[10px] uppercase text-gray-500 tracking-wider font-bold block">
                  Step 2: Attach Certified Xerox® On-site maintenance SLA
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  
                  <button
                    type="button"
                    onClick={() => setConfigSla('none')}
                    className={`p-4 border rounded-xl text-left transition-all ${
                      configSla === 'none' 
                        ? 'border-primary bg-primary/[0.02]' 
                        : 'border-brand-border hover:border-gray-400'
                    }`}
                  >
                    <div className="font-headline text-xs font-bold text-gray-900">None</div>
                    <p className="font-sans text-[10px] text-gray-500 mt-1">Standard factory parts warranty only.</p>
                    <div className="font-mono text-xs font-bold text-gray-800 mt-3">$0.00</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfigSla('basic')}
                    className={`p-4 border rounded-xl text-left transition-all ${
                      configSla === 'basic' 
                        ? 'border-primary bg-primary/[0.02]' 
                        : 'border-brand-border hover:border-gray-400'
                    }`}
                  >
                    <div className="font-headline text-xs font-bold text-gray-900 flex items-center gap-1">
                      Xerox® Basic SLA
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    </div>
                    <p className="font-sans text-[10px] text-gray-500 mt-1">1-Year on-site repair SLA, Remote Configuration support.</p>
                    <div className="font-mono text-xs font-bold text-primary mt-3">+$149.00 / year</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfigSla('premium')}
                    className={`p-4 border rounded-xl text-left transition-all ${
                      configSla === 'premium' 
                        ? 'border-primary bg-primary/[0.02]' 
                        : 'border-brand-border hover:border-gray-400'
                    }`}
                  >
                    <div className="font-headline text-xs font-bold text-gray-900 flex items-center gap-1">
                      Digitec Elite Production
                      <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                    </div>
                    <p className="font-sans text-[10px] text-gray-500 mt-1">4-Hour rapid tech response, certified parts warranty.</p>
                    <div className="font-mono text-xs font-bold text-primary mt-3">+$399.00 / year</div>
                  </button>

                </div>
              </div>

              {/* Option 3: Consumables Quantity sliders */}
              <div className="space-y-6">
                <label className="font-mono text-[10px] uppercase text-gray-500 tracking-wider font-bold block">
                  Step 3: Scaling Companion Materials (Volume Wholesale Discounts)
                </label>
                
                <div className="space-y-4">
                  {/* Filaments */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="font-headline text-xs font-bold text-[#191c1e]">Xerox® High-Yield CMYK Toner Kits</span>
                      <span className="font-mono text-xs text-primary font-black">
                        {configFilamentQty} units @ ${filamentUnitPrice.toFixed(2)}/each
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={configFilamentQty}
                      onChange={(e) => setConfigFilamentQty(parseInt(e.target.value))}
                      className="w-full accent-primary h-1.5 bg-brand-surface rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-gray-400 select-none">
                      <span>0 Units</span>
                      <span>10 Kits (12% Disc)</span>
                      <span>20+ Kits (Wholesale Rate - 20% Disc)</span>
                    </div>
                  </div>

                  {/* Resins */}
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between items-baseline">
                      <span className="font-headline text-xs font-bold text-[#191c1e]">Xerox® Colotech+ Glossy Premium Paper (Boxes of 2500 sheets)</span>
                      <span className="font-mono text-xs text-primary font-black">
                        {configResinQty} boxes @ ${resinUnitPrice.toFixed(2)}/each
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="30"
                      value={configResinQty}
                      onChange={(e) => setConfigResinQty(parseInt(e.target.value))}
                      className="w-full accent-primary h-1.5 bg-brand-surface rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-gray-400 select-none">
                      <span>0 Boxes</span>
                      <span>5 Boxes (13% Disc)</span>
                      <span>15+ Boxes (Wholesale Rate - 22% Disc)</span>
                    </div>
                  </div>
                </div>

              </div>
              
            </div>

            {/* Price Preview Frame */}
            <div className="lg:col-span-5 bg-[#191c1e] text-white p-6 md:p-8 rounded-2xl border border-neutral-800 shadow-xl space-y-6">
              <div className="border-b border-neutral-800 pb-4">
                <span className="font-mono text-[9px] tracking-widest text-[#ad0012] font-black uppercase">LIVE CALCULATION</span>
                <h3 className="font-headline text-lg font-bold text-white mt-1">B2B System Setup Allocation</h3>
              </div>

              <div className="space-y-3.5 text-xs font-mono text-neutral-300">
                <div className="flex justify-between">
                  <span>Selected Model:</span>
                  <span className="text-white font-sans text-xs font-semibold">{activePrinterConfig?.name.split(' 3D')[0]}</span>
                </div>
                <div className="flex justify-between">
                  <span>Base Unit Price:</span>
                  <span className="text-white">${printerBasePrice.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between border-t border-neutral-800 pt-3">
                  <span>Ancillary Onsite SLA:</span>
                  <span className={slaPrice > 0 ? 'text-primary' : ''}>
                    {slaPrice > 0 ? `+$${slaPrice.toFixed(2)}` : '$0.00'}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>High-Yield Toner Kits ({configFilamentQty} units):</span>
                  <span>${totalFilamentCost.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Colotech+ Paper ({configResinQty} boxes):</span>
                  <span>${totalResinCost.toFixed(2)}</span>
                </div>

                {/* B2B corporate subsidy discount teaser */}
                {(configFilamentQty >= 10 || configResinQty >= 5) && (
                  <div className="flex justify-between text-emerald-400 font-bold bg-emerald-900/30 p-2 rounded border border-emerald-800/20">
                    <span>Active B2B Volume Rebate:</span>
                    <span>AUTOMATICALLY APPLIED</span>
                  </div>
                )}
              </div>

              <div className="border-t border-neutral-800 pt-5 space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="font-sans text-xs text-neutral-400">Estimated Total Quote:</span>
                  <div className="text-right">
                    <span className="font-headline text-2xl md:text-3xl font-black text-white">
                      ${bundleSubtotal.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}
                    </span>
                    <span className="block font-mono text-[8px] text-neutral-400 mt-1 uppercase">Excl. local VAT / shipping</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddBundleToQuote}
                  className="w-full bg-primary hover:bg-primary-hover text-white text-xs py-3.5 px-4 font-sans font-bold uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-[0.98] cursor-pointer"
                >
                  Generate & Add Bundle to Quote List
                </button>
              </div>

              <AnimatePresence>
                {configAddedMessage && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-[#ad0012]/90 border border-red-600/35 p-3.5 text-xs text-white rounded-lg font-sans font-medium"
                  >
                    {configAddedMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-[#1e2329] p-3 rounded-xl border border-neutral-800 flex items-start gap-2.5 text-[11px] text-neutral-400 font-sans">
                <Info className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                <p>
                  Our specialized logistics team will optimize standard road delivery for local freight instantly after verifying the quote checklist.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. AUTHORIZED SLA, TRAINING & WAREHOUSE LOGISTICS SERVICES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="font-mono text-[#ad0012] text-xs font-black tracking-widest uppercase block">
              Value Additive Ecosystem
            </span>
            <h2 className="font-headline text-3xl font-extrabold text-gray-900">
              Digitec Professional B2B Services
            </h2>
            <p className="font-sans text-xs text-gray-500">
              We do not just ship. We assist corporate and commercial printing units in Egypt to deploy seamlessly, optimize ConnectKey® software workflows, and diagnose hardware instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-brand-bg/40 border border-brand-border p-8 rounded-2xl space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-white border border-brand-border rounded-xl flex items-center justify-center text-primary">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-lg font-bold text-gray-900">1. Bulk Wholesale & Import Logistics</h3>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                As direct authorized premier Xerox® partners in Egypt, we bypass regional brokers to support customs clearances, verified tax billing, and immediate heavy container distribution directly to your corporate facilities.
              </p>
              <ul className="space-y-1.5 pt-2 text-[11px] font-mono text-gray-500">
                <li>• DIRECT MANUFACTURER PRICING</li>
                <li>• CERTIFIED LOGISTICAL CHANNELS</li>
                <li>• REGISTERED TAX INVOICES ONLY</li>
              </ul>
            </div>

            <div className="bg-brand-bg/40 border border-brand-border p-8 rounded-2xl space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-white border border-brand-border rounded-xl flex items-center justify-center text-primary">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-lg font-bold text-gray-900">2. Technical Hands-On Training</h3>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                Our in-house print specialists run comprehensive training sessions for corporate operators. Covering ConnectKey dashboard setup, secure pull-print card reader configurations, and high-fidelity paper weight calibration.
              </p>
              <ul className="space-y-1.5 pt-2 text-[11px] font-mono text-gray-500">
                <li>• CONNECTKEY® DASHBOARD MANUALS</li>
                <li>• HIGH-SPEED FEED CALIBRATIONS</li>
                <li>• COLOR REGISTRATION TRAINING</li>
              </ul>
            </div>

            <div className="bg-brand-bg/40 border border-brand-border p-8 rounded-2xl space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-white border border-brand-border rounded-xl flex items-center justify-center text-primary">
                <Settings className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-lg font-bold text-gray-900">3. Certified SLA Support Contracts</h3>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                Secure 24/7 technical priority lines. Our local Egyptian certified engineers keep an exhaustive catalog of replacement photoreceptor drums, fuser cores, developer housings, and laser assemblies to resolve mechanical downtime under 4 hours.
              </p>
              <ul className="space-y-1.5 pt-2 text-[11px] font-mono text-gray-500">
                <li>• GENUINE COPIER SPARES VAULT</li>
                <li>• CERTIFIED ONSITE TECHNICIANS</li>
                <li>• GUARANTEED 4-HOUR INTERVENTION</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL UPTIME / ENGINEERING TELEMETRY ROW */}
      <section className="bg-brand-bg border-y border-brand-border py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-brand-border">
            
            <div className="space-y-2">
              <div className="font-headline text-4xl md:text-5xl font-black text-[#ad0012]">99.9%</div>
              <div className="font-mono text-[9px] text-[#2d3135] uppercase tracking-widest font-black">
                SLA Fleet Uptime
              </div>
            </div>

            <div className="space-y-2 pl-4">
              <div className="font-headline text-4xl md:text-5xl font-black text-[#ad0012]">100%</div>
              <div className="font-mono text-[9px] text-[#2d3135] uppercase tracking-widest font-black">
                Authorized Spares
              </div>
            </div>

            <div className="space-y-2 pl-4">
              <div className="font-headline text-4xl md:text-5xl font-black text-[#ad0012]">50k+</div>
              <div className="font-mono text-[9px] text-[#2d3135] uppercase tracking-widest font-black">
                Monthly Toners Supplied
              </div>
            </div>

            <div className="space-y-2 pl-4">
              <div className="font-headline text-3xl md:text-5xl font-black text-[#ad0012]">EGYPT</div>
              <div className="font-mono text-[9px] text-[#2d3135] uppercase tracking-widest font-black">
                Authorized Distribution Hub
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. DIGITAL BULLETIN SIGNUP */}
      <section className="py-20 bg-brand-surface relative border-t border-brand-border">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="w-14 h-14 bg-white border border-brand-border flex items-center justify-center mx-auto rounded-xl shadow-xs">
            <FileText className="text-primary w-7 h-7" />
          </div>
          
          <h2 className="font-headline text-3xl font-extrabold text-gray-950">
            Get the Xerox® Industry Bulletin
          </h2>
          
          <p className="font-sans text-sm text-secondary max-w-xl mx-auto leading-relaxed">
            Subscribe to Digitec bulletins to enjoy exclusive priority notice on newly arriving container shipments, special corporate volume schemes, and system firmware updates.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-3 max-w-lg mx-auto pt-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="procurement_director@enterprise.com.eg"
              className="flex-grow p-3 px-4 bg-white border border-brand-border outline-none text-sm placeholder:text-gray-400 focus:border-primary rounded-xl focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              className="bg-[#191c1e] text-white px-7 py-3 text-xs font-sans font-bold uppercase tracking-widest hover:bg-primary transition-all duration-200 cursor-pointer rounded-xl shrink-0"
            >
              Sign Up
            </button>
          </form>

          {subscribed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-green-700 font-bold font-mono"
            >
              ✔️ SUCCESS: Corporate newsletter subscription active. Enjoy priority stock notices.
            </motion.p>
          )}
        </div>
      </section>

    </div>
  );
}
