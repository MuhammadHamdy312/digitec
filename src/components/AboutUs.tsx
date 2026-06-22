import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Award, MapPin, CheckCircle, Clock } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="bg-brand-surface py-12 md:py-20 px-6">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Editorial Header Section */}
        <div className="text-center space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
            Authorized Xerox® Premier Partner
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Digitec Distribution
          </h1>
          <p className="font-sans text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            As a certified partner and service hub in Egypt, we specialize in modern office printing infrastructure, digital production presses, genuine toner distribution, and proactive SLA-guaranteed corporate maintenance.
          </p>
        </div>

        {/* Visual Callout Banner */}
        <div className="relative overflow-hidden border border-brand-border bg-white rounded-2xl p-8 md:p-12 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 z-10">
            <h2 className="font-headline text-2xl font-extrabold text-[#191c1e]">
              Empowering Egyptian Enterprise Workflows
            </h2>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              Founded in Cairo with a bold vision to eliminate hardware downtime, Digitec has grown into Egypt's direct gateway for cutting-edge Xerox® systems. We bridge the gap between premium international paper technology and localized enterprise logistics.
            </p>
            <div className="flex gap-2.5 pt-2">
              <span className="font-mono text-[9px] bg-red-50 text-primary border border-primary/20 font-bold px-2.5 py-1 rounded-md">
                ESTABLISHED 2018
              </span>
              <span className="font-mono text-[9px] bg-green-50 text-green-700 border border-green-200 font-bold px-2.5 py-1 rounded-md">
                ISO 9001 APPROVED
              </span>
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden h-48 md:h-64 bg-brand-bg flex items-center justify-center border border-brand-border/60">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuVMn0k_onXL4p5d28ulhMeb1ZGNNxdAaASsckp6YTHcEp2FPh3xVxZhtO-mYd6FT9VKyeFC05iil2ZWjmEcQbjP2eSwhk9aFAQzKS1PxpS3UPhYJkK1RY9kFZgeeiTxCzhK6gRZHbN_6jd8n0ZbbsxW5dy0DW00YJhBTF2Q9_dJ61u9M1MkOVXyK0RL7p8aOgTsWb7Y0mqWtDGHvWDEdvNya5VqPViFQcJbWMPfzqIS47nWwONlnM53unPWAAWLKrO7r2SBSPDCxl"
              alt="Digitec Service Workspace"
              referrerPolicy="no-referrer"
              className="object-cover w-full h-full opacity-90 select-none"
            />
          </div>
        </div>

        {/* Core Value Pillars */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="font-headline text-xl font-bold text-gray-950">Why Corporate Leaders Choose Digitec</h3>
            <p className="font-sans text-xs text-gray-500 mt-1">Our reputation is built on authentic imports and elite technical service.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white border border-brand-border p-5 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-primary border border-red-100">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="font-headline text-sm font-bold text-gray-900">100% Genuine Supplies</h4>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                We bypass unofficial brokers. Every toner kit, photoreceptor drum, fuser frame, and roller is direct from certified Xerox storage.
              </p>
            </div>

            <div className="bg-white border border-brand-border p-5 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700 border border-blue-100">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-headline text-sm font-bold text-gray-900">Certified Engineers</h4>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                Our technicians are trained directly by the manufacturer, holding expert certifications on VersaLink, AltaLink, and PrimeLink presses.
              </p>
            </div>

            <div className="bg-white border border-brand-border p-5 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-700 border border-green-100">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-headline text-sm font-bold text-gray-900">4-Hour On-Site SLA</h4>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                In business, printer downtime is lost revenue. Our maintenance SLAs guarantee proactive local visits within 4 hours in Cairo and Giza.
              </p>
            </div>

          </div>
        </div>

        {/* Localized Footprint Map & Contact Info Callout */}
        <div className="bg-white border border-brand-border p-8 rounded-2xl flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="w-16 h-16 shrink-0 bg-brand-bg rounded-2xl border border-brand-border flex items-center justify-center text-primary">
            <MapPin className="w-8 h-8" />
          </div>
          <div className="space-y-2 flex-grow">
            <span className="font-mono text-[10px] uppercase font-bold text-gray-400 tracking-wider">OFFICIAL PHYSICAL HEADQUARTERS</span>
            <h3 className="font-headline text-lg font-bold text-gray-950">Cairo Metropolitan Distribution Hub</h3>
            <p className="font-sans text-xs text-gray-600 leading-relaxed">
              Our central depot houses over EGP 20M of original Xerox consumables and fast-moving spare parts (drums, transfer belts, developer fluids, sensors). This allows immediate next-day delivery across Egypt.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
