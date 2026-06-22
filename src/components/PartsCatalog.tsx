import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, Search, ShoppingCart, HelpCircle, ChevronLeft, ChevronRight, Check, RefreshCw, Layers } from 'lucide-react';
import { AppTab, CatalogItem } from '../types';

interface PartsCatalogProps {
  onNavigate: (tab: AppTab) => void;
  onAddToCart: (item: CatalogItem) => void;
  catalogItems: CatalogItem[];
}

type SortOption = 'availability' | 'price-asc' | 'price-desc' | 'name';

export default function PartsCatalog({ onNavigate, onAddToCart, catalogItems }: PartsCatalogProps) {
  // Sidebar Search & Filter State
  const [skuSearch, setSkuSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['3D Printers', 'Consumables', 'Core Units', 'Control Logic', 'Optical Arrays', 'Thermal Elements']);
  const [compatibility, setCompatibility] = useState('All Systems');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('availability');
  const [currentPage, setCurrentPage] = useState(1);
  
  // Custom Ticket Form State
  const [customRequest, setCustomRequest] = useState('');
  const [successTicket, setSuccessTicket] = useState(false);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  // Reset Filters helper
  const handleResetFilters = () => {
    setSkuSearch('');
    setSelectedCategories(['3D Printers', 'Consumables', 'Core Units', 'Control Logic', 'Optical Arrays', 'Thermal Elements']);
    setCompatibility('All Systems');
    setStatusFilter(null);
    setSortBy('availability');
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const handleAddToCartClick = (item: CatalogItem) => {
    onAddToCart(item);
    setAddedItemIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds(prev => ({ ...prev, [item.id]: false }));
    }, 2000);
  };

  const handleCustomTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customRequest.trim()) {
      setSuccessTicket(true);
      setTimeout(() => setSuccessTicket(false), 5000);
      setCustomRequest('');
    }
  };

  // Memoized Filter & Sort Operations
  const filteredAndSortedItems = useMemo(() => {
    let result = [...catalogItems];

    // Filter by SKU / Name keyword
    if (skuSearch.trim()) {
      const query = skuSearch.toLowerCase();
      result = result.filter(
        item => item.sku.toLowerCase().includes(query) || item.name.toLowerCase().includes(query)
      );
    }

    // Filter by categories checked
    if (selectedCategories.length > 0) {
      result = result.filter(item => selectedCategories.includes(item.category));
    } else {
      result = []; // none shown if nothing checked
    }

    // Filter by compatibility select
    if (compatibility !== 'All Systems') {
      if (compatibility === 'Vector-X Series') {
        result = result.filter(item => item.sku.startsWith('VX') || item.sku.startsWith('TX'));
      } else if (compatibility === 'Matrix Legacy') {
        result = result.filter(item => item.sku.includes('G4'));
      }
    }

    // Filter by status pill filter
    if (statusFilter) {
      if (statusFilter === 'In Stock') {
        result = result.filter(item => item.availability === 'In Stock');
      } else if (statusFilter === 'OEM Only') {
        result = result.filter(item => item.status === 'OEM Part');
      } else if (statusFilter === 'Certified Refurb') {
        result = result.filter(item => item.status === 'Verified');
      }
    }

    // Sort operations
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'availability') {
      result.sort((a, b) => {
        const order: Record<string, number> = { 'In Stock': 0, 'Limited': 1, 'Backorder': 2 };
        return (order[a.availability] || 3) - (order[b.availability] || 3);
      });
    }

    return result;
  }, [catalogItems, skuSearch, selectedCategories, compatibility, statusFilter, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Technical Filtering Sidebar */}
        <aside className="w-full md:w-72 shrink-0 space-y-6">
          <div className="bg-white border border-brand-border rounded-lg p-5">
            
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-headline text-lg font-bold text-gray-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4.5 h-4.5 text-gray-700" />
                Technical Filters
              </h2>
              <button
                onClick={handleResetFilters}
                className="text-[11px] font-mono hover:text-primary transition-colors text-secondary flex items-center gap-1 cursor-pointer"
                title="Reset active filtering conditions"
              >
                <RefreshCw className="w-3 h-3" />
                RESET
              </button>
            </div>

            {/* Filter Section: Part Number Search */}
            <div className="mb-6">
              <label className="block font-mono text-[10px] text-gray-500 mb-2 uppercase tracking-wider font-semibold">
                Part Number / SKU Keyword
              </label>
              <div className="relative flex items-center">
                <Search className="absolute left-3 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={skuSearch}
                  onChange={(e) => setSkuSearch(e.target.value)}
                  placeholder="e.g., DX-100-PRO"
                  className="w-full bg-brand-surface border border-brand-border rounded p-2 pl-9 font-mono text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                />
              </div>
            </div>

            {/* Filter Section: Categories Checkboxes */}
            <div className="mb-6">
              <label className="block font-mono text-[10px] text-gray-500 mb-2.5 uppercase tracking-wider font-semibold">
                Category Group
              </label>
              <div className="space-y-2">
                {['3D Printers', 'Consumables', 'Core Units', 'Thermal Elements', 'Control Logic', 'Optical Arrays'].map((cat) => {
                  const displayLabel: Record<string, string> = {
                    '3D Printers': 'Copiers & Digital Presses',
                    'Consumables': 'Original Toners & Paper',
                    'Core Units': 'Replacement Core Units',
                    'Thermal Elements': 'Thermal Fuser Systems',
                    'Control Logic': 'Controllers & Logic Boards',
                    'Optical Arrays': 'Optical LED Laser Arrays'
                  };
                  return (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer group text-xs text-gray-700">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryChange(cat)}
                        className="rounded border-gray-300 text-[#ad0012] focus:ring-[#ad0012] h-4 w-4"
                      />
                      <span className="font-sans group-hover:text-primary transition-colors">
                        {displayLabel[cat] || cat}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Filter Section: Compatibility Select */}
            <div className="mb-6">
              <label className="block font-mono text-[10px] text-gray-500 mb-2 uppercase tracking-wider font-semibold">
                Fleet Compatibility
              </label>
              <select
                value={compatibility}
                onChange={(e) => setCompatibility(e.target.value)}
                className="w-full bg-brand-surface border border-brand-border rounded p-2 font-mono text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none"
              >
                <option>All Systems</option>
                <option>Xerox AltaLink Series</option>
                <option>Xerox VersaLink Series</option>
                <option>Xerox PrimeLink Industrial</option>
              </select>
            </div>

            {/* Filter Section: Status click helper pills */}
            <div>
              <label className="block font-mono text-[10px] text-gray-500 mb-2.5 uppercase tracking-wider font-semibold">
                Direct Status Filter
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { key: 'In Stock', label: 'In Stock' },
                  { key: 'OEM Only', label: 'OEM Only' },
                  { key: 'Certified Refurb', label: 'Certified Refurb' }
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setStatusFilter(statusFilter === item.key ? null : item.key)}
                    className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                      statusFilter === item.key
                        ? 'bg-primary text-white border-primary'
                        : 'bg-brand-surface border-brand-border text-gray-600 hover:border-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Customer Technical Support card link */}
          <div className="bg-primary p-6 rounded-lg text-white shadow-sm space-y-4">
            <h3 className="font-headline text-lg font-bold leading-tight">
              Technical Support
            </h3>
            <p className="font-sans text-xs text-brand-surface opacity-90 leading-relaxed">
              Need assistance identifying a legacy copier photoreceptor drum or a custom developer unit schematic?
            </p>
            <button
              onClick={() => onNavigate('technical-support')}
              className="w-full py-2.5 bg-white text-primary text-xs font-bold rounded hover:bg-brand-surface active:scale-[0.98] transition-all cursor-pointer shadow-sm uppercase tracking-wider"
            >
              Start Live Session
            </button>
          </div>
        </aside>

        {/* Main Product Catalog Grid Section */}
        <section className="flex-grow space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-border pb-4">
            <div>
              <h1 className="font-headline text-2xl font-extrabold text-gray-900">
                Precision Replacement Parts
              </h1>
              <p className="font-sans text-xs text-secondary mt-1">
                Showing {filteredAndSortedItems.length} technical components verified for fleet operation.
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-secondary font-bold uppercase tracking-wider">SORT BY</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-brand-border py-1 px-3.5 rounded text-xs font-sans text-gray-800 outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="availability">Availability</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Product Name</option>
              </select>
            </div>
          </div>

          {/* Component catalog grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Loop through catalog items */}
            {filteredAndSortedItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="group bg-white border border-brand-border rounded-lg overflow-hidden flex flex-col hover:border-primary hover:shadow-lg transition-all"
              >
                {/* Image panel utilizing grid aesthetics */}
                <div 
                  onClick={() => onNavigate('specs')}
                  className="h-52 relative tech-radial-grid border-b border-brand-border flex items-center justify-center p-6 bg-white overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="max-h-40 object-contain p-2 mix-blend-multiply group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                  />
                  
                  {/* Status Banner Tag overlays */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-primary text-white font-mono text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-widest font-semibold shadow-sm">
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Technical Information Description Panel */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center gap-2 mb-2">
                      <span className="font-mono text-[10px] text-secondary font-semibold shrink-0">
                        SKU: {item.sku}
                      </span>
                      <span className="px-1.5 py-0.5 bg-green-50 border border-green-100 text-green-700 rounded text-[9px] font-mono uppercase tracking-wide font-medium">
                        OEM Genuine
                      </span>
                    </div>

                    <h3 
                      onClick={() => onNavigate('specs')}
                      className="font-headline text-base font-bold text-gray-950 mb-1 group-hover:text-primary transition-colors cursor-pointer"
                    >
                      {item.name}
                    </h3>
                    
                    <p className="font-sans text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Technical values table */}
                  <div className="space-y-1.5 border-t border-brand-bg pt-3 mb-1">
                    {item.tolerances && (
                      <div className="flex justify-between font-mono text-[10px] text-gray-600 border-b border-brand-bg border-dashed pb-0.5">
                        <span>Engine Speed</span>
                        <span className="text-gray-950 font-bold">{item.tolerances}</span>
                      </div>
                    )}
                    {item.maxTemp && (
                      <div className="flex justify-between font-mono text-[10px] text-gray-600 border-b border-brand-bg border-dashed pb-0.5">
                        <span>Print Resolution</span>
                        <span className="text-gray-950 font-bold">{item.maxTemp}</span>
                      </div>
                    )}
                    {item.driveRatio && (
                      <div className="flex justify-between font-mono text-[10px] text-gray-600 border-b border-brand-bg border-dashed pb-0.5">
                        <span>Fusing Temperature</span>
                        <span className="text-gray-950 font-bold">{item.driveRatio}</span>
                      </div>
                    )}
                    {item.processor && (
                      <div className="flex justify-between font-mono text-[10px] text-gray-600 border-b border-brand-bg border-dashed pb-0.5">
                        <span>Controller Configuration</span>
                        <span className="text-gray-950 font-bold">{item.processor}</span>
                      </div>
                    )}
                    {item.accuracy && (
                      <div className="flex justify-between font-mono text-[10px] text-gray-600 border-b border-brand-bg border-dashed pb-0.5">
                        <span>Laser ROS Accuracy</span>
                        <span className="text-gray-950 font-bold">{item.accuracy}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer price and CTA bar */}
                <div className="p-3.5 bg-brand-surface border-t border-brand-border flex items-center justify-between">
                  <span className="font-headline text-base font-bold text-primary">
                    ${item.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => handleAddToCartClick(item)}
                    className={`px-4 py-2 text-xs font-semibold rounded cursor-pointer transition-all flex items-center gap-1.5 shadow-sm active:scale-[0.97] ${
                      addedItemIds[item.id]
                        ? 'bg-green-600 text-white'
                        : 'bg-primary text-white hover:bg-primary-hover'
                    }`}
                  >
                    {addedItemIds[item.id] ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-3.5 h-3.5" /> Add to Order
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}

            {/* Custom Part Request Placeholder Card */}
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex flex-col justify-between text-center bg-gray-50/50 min-h-[400px]">
              <div className="my-auto space-y-4">
                <div className="w-12 h-12 bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto rounded">
                  <span className="text-gray-400 font-bold text-lg font-mono">?</span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-base font-bold text-gray-800">
                    Custom Part Request
                  </h3>
                  <p className="font-sans text-xs text-secondary leading-relaxed max-w-xs mx-auto">
                    Can't find a legacy Xerox photoreceptor drum, fuser roller, or feed belt in our catalog?
                  </p>
                </div>

                <form onSubmit={handleCustomTicketSubmit} className="space-y-2 pt-2">
                  <input
                    type="text"
                    required
                    value={customRequest}
                    onChange={(e) => setCustomRequest(e.target.value)}
                    placeholder="Enter SKU description or manual ref..."
                    className="w-full bg-white border border-brand-border p-2 rounded text-xs font-sans outline-none focus:border-primary text-center"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 bg-on-background text-white hover:bg-primary text-[10px] font-mono tracking-widest uppercase font-bold rounded cursor-pointer transition-colors"
                  >
                    Submit Ticket
                  </button>
                </form>

                {successTicket && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[10px] text-green-700 font-bold font-mono"
                  >
                    Ticket generated successfully! System scan triggered.
                  </motion.p>
                )}
              </div>
            </div>

          </div>

          {/* Simple Pagination Footer Section */}
          <div className="flex items-center justify-center gap-6 pt-6 border-t border-brand-bg">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
              className="p-2 border border-brand-border bg-white rounded-md text-gray-500 hover:text-primary hover:border-primary transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="flex gap-2 font-mono text-xs font-bold">
              <button className="w-9 h-9 border border-primary bg-primary text-white rounded">1</button>
              <button onClick={() => setCurrentPage(1)} className="w-9 h-9 border border-brand-border hover:border-primary hover:text-primary rounded transition-colors bg-white">2</button>
              <button onClick={() => setCurrentPage(1)} className="w-9 h-9 border border-brand-border hover:border-primary hover:text-primary rounded transition-colors bg-[#ffffff] hidden sm:block">3</button>
              <span className="flex items-center px-1 text-gray-400">...</span>
              <button className="w-9 h-9 border border-brand-border hover:border-primary hover:text-primary rounded transition-colors bg-white">12</button>
            </div>

            <button
              onClick={() => setCurrentPage(1)}
              className="p-2 border border-brand-border bg-white rounded-md text-gray-500 hover:text-primary hover:border-primary transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </section>

      </div>

    </div>
  );
}
