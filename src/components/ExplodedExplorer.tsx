import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, ZoomOut, Layers, AlertCircle, RefreshCcw, Check, FileText, Anchor } from 'lucide-react';
import { CatalogItem } from '../types';

interface ExplodedExplorerProps {
  onAddToCart: (item: CatalogItem) => void;
  catalogItems: CatalogItem[];
}

interface ExplorerPart {
  id: string;
  sku: string;
  name: string;
  price: number;
  image: string;
  availability: string;
  material: string;
  weight: string;
  tolerances: string;
  description: string;
  techTip: string;
}

export default function ExplodedExplorer({ onAddToCart, catalogItems }: ExplodedExplorerProps) {
  // Zoom scaling factor
  const [scaleFactor, setScaleFactor] = useState(1);
  const [activeLayers, setActiveLayers] = useState(true);
  const [successAdd, setSuccessAdd] = useState(false);

  // Explorer parts list representing clickable nodes on the Xerox digital press blueprint
  const explorerParts: ExplorerPart[] = [
    {
      id: '5590-A',
      sku: 'XE-9070-DADF',
      name: 'LED Scanner Duplex Assembly (DADF)',
      price: 780.00,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6Aaxs8OTyTJ6Gi8ykMJJL4sBPZxsWEytxUOgqaCt_qb_nX2K3vgV4zk5cuYKBzA6d5Su-vG71gV27vGj-jh2YxOY2kar64Bn3DgMp0J6_H_XXESpFmz0ZsQ8293flu43X6RVSwPWKkGxaCVomv6nluS80epxsmTY7icPyR3zkSIJyIN33IaIy3Oo7apEx44zZcJfeHBIOMLcMBjD_WhvkRF4Vw0hSDu5f07nSxydAGB2878_dRDGWNChwb7GYGiJPbs5s5CO5h22J',
      availability: 'In Stock (14 Units)',
      material: 'Reinforced ABS, Optical Quartz Matrix',
      weight: '8.4kg',
      tolerances: '600x600 DPI Scan',
      description: 'Duplex Automatic Document Feeder (DADF) block engineered with active feed-roller sensors to scan double-sided corporate paper documents in a single pass up to A3 sizes.',
      techTip: 'Always use standard lint-free microcloths with approved optical glass cleaners to ensure scans free from black line streaks.'
    },
    {
      id: '2281-B',
      sku: 'XE-FUS-220V',
      name: 'High-Temperature Fuser Assembly (220V)',
      price: 430.00,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHA-GQeItMpWETLK96sA4p-yvXsAVryb_ZcZAgyw-psXxLtcqKjJaHkMnG9h9S17hx22QihtuvIPsQZbjwfdegLTLuuWZi9q_vG6zT0Ggskr6mNfhOnjbaGmPG3kK_qpz-YffmtsM04iy2Jtaq1d_uUiYgrBGrnaoIYRCC7A5f6QlgzpgEEMDZ_v9WVhhgs5v7Ysoik49R4L8UFSfuX6sLYG4sl-ZVlGqblwX6MZXtwQACSDA1XsAju9yY3Z2Mj6Xc2kZCwySJ5Dnd',
      availability: 'In Stock (3 Units)',
      material: 'Thermal Ceramic Roller Core, Teflon-coated Cylinder',
      weight: '4.2kg',
      tolerances: '220°C Thermal fusing limit',
      description: 'Primary heat-fusing sub-assembly system designed to apply extreme pressure and heat to seal CMYK toner particles permanently onto premium Colotech paper stock.',
      techTip: 'Wait 15-20 minutes for the fusing unit rollers to cool down completely under 45°C before activating the extraction lever.'
    },
    {
      id: '8830-O',
      sku: 'XE-OPC-DK',
      name: 'OPC Black Photoreceptor Drum Cartridge',
      price: 155.00,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAod-eASfg7OniXrL06GZKJQbZmpSDjZ_tUZ5U-n7T_TEhfFir6kKO8Bi3jfTt-x7ifGmd8wtfdiC-pwQXdUciNQIodxbMzsbpiZgxW3MbkpbSY1vK84r0YhgxgLXRHhXYBI8A3AADKqfbLdEgHtcuKO_xEwr6rVahe_AbvvLinqpvJV0IQRTX-dTq8y3nnoNzu2dfbN-ChC8z-gJ2L-6eyzgJJ-kp8a9-L4hulR4OrwkIcQbDsL0F8WeFLhbiiDCTaL_Wh97rrjUyU',
      availability: 'In Stock (22 Units)',
      material: 'Organic Photo-Conductor (OPC) Cylinder',
      weight: '1.8kg',
      tolerances: '120,000 prints rated life',
      description: 'Electrostatic imaging drum cartridge designed to receive micro-laser reflections and transfer toner lines with perfect color registration and deep black contrast.',
      techTip: 'Never touch the green photolithographic sensitive outer cylinder. Do not expose this piece to ambient light for more than 2 minutes.'
    }
  ];

  const [selectedPart, setSelectedPart] = useState<ExplorerPart>(explorerParts[0]);

  const handleZoom = (type: 'in' | 'out') => {
    if (type === 'in' && scaleFactor < 1.8) {
      setScaleFactor(prev => prev + 0.15);
    } else if (type === 'out' && scaleFactor > 0.65) {
      setScaleFactor(prev => prev - 0.15);
    }
  };

  const handleAddPartToRepair = () => {
    // Generate CatalogItem proxy
    const dummyItem: CatalogItem = {
      id: selectedPart.id,
      sku: selectedPart.sku,
      name: selectedPart.name,
      category: 'Core Units',
      price: selectedPart.price,
      image: selectedPart.image,
      description: selectedPart.description,
      status: 'OEM Part',
      availability: 'In Stock'
    };
    onAddToCart(dummyItem);
    setSuccessAdd(true);
    setTimeout(() => setSuccessAdd(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 font-sans">
      
      {/* Schematic canvas row (Col 1-8 left, Col 9-12 right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left side CAD blueprint area */}
        <div className="lg:col-span-8 flex flex-col gap-4 h-full">
          
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
            <div>
              <h1 className="font-headline text-2xl font-extrabold text-gray-950">
                Xerox® PrimeLink® / VersaLink®: Exploded View
              </h1>
              <p className="font-mono text-[10px] tracking-widest text-[#545f73] font-bold uppercase mt-1">
                COPIER COMPONENT ARCHITECTURE V4.2
              </p>
            </div>

            {/* Micro zoom & layers controllers */}
            <div className="flex gap-1">
              <button
                onClick={() => handleZoom('in')}
                className="p-2 border border-brand-border bg-white rounded hover:bg-brand-surface cursor-pointer text-gray-600 hover:text-primary transition-colors"
                title="Zoom Schematic In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleZoom('out')}
                className="p-2 border border-brand-border bg-white rounded hover:bg-brand-surface cursor-pointer text-gray-600 hover:text-primary transition-colors"
                title="Zoom Schematic Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveLayers(!activeLayers)}
                className={`p-2 border rounded transition-colors cursor-pointer ${
                  activeLayers 
                    ? 'border-primary bg-primary/5 text-primary' 
                    : 'border-brand-border bg-white text-gray-600 hover:text-primary'
                }`}
                title="Toggle Auxiliary CAD layer overlays"
              >
                <Layers className="w-4 h-4" />
              </button>
              <button
                onClick={() => { setScaleFactor(1); setSelectedPart(explorerParts[0]); }}
                className="p-2 border border-brand-border bg-white rounded hover:bg-brand-surface cursor-pointer text-gray-400"
                title="Reset Blueprint orientation"
              >
                <RefreshCcw className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Schematic Canvas Frame */}
          <div className="relative bg-white border border-brand-border rounded-lg overflow-hidden flex items-center justify-center min-h-[460px] md:min-h-[500px]">
            
            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-[0.035] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', strokeWidth: '1.5', backgroundSize: '24px 24px' }} />
            
            {/* Blueprint illustration container mapped with active zoom transform state */}
            <div 
              className="relative w-full h-full max-w-2xl max-h-[450px] p-6 flex items-center justify-center transition-transform duration-300"
              style={{ transform: `scale(${scaleFactor})` }}
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9EtfSaUONV-vq0bPUH9kHxoW9bbigvm5DN4sRxTNjyhIpghJGbSs2JwmatKz9swryjpBn2gi7MCummfq0aP6FP5dcszxRTHhb_-HKxzHc774pSioSzeHNKsEgBXREM_sZIvY0fvlhEnX4PqA1SAr8-mkyTjjKel4wZKbB_LJeEEmbU8yZMQTTm5ASogsHpl-hYQWRFutbAuP5D8xeCXjwK5kP_NWbqs0HFm68nEJFnsVaqBQoHPdI7X-hdknWlJeHQwBWFKlJUrUc"
                alt="PX-5000 Detailed Exploded CAD schematic"
                referrerPolicy="no-referrer"
                className="max-h-[380px] object-contain select-none pointer-events-none filter drop-shadow-md"
              />

              {activeLayers && (
                <>
                  {/* Interactive Hotspot 1: Precision Top Housing */}
                  <div className="absolute top-[32%] left-[34%] z-20">
                    <div className="absolute inset-0 -m-2 rounded-full bg-primary/20 hotspot-ring-anim border border-primary pointer-events-none" />
                    <button
                      type="button"
                      onClick={() => setSelectedPart(explorerParts[0])}
                      className={`w-4 h-4 rounded-full border-2 border-white cursor-pointer shadow-lg relative ${
                        selectedPart.id === '5590-A' ? 'bg-primary' : 'bg-gray-400'
                      }`}
                      title="Part ID: 5590-A"
                    />
                  </div>

                  {/* Interactive Hotspot 2: Extruder Block */}
                  <div className="absolute top-[38%] left-[70%] z-20">
                    <div className="absolute inset-0 -m-1.5 rounded-full bg-primary/10 hotspot-ring-anim border border-primary/25 pointer-events-none" />
                    <button
                      type="button"
                      onClick={() => setSelectedPart(explorerParts[1])}
                      className={`w-4 h-4 rounded-full border-2 border-white cursor-pointer shadow-lg relative ${
                        selectedPart.id === '2281-B' ? 'bg-primary' : 'bg-gray-400'
                      }`}
                      title="Part ID: 2281-B"
                    />
                  </div>

                  {/* Interactive Hotspot 3: Optical Laser */}
                  <div className="absolute bottom-[28%] left-[24%] z-20">
                    <div className="absolute inset-0 -m-1.5 rounded-full bg-primary/10 hotspot-ring-anim border border-primary/25 pointer-events-none" />
                    <button
                      type="button"
                      onClick={() => setSelectedPart(explorerParts[2])}
                      className={`w-4 h-4 rounded-full border-2 border-white cursor-pointer shadow-lg relative ${
                        selectedPart.id === '8830-O' ? 'bg-primary' : 'bg-gray-400'
                      }`}
                      title="Part ID: 8830-O"
                    />
                  </div>
                </>
              )}

            </div>

            {/* Technical legend overlay inside canvas container */}
            <div className="absolute bottom-4 left-4 p-2 bg-white/90 backdrop-blur-md border border-brand-border rounded flex gap-4 select-none">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="font-mono text-[9px] text-[#545f73] font-bold">SELECTED NODE</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-gray-400 shrink-0" />
                <span className="font-mono text-[9px] text-[#545f73] font-bold">AVAILABLE UNIT</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] text-gray-500 italic">SCALE: {scaleFactor.toFixed(2)}x</span>
              </div>
            </div>

          </div>

          {/* Active Maintenance disassembling protocol tracker */}
          <div className="bg-[#eceef0]/65 border border-brand-border rounded-lg p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-mono text-[10px] text-[#545f73] uppercase tracking-wider font-bold">
                ACTIVE MAINTENANCE PROTOCOL
              </span>
              <span className="font-mono text-[10px] text-primary font-bold">STEP 2 OF 5</span>
            </div>

            <div className="grid grid-cols-5 gap-1.5 h-1.5">
              <div className="bg-primary rounded-l-full" />
              <div className="bg-primary relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 animate-pulse animate-duration-1000" />
              </div>
              <div className="bg-gray-200" />
              <div className="bg-gray-200" />
              <div className="bg-gray-200 rounded-r-full" />
            </div>

            <div className="flex items-center gap-2 pt-1 font-sans text-xs">
              <span className="font-bold text-gray-700">Currently servicing:</span>
              <span className="text-primary font-mono font-bold uppercase tracking-wide">
                Side Bypass feeding assembly & Primary DADF Cores [T10]
              </span>
            </div>
          </div>

        </div>

        {/* Right side specifications details cards */}
        <aside className="lg:col-span-4 space-y-6">
          
          <section className="bg-white border border-brand-border p-6 rounded-lg flex flex-col gap-4 shadow-sm">
            
            <div className="flex justify-between items-start gap-2">
              <span className="font-mono text-[9px] text-gray-500 border border-brand-border px-2 py-0.5 rounded font-bold">
                COAX INDEX: {selectedPart.id}
              </span>
              <span className="font-mono text-[9px] bg-[#ffebe8] text-[#93000e] border border-primary/10 px-2 py-0.5 rounded font-bold uppercase tracking-widest shrink-0">
                OEM GENUINE
              </span>
            </div>

            <h2 className="font-headline text-lg font-extrabold text-gray-900 leading-tight">
              {selectedPart.name}
            </h2>

            {/* Thumbnail object container */}
            <div className="aspect-square w-full bg-brand-surface border border-brand-border flex items-center justify-center p-4 rounded relative group overflow-hidden">
              <img
                src={selectedPart.image}
                alt={selectedPart.name}
                referrerPolicy="no-referrer"
                className="max-h-48 object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-2 right-2 bg-black/5 text-[9px] font-mono px-1.5 py-0.5 rounded uppercase tracking-widest font-semibold select-none pointer-events-none">
                {selectedPart.sku}
              </div>
            </div>

            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-headline text-2xl font-extrabold text-primary">
                ${selectedPart.price.toFixed(2)}
              </span>
              <span className="font-sans text-xs text-secondary font-semibold">USD</span>
            </div>

            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              {selectedPart.description}
            </p>

            {/* Technical values specifications table */}
            <div className="space-y-1.5 border-t border-brand-border pt-4">
              <div className="flex justify-between text-xs font-sans pb-1.5 border-b border-brand-bg">
                <span className="text-secondary">Availability</span>
                <span className="text-green-700 font-bold">{selectedPart.availability}</span>
              </div>
              <div className="flex justify-between text-xs font-sans pb-1.5 border-b border-brand-bg">
                <span className="text-secondary">Built Material</span>
                <span className="text-gray-900 font-bold">{selectedPart.material}</span>
              </div>
              <div className="flex justify-between text-xs font-sans pb-1.5 border-b border-brand-bg">
                <span className="text-secondary">Static Mass</span>
                <span className="text-gray-900 font-bold">{selectedPart.weight}</span>
              </div>
              <div className="flex justify-between text-xs font-sans">
                <span className="text-secondary">Precision Tolerances</span>
                <span className="text-gray-900 font-bold">{selectedPart.tolerances}</span>
              </div>
            </div>

            {/* Direct action buttons */}
            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={handleAddPartToRepair}
                className="w-full py-3 bg-primary text-white font-sans text-xs font-bold uppercase tracking-widest rounded hover:bg-primary-hover transition-colors shadow-sm cursor-pointer"
              >
                Add to Repair Order
              </button>
              
              <button
                type="button"
                onClick={() => alert(`Service manual preloaded. Initializing file buffer...`)}
                className="w-full py-3 border border-brand-border hover:border-gray-400 text-[#545f73] font-sans text-xs font-bold rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer bg-white"
              >
                <FileText className="w-4 h-4 text-gray-500" />
                Service Manual (PDF)
              </button>
            </div>

            {/* Success Repair Add animation trigger */}
            <AnimatePresence>
              {successAdd && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-green-50 border border-green-100 p-2.5 rounded text-center"
                >
                  <p className="font-mono text-[10px] text-green-700 font-bold">
                    ✔️ Part successfully dispatched to repair queue.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </section>

          {/* Tips and recycling specifications boxes */}
          <section className="space-y-4">
            
            <div className="bg-[#ffdad6]/20 border border-primary/10 p-4 rounded-md space-y-1">
              <div className="flex items-center gap-2 text-primary font-bold">
                <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                <h4 className="font-headline text-xs font-bold">Core Safety Instruction</h4>
              </div>
              <p className="font-sans text-xs text-gray-700 leading-relaxed">
                {selectedPart.techTip}
              </p>
            </div>

            <div className="bg-brand-surface border border-brand-border p-4 rounded-md flex items-start gap-4">
              <div className="w-10 h-10 bg-white border border-brand-border flex items-center justify-center shrink-0 rounded">
                <span className="text-[#6c6c75] font-mono text-xs font-bold">%</span>
              </div>
              <div className="space-y-1">
                <h4 className="font-headline text-xs font-bold text-gray-900 uppercase tracking-wide">
                  Digitec Green Loop
                </h4>
                <p className="font-sans text-xs text-secondary leading-relaxed">
                  This core module is 100% recyclable. Pre-labeled packaging is included with every OEM shipment to return consumed fragments directly to our reprocessing labs.
                </p>
              </div>
            </div>

          </section>

        </aside>

      </div>

    </div>
  );
}
