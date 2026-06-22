import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle, Clock } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    category: 'General Inquiry',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        category: 'General Inquiry',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="bg-brand-surface py-12 md:py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Contact Section Header */}
        <div className="text-center space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
            Support Center & Corporate Inquiries
          </span>
          <h1 className="font-headline text-3xl md:text-5xl font-black text-gray-950 tracking-tight">
            Connect With Local Experts
          </h1>
          <p className="font-sans text-xs text-gray-500 max-w-xl mx-auto">
            Get technical consultations, price quotations on printer fleets, or locate specific replacement core units.
          </p>
        </div>

        {/* Form and Contact Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left half: Contact Details / Egyptian Locations */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white border border-brand-border p-6 rounded-xl space-y-4 shadow-sm">
              <h3 className="font-headline text-base font-extrabold text-[#191c1e] pb-1 border-b border-brand-border">
                Cairo HQ & Logistics Depot
              </h3>
              
              <div className="flex gap-3 text-xs text-gray-600">
                <MapPin className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-gray-950 font-sans">Digitec Distribution Center</p>
                  <p className="font-sans leading-relaxed">
                    Building 45, Al-Mothalath Industrial Zone, Mossadek, Dokki, Giza / Greater Cairo, Egypt
                  </p>
                </div>
              </div>

              <div className="flex gap-3 text-xs text-gray-600">
                <Phone className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-gray-950 font-sans">Enterprise Hotline</p>
                  <a href="tel:+20237611802" className="font-mono text-xs hover:text-primary transition-colors block">
                    +20 2 3761 1802
                  </a>
                  <a href="tel:+201018881282" className="font-mono text-xs hover:text-primary transition-colors block">
                    +20 10 1888 1282
                  </a>
                </div>
              </div>

              <div className="flex gap-3 text-xs text-gray-600">
                <Mail className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-gray-950 font-sans">Procurement & SLAs</p>
                  <a href="mailto:procurement@digitecdistribution.com" className="font-mono hover:text-primary transition-colors">
                    procurement@digitecdistribution.com
                  </a>
                </div>
              </div>

              <div className="flex gap-3 text-xs text-gray-600">
                <Clock className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-gray-950 font-sans">Operational Hours</p>
                  <p className="font-sans">
                    Sunday – Thursday: 09:00 AM – 06:00 PM (EET)
                  </p>
                </div>
              </div>
            </div>

            {/* Response Time SLA Commitment Card */}
            <div className="bg-[#ad0012]/[0.02] border border-primary/20 p-6 rounded-xl space-y-3">
              <h4 className="font-headline text-sm font-bold text-primary flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" />
                Digitec Guaranteed Response SLA
              </h4>
              <p className="font-sans text-[11px] text-gray-600 leading-relaxed">
                All B2B copier requests, toner replenishment contract requests, and urgent parts inquiries are routed automatically to on-duty district maintenance dispatchers. Average reply speed: under <strong>2 hours</strong> during business shifts.
              </p>
            </div>

          </div>

          {/* Right half: Interactive Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-brand-border p-6 md:p-8 rounded-2xl shadow-sm">
              <div className="mb-6 space-y-1">
                <h3 className="font-headline text-lg font-extrabold text-gray-950">Send an Authorized Inquiry</h3>
                <p className="font-sans text-xs text-gray-500">Provide your requirements or serial number to assign a representative.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Mohamed Hamdy"
                      className="w-full text-xs font-sans p-3 bg-brand-surface border border-brand-border outline-none focus:border-primary rounded-xl"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Corporate / Company Name</label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Egypt National Printing S.A.E."
                      className="w-full text-xs font-sans p-3 bg-brand-surface border border-brand-border outline-none focus:border-primary rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Business Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="procurement@enterprise.com.eg"
                      className="w-full text-xs font-sans p-3 bg-brand-surface border border-brand-border outline-none focus:border-primary rounded-xl"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Contact Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+20 10 1888 1282"
                      className="w-full text-xs font-sans p-3 bg-brand-surface border border-brand-border outline-none focus:border-primary rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Inquiry Category</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="w-full text-xs font-sans p-3 bg-brand-surface border border-brand-border outline-none focus:border-primary rounded-xl"
                  >
                    <option>Xerox Copier/Printer Fleet Purchase</option>
                    <option>On-Site Service Maintenance Plan (SLA)</option>
                    <option>Original High-Yield Toner Supply Contracts</option>
                    <option>Authorized Spare Parts Procurement</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Message Details</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your volume throughput requirements, system model configuration guidelines (A4, A3, booklets), or requested spare part SKUs..."
                    className="w-full text-xs font-sans p-3 bg-brand-surface border border-brand-border outline-none focus:border-primary rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-xs font-mono font-bold tracking-widest uppercase p-4 bg-[#ad0012] text-white hover:bg-black rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                >
                  {isSubmitting ? (
                    'Transmitting Inquiry data...'
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Transmit Request Form
                    </>
                  )}
                </button>
              </form>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 bg-[#dcfce7] border border-[#bbf7d0] text-[#166534] p-4 rounded-xl flex items-center gap-3.5"
                  >
                    <CheckCircle className="w-5 h-5 text-green-700 shrink-0" />
                    <div className="text-xs">
                      <p className="font-bold">Message Logged Successfully!</p>
                      <p className="opacity-90 mt-0.5">
                        Our regional Giza/Cairo office has assigned reference ID <strong>#DG-2026-XQ4</strong> to your procurement inquiry. An on-duty print consultant will call your cellphone shortly.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
