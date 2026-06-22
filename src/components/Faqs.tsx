import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export default function Faqs() {
  const [activeIdx, setActiveIdx] = useState<number | null>(0);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const faqItems: FaqItem[] = [
    {
      category: 'Authorization & Genuine Guarantee',
      question: 'Is Digitec Distribution an authorized partner of Xerox® in Egypt?',
      answer: "Yes, Digitec is a certified Premier Elite Partner in Egypt. Every paper printer, copiers, high-yield Emulsion Aggregation (EA) toner, and replacement component we supply is directly sourced with full manufacturer warranties. We carry out installations and maintenance via certified engineers."
    },
    {
      category: 'Authorization & Genuine Guarantee',
      question: 'How do I certify that the replacement parts are 100% genuine OEM stock?',
      answer: "All official Xerox parts are delivered in factory-sealed boxes carrying high-contrast cryptographic serial holographic labels. You can inspect and verify these signatures at our Diagnostic Hub or directly within the Xerox system logs to ensure warranty protection is valid."
    },
    {
      category: 'Maintenance & SLAs',
      question: 'What are the response times under Digitec Technical Service contracts?',
      answer: "We offer tiered support levels for Egyptian corporate offices. Our Standard SLA offers response within 24 hours, while our premium Digitec Elite support packages guarantee certified on-site technical diagnostics within 4 hours in Cairo, Dokki, Giza, Heliopolis, and New Cairo."
    },
    {
      category: 'Maintenance & SLAs',
      question: 'Does your technical staff handle network driver and ConnectKey® workflow configuration?',
      answer: "Absolutely. Our certified teams do not just install hardware; we handle complete Xerox ConnectKey software setups. This includes routing secure cloud scans (directly to OneDrive, Google Drive, or local FTP servers), configuring active directory badge authentications, and setting bilingual Arabic translation scanners."
    },
    {
      category: 'Procurement & Delivery',
      question: 'How are heavy PrimeLink® production presses or AltaLink® copiers delivered and configured?',
      answer: "Heavy-duty paper printers and commercial digital presses require specialized handling. Digitec administers full end-to-end logistics: white-glove site delivery, mechanical assembly, power line calibration, color registration alignment, and certified operator training, directly on-site at your facility."
    },
    {
      category: 'Procurement & Delivery',
      question: 'Can we build custom B2B bulk contracts for ongoing toner and paper supplies?',
      answer: "Yes, we structure multi-year high-volume procurement contracts for corporate environments. By subscribing to regular fleet shipments of genuine CMYK toner cartridges and Colotech+ laser copy papers, companies can secure wholesale volume discounts of up to 22%."
    },
    {
      category: 'Diagnostic Support',
      question: 'How do I use the AI Diagnostic Hub to troubleshoot system failure alerts?',
      answer: "You can load the Technical Console and describe the problem or input the error code showing on your copiers (e.g., E-024 for fuser over-heating). The platform maps the error to internal schematic blocks and guides you through safer remote diagnostic cools or physical component inspections."
    }
  ];

  const categories = ['All', 'Authorization & Genuine Guarantee', 'Maintenance & SLAs', 'Procurement & Delivery', 'Diagnostic Support'];

  const filteredFaqs = filterCategory === 'All' 
    ? faqItems 
    : faqItems.filter(item => item.category === filterCategory);

  return (
    <div className="bg-brand-surface py-12 md:py-20 px-6">
      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* FAQs Header */}
        <div className="text-center space-y-3">
          <HelpCircle className="text-primary w-10 h-10 mx-auto" />
          <h1 className="font-headline text-3xl md:text-5xl font-black text-gray-950 tracking-tight">
            Frequently Answered Questions
          </h1>
          <p className="font-sans text-xs text-gray-500 max-w-xl mx-auto">
            Review detailed technical answers regarding official Xerox® product distributions, warranty coverage, Cairo field deployment plans, and diagnostic procedures.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const active = filterCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => { setFilterCategory(cat); setActiveIdx(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-all cursor-pointer ${
                  active 
                    ? 'bg-primary text-white font-bold shadow-sm' 
                    : 'bg-white border border-brand-border text-gray-600 hover:text-black hover:border-gray-300'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* FAQ Interactive Accordions */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, i) => {
            const isOpen = activeIdx === i;
            return (
              <div 
                key={i} 
                className="bg-white border border-brand-border rounded-xl overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(isOpen ? null : i)}
                  className="w-full p-5 flex items-center justify-between text-left gap-4 hover:bg-brand-surface/40"
                >
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-primary uppercase font-bold tracking-widest">{faq.category}</span>
                    <h3 className="font-headline text-sm font-bold text-gray-950 leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-brand-border"
                    >
                      <div className="p-5 bg-brand-bg/30 text-xs font-sans text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Prompt Card */}
        <div className="bg-white border border-brand-hover p-6 rounded-xl flex items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="font-headline text-sm font-bold text-gray-950">Still have a specific technical question?</h4>
            <p className="font-sans text-xs text-gray-500">Contact our senior system engineers directly on-site in Dokki, Cairo.</p>
          </div>
          <p className="font-mono text-xs font-bold text-primary shrink-0 select-all">+20 (10) 1888 1282</p>
        </div>

      </div>
    </div>
  );
}
