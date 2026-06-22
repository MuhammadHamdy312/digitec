import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, Landmark, ArrowRight, ShieldCheck, Mail, ArrowUpRight } from 'lucide-react';
import { CartItem, CatalogItem } from '../types';

interface CartOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, q: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export default function CartOverlay({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartOverlayProps) {
  // Client submission form state
  const [fullName, setFullName] = useState('');
  const [facilityCode, setFacilityCode] = useState('');
  const [projectRef, setProjectRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quoteReceipt, setQuoteReceipt] = useState<string | null>(null);

  const totalPrice = cartItems.reduce((acc, current) => {
    return acc + (current.item.price * current.quantity);
  }, 0);

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const uuid = Math.floor(100000 + Math.random() * 90000);
      setQuoteReceipt(`DG-QT-${uuid}`);
    }, 1500);
  };

  const handleResetQuoteReceipt = () => {
    setQuoteReceipt(null);
    setFullName('');
    setFacilityCode('');
    setProjectRef('');
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Gray Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />

          {/* Slide-out Sidebar drawer panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-white border-l border-brand-border shadow-2xl z-50 flex flex-col justify-between"
          >
            {/* Header section panel */}
            <div className="p-5 border-b border-brand-border flex justify-between items-center bg-brand-surface">
              <div className="flex items-center gap-2">
                <ShoppingBag className="text-primary w-5 h-5" />
                <h2 className="font-headline text-base font-extrabold text-gray-950">
                  Precision Parts Quote List
                </h2>
                <span className="font-mono text-xs text-primary bg-primary/5 px-2 py-0.5 rounded-full font-bold">
                  {cartItems.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-900 transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main content body with scrolling lists */}
            <div className="flex-grow overflow-y-auto p-5 space-y-6">
              {quoteReceipt ? (
                /* Success Quote Receipt display rendering */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-10"
                >
                  <div className="w-16 h-16 bg-[#ffdad6] text-[#410002] border border-primary/20 flex items-center justify-center rounded-full mx-auto shadow-sm">
                    <ShieldCheck className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-headline text-lg font-extrabold text-gray-950">
                      Quote Generated Successfully
                    </h3>
                    <p className="font-sans text-xs text-secondary leading-relaxed">
                      A procurement invoice has been issued. Sub-fleet inventory codes checked.
                    </p>
                  </div>

                  {/* Reference ID card */}
                  <div className="bg-brand-surface border border-brand-border rounded p-4 font-mono text-xs space-y-2 text-left">
                    <div className="flex justify-between">
                      <span className="text-secondary text-[10px] font-bold">QUOTE RECORD</span>
                      <span className="text-primary font-bold">{quoteReceipt}</span>
                    </div>
                    <div className="flex justify-between border-t border-brand-bg pt-2 mt-1">
                      <span className="text-secondary text-[10px] font-bold">CLIENT NAME</span>
                      <span className="text-gray-950 font-bold uppercase">{fullName || 'ANONYMOUS LEAD'}</span>
                    </div>
                    <div className="flex justify-between border-t border-brand-bg pt-2">
                      <span className="text-secondary text-[10px] font-bold">FACILITY UNIT</span>
                      <span className="text-gray-950 font-bold uppercase">{facilityCode || 'UNASSIGNED'}</span>
                    </div>
                    <div className="flex justify-between border-t border-brand-bg pt-2">
                      <span className="text-secondary text-[10px] font-bold">SYSTEM COST</span>
                      <span className="text-gray-950 font-bold">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <p className="font-sans text-[11px] text-[#545f73] italic">
                    All prices locked for the next 30 days under OEM general schedules.
                  </p>

                  <button
                    onClick={handleResetQuoteReceipt}
                    className="w-full py-3 bg-black text-white hover:bg-black/90 font-sans text-xs font-bold uppercase tracking-widest rounded transition-all cursor-pointer shadow-sm"
                  >
                    Generate New Order
                  </button>
                </motion.div>
              ) : cartItems.length === 0 ? (
                /* Empty Cart visual layout */
                <div className="text-center py-16 space-y-4">
                  <div className="w-12 h-12 border-dashed border-2 border-gray-300 rounded mx-auto flex items-center justify-center">
                    <span className="text-gray-300 font-bold text-lg font-mono">0</span>
                  </div>
                  <div>
                    <h3 className="font-headline text-sm font-bold text-gray-800">No Parts Drafted</h3>
                    <p className="font-sans text-xs text-secondary mt-1">
                      Browse our technical parts catalog to build a procurement order summary.
                    </p>
                  </div>
                </div>
              ) : (
                /* Actual lists items rendering */
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.item.id}
                      className="flex items-center gap-4 p-3.5 border border-brand-border rounded hover:border-primary/50 transition-colors bg-white relative overflow-hidden"
                    >
                      <div className="w-12 h-12 bg-brand-surface rounded border border-brand-border p-1.5 flex items-center justify-center shrink-0">
                        <img
                          src={item.item.image}
                          alt={item.item.name}
                          referrerPolicy="no-referrer"
                          className="max-h-full object-contain"
                        />
                      </div>

                      <div className="flex-grow space-y-1">
                        <p className="font-mono text-[9px] text-[#545f73] font-semibold">SKU: {item.item.sku}</p>
                        <h4 className="font-headline text-xs font-bold text-gray-950 line-clamp-1 leading-normal">
                          {item.item.name}
                        </h4>
                        <p className="font-sans text-xs text-primary font-bold">
                          ${item.item.price.toFixed(2)}
                        </p>
                      </div>

                      <div className="flex flex-col items-end justify-between self-stretch shrink-0">
                        {/* Remove item button */}
                        <button
                          onClick={() => onRemoveItem(item.item.id)}
                          className="text-gray-400 hover:text-primary transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        {/* Quantity adjusters */}
                        <div className="flex items-center border border-brand-border rounded bg-brand-surface text-xs font-semibold overflow-hidden">
                          <button
                            onClick={() => onUpdateQuantity(item.item.id, item.quantity - 1)}
                            className="px-2 py-0.5 hover:bg-gray-200 transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-2.5 py-0.5 border-x border-brand-border bg-white font-mono text-[10px]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.item.id, item.quantity + 1)}
                            className="px-2 py-0.5 hover:bg-gray-200 transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}

                  {/* Submission form variables fields */}
                  <form onSubmit={handleSubmitQuote} className="border-t border-brand-bg pt-6 space-y-4">
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider font-bold block">
                      Procurement Information
                    </span>

                    <div className="space-y-3">
                      <div>
                        <label className="block font-sans text-[11px] text-secondary font-semibold mb-1">
                          Engineer Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Mohamed Hamdy"
                          className="w-full bg-brand-surface border border-brand-border rounded p-2 text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block font-sans text-[11px] text-secondary font-semibold mb-1">
                            Facility Unit Code
                          </label>
                          <input
                            type="text"
                            required
                            value={facilityCode}
                            onChange={(e) => setFacilityCode(e.target.value)}
                            placeholder="e.g. FAC-LON-V4"
                            className="w-full bg-brand-surface border border-brand-border rounded p-2 text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none uppercase font-mono"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-[11px] text-secondary font-semibold mb-1">
                            Project Reference
                          </label>
                          <input
                            type="text"
                            required
                            value={projectRef}
                            onChange={(e) => setProjectRef(e.target.value)}
                            placeholder="e.g. PRO-301"
                            className="w-full bg-brand-surface border border-brand-border rounded p-2 text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none uppercase font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Submit quotes trigger */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-2 py-3 bg-primary hover:bg-primary-hover text-white text-xs font-sans font-extrabold uppercase tracking-widest rounded transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      {isSubmitting ? 'Processing Quote...' : 'Submit Quote Request'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Total Footer pricing totals block panel */}
            {!quoteReceipt && cartItems.length > 0 && (
              <div className="p-5 border-t border-brand-border bg-brand-surface text-xs space-y-3.5">
                <div className="flex justify-between items-center text-sm font-sans font-semibold">
                  <span className="text-secondary font-headline">Estimated Total</span>
                  <span className="text-primary text-lg font-bold font-headline">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-secondary leading-relaxed bg-white border border-brand-border rounded p-2.5">
                  <Landmark className="text-primary w-4.5 h-4.5 shrink-0" />
                  <p>
                    Quotes generated are compiled in standard OEM templates ready for authorization sub-fleet catalogs.
                  </p>
                </div>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
