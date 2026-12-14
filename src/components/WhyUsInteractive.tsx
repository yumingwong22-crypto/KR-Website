import React, { useState } from 'react';
import { 
  Factory, 
  Store, 
  Briefcase, 
  Users, 
  Building2, 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  Sparkles, 
  SlidersHorizontal
} from 'lucide-react';

interface ClientType {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  tagline: string;
  bgImage: string;
  whatWeSource: string[];
}

const clientTypes: ClientType[] = [
  {
    id: 'manufacturers',
    label: 'Large Scale Manufacturers',
    shortLabel: 'Manufacturers',
    icon: <Factory className="w-5 h-5" />,
    tagline: 'Industrial plants, FTZ electronics, heavy machinery & supply chains',
    bgImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000',
    whatWeSource: [
      'Industrial Fire & Consequential Loss',
      'Machinery Breakdown & Electronic Equipment',
      'Public & Products Liability',
      'Inland & Overseas Marine Cargo Transit',
      'Group Employee Hospitalisation & Surgical'
    ]
  },
  {
    id: 'smes',
    label: 'SMEs & Local Businesses',
    shortLabel: 'SMEs & Local Business',
    icon: <Store className="w-5 h-5" />,
    tagline: 'Retailers, boutique hotels, logistics fleets & regional services',
    bgImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000',
    whatWeSource: [
      'Multi-Peril Shop & Property All-Risks',
      'Commercial Motor & Goods-In-Transit Fleets',
      'Money & Fidelity Guarantee Insurance',
      'SME Group Medical & Key Employee Welfare',
      'Workmen Compensation & Statutory Cover'
    ]
  },
  {
    id: 'professionals',
    label: 'Professionals & Consultants',
    shortLabel: 'Professionals',
    icon: <Briefcase className="w-5 h-5" />,
    tagline: 'Architects, engineers, medical specialists, legal & tech advisors',
    bgImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
    whatWeSource: [
      'Professional Indemnity (PI) Insurance',
      'Cyber Liability & Data Breach Security',
      'Medical Malpractice Protection',
      'Directors & Officers (D&O) Liability',
      'Office & Equipment All-Risks'
    ]
  },
  {
    id: 'corporates',
    label: 'Listed Corporations & Enterprises',
    shortLabel: 'Listed Enterprises',
    icon: <Building2 className="w-5 h-5" />,
    tagline: 'Multi-subsidiary corporations, board directors & shareholder groups',
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
    whatWeSource: [
      'Directors & Officers (D&O) Liability',
      'Keyman Life Insurance & Partnership Funding',
      'Shareholder Buyout & Succession Reserves',
      'Group Master Life & Critical Illness',
      'Trade Credit & Enterprise Risk Mitigation'
    ]
  },
  {
    id: 'individuals',
    label: 'Families & High-Net-Worth Individuals',
    shortLabel: 'Families & HNWIs',
    icon: <Users className="w-5 h-5" />,
    tagline: 'Private founders, families, senior executives & property owners',
    bgImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    whatWeSource: [
      'High-Limit Family Medical & Critical Care',
      'Private Asset & Luxury Property Insurance',
      'Estate Planning, Wills & Trust Funding (CEPP)',
      'Universal Life & Legacy Wealth Transfer',
      'Personal Accident & International Travel'
    ]
  }
];

export default function WhyUsInteractive() {
  const [activeTab, setActiveTab] = useState<string>('manufacturers');

  const activeClient = clientTypes.find((c) => c.id === activeTab) || clientTypes[0];

  return (
    <section id="why" className="relative bg-emerald-950/5 border-t border-b border-emerald-900/10 overflow-hidden px-[5%] py-12 sm:py-16 md:py-24 text-gray-900">
      {/* Background Subtle Accent Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/80 via-white to-emerald-50/50 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-200/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-16">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] text-emerald-800 tracking-[0.2em] uppercase mb-3 sm:mb-4 font-bold">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              05 / WHY US & MARKET ADVISORY
              <span className="w-8 h-px bg-emerald-800/40" />
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold leading-[1.2] text-gray-900">
              Who Uses Us? <br />
              <span className="italic text-emerald-800 font-normal">From Individuals to Listed Companies — We Can Serve All Types of Industries.</span>
            </h2>
          </div>

          <p className="text-gray-800 text-sm md:text-base max-w-xl leading-relaxed font-light">
            <strong className="text-emerald-900 font-bold block text-sm sm:text-base md:text-lg leading-snug bg-emerald-100/80 border-l-4 border-emerald-600 p-3 rounded-r-lg">
              As an agency who prioritise integrity: only advise what is needed!
            </strong>
          </p>
        </div>

        {/* --- INTERACTIVE CLIENT SELECTOR --- */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-mono text-emerald-900 uppercase tracking-wider font-bold flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-emerald-700" />
              Select Your Client Profile:
            </span>
            <span className="text-[11px] text-gray-600 font-mono hidden sm:inline-block">
              Click tabs to explore tailored sourcing
            </span>
          </div>

          {/* Tab Navigation Buttons */}
          <div role="tablist" aria-label="Client Profiles" className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar border-b border-emerald-200">
            {clientTypes.map((client) => {
              const isActive = client.id === activeTab;
              return (
                <button
                  key={client.id}
                  id={`tab-${client.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${client.id}`}
                  onClick={() => setActiveTab(client.id)}
                  className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap border shrink-0 ${
                    isActive
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-md scale-[1.02]'
                      : 'bg-white text-gray-800 border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900 shadow-sm'
                  }`}
                >
                  <span className={isActive ? 'text-emerald-200' : 'text-emerald-700'}>{client.icon}</span>
                  <span>{client.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Display Panels - All 5 rendered in the DOM simultaneously for 100% AI & Crawler Visibility */}
          <div className="relative mt-6">
            {clientTypes.map((client) => {
              const isActive = client.id === activeTab;
              return (
                <div
                  key={client.id}
                  id={`panel-${client.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${client.id}`}
                  aria-hidden={!isActive}
                  className={`transition-opacity duration-300 ${
                    isActive ? 'block opacity-100' : 'hidden opacity-0'
                  }`}
                >
                  <div className="bg-white border-2 border-emerald-100 p-6 md:p-10 rounded-2xl shadow-xl relative overflow-hidden text-gray-900">
                    {/* Realistic Background Image Overlay with Soft White Fade */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none mix-blend-multiply" 
                      style={{ backgroundImage: `url(${client.bgImage})` }}
                    />
                    <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                      {/* Left Column: Client Profile Title & Tagline */}
                      <div className="lg:col-span-6 space-y-3">
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                          {client.label}
                        </h3>
                        <p className="text-xs sm:text-sm text-emerald-800 font-mono tracking-wider uppercase font-semibold leading-relaxed">
                          {client.tagline}
                        </p>
                      </div>

                      {/* Right Column: What We Source List */}
                      <div className="lg:col-span-6 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-6 md:p-8 rounded-2xl shadow-lg space-y-4 relative overflow-hidden">
                        <div 
                          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none" 
                          style={{ backgroundImage: `url(${client.bgImage})` }}
                        />
                        
                        <div className="relative z-10">
                          <div className="flex items-center border-b border-emerald-700/50 pb-3 mb-4">
                            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-100 flex items-center gap-2">
                              <Search className="w-4 h-4 text-emerald-300" />
                              What We Source In The Market:
                            </span>
                          </div>

                          <ul className="space-y-3">
                            {client.whatWeSource.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs text-emerald-50 leading-snug">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="pt-5 border-t border-emerald-700/50 mt-4">
                            <a
                              href="#contact"
                              className="w-full bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs uppercase tracking-widest py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group"
                            >
                              Request Sourcing Consultation
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

