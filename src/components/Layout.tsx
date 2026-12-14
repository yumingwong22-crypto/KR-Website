import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Phone, Mail, MessageSquare, MapPin, Clock, ChevronRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { LocalBusinessSchema } from './SchemaMarkup';
import SearchModal from './SearchModal';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent || navigator.platform));
    }

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K to toggle search
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)
      ) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleHashNav = (path: string, e?: React.MouseEvent) => {
    if (path.startsWith('/#')) {
      const targetId = path.substring(2);
      if (location.pathname === '/') {
        if (e) e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY - 70;
          window.scrollTo({ top, behavior: 'instant' });
          window.history.pushState(null, '', `/#${targetId}`);
          setActiveSection(targetId);
        }
      }
    }
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: 'instant' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      const sections = ['home', 'about', 'products', 'industries', 'why', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const navItems = [
    { name: 'About', path: '/#about' },
    { name: 'Products', path: '/#products' },
    { name: 'Life & Business', path: '/life-insurance' },
    { name: 'Why Us', path: '/#why' },
    { name: 'Knowledge Hub', path: '/knowledge' },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Site-wide JSON-LD Structured Data */}
      <LocalBusinessSchema />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] h-[72px] bg-navy/97 backdrop-blur-xl border-b border-gold/20">
        <Link to="/" className="flex items-center no-underline group scale-90 md:scale-100 origin-left">
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop Links & Actions */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          <ul className="flex items-center gap-5 lg:gap-6 list-none m-0 p-0">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link 
                  to={item.path}
                  onClick={(e) => handleHashNav(item.path, e)}
                  className={`text-[12.5px] font-medium tracking-wide transition-colors capitalize ${
                    (item.path.startsWith('/#') && activeSection === item.path.substring(2)) || 
                    (location.pathname === item.path) 
                    ? 'text-gold-light' : 'text-white/75 hover:text-gold-light'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Search Trigger Button */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/40 text-white/70 hover:text-white text-[12px] font-medium transition-all group"
            aria-label="Search insurance products and articles"
          >
            <Search size={14} className="text-gold group-hover:scale-110 transition-transform flex-shrink-0" />
            <span className="hidden xl:inline text-white/60 group-hover:text-white/90">Search...</span>
            <kbd className="inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white/10 rounded border border-white/15 text-white/60 group-hover:text-white/90">
              {isMac ? '⌘K' : 'Ctrl+K'}
            </kbd>
          </button>

          <Link 
            to="/#contact" 
            onClick={(e) => handleHashNav('/#contact', e)}
            className="bg-gold text-navy px-4 py-1.5 rounded font-semibold text-[12.5px] hover:bg-gold-light transition-colors whitespace-nowrap"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex md:hidden items-center gap-1 sm:gap-2">
          <button 
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-white/80 hover:text-gold transition-colors flex items-center justify-center rounded-lg hover:bg-white/5"
            aria-label="Search insurance products and articles"
          >
            <Search size={19} className="text-gold" />
          </button>
          
          <button 
            type="button"
            className="text-white p-2 flex items-center justify-center rounded-lg hover:bg-white/5" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-navy pt-24 px-6 md:hidden overflow-y-auto pb-12"
          >
            {/* Quick Search In Mobile Drawer */}
            <div className="mb-6">
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="w-full flex items-center justify-between px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/80 hover:text-white hover:border-gold/40 text-sm transition-all"
              >
                <div className="flex items-center gap-3">
                  <Search size={17} className="text-gold" />
                  <span className="text-white/60">Search products & articles...</span>
                </div>
                <kbd className="px-2 py-0.5 text-[11px] font-mono bg-white/10 rounded border border-white/15 text-gold-light">
                  Find
                </kbd>
              </button>
            </div>

            <ul className="flex flex-col gap-5 list-none m-0 p-0">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path}
                    onClick={(e) => {
                      setIsMenuOpen(false);
                      handleHashNav(item.path, e);
                    }}
                    className={`text-lg transition-colors capitalize ${
                      (item.path.startsWith('/#') && activeSection === item.path.substring(2)) || 
                      (location.pathname === item.path) 
                      ? 'text-gold-light' : 'text-white/75 hover:text-gold-light'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link 
                  to="/#contact" 
                  onClick={(e) => {
                    setIsMenuOpen(false);
                    handleHashNav('/#contact', e);
                  }}
                  className="inline-block w-full text-center bg-gold text-navy px-5 py-3.5 rounded-lg font-bold text-sm tracking-wide"
                >
                  Get a Quote
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Search Modal */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />

      <main className="pt-[72px]">
        {children}
      </main>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/60179835873" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-[60] bg-[#25D366] text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold text-xs sm:text-sm whitespace-nowrap">
          WhatsApp Kami
        </span>
      </a>

      {/* Footer */}
      <footer className="bg-[#080F1E] px-[5%] pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-white/5">
          <div>
            <div className="flex items-center mb-6">
              <BrandLogo variant="light" />
            </div>
            <p className="text-[13.5px] text-white/40 leading-relaxed max-w-[280px]">
              Serving businesses and individuals across Penang and Malaysia for over 27 years.
            </p>
            <p className="text-[11px] text-white/20 mt-4 leading-relaxed font-mono">
              Appointed Agent: GEGM · MSIG · Generali · CHUBB · Etiqa · HLA · HLMT<br />
              Penang Island, Pulau Pinang, Malaysia
            </p>
          </div>

          <div>
            <h5 className="text-[11px] text-white/35 tracking-[0.14em] uppercase font-mono mb-5">Insurance</h5>
            <ul className="space-y-2.5">
              <li><Link to="/life-insurance" className="text-gold-light hover:text-white text-[13.5px] transition-colors font-bold uppercase tracking-widest">Life & Business Insurance</Link></li>
              {['Professional Indemnity', 'Financial Lines', 'Casualty Lines', 'Commercial Fire', 'Motor Insurance', 'Marine Classes', 'Accident & Health', 'Construction & Engineering', 'Employees Benefits', 'Trade Credit', 'Cyber Security', 'Parametric Weather'].map(link => (
                <li key={link}><Link to="/#products" className="text-white/45 hover:text-gold-light text-[13.5px] transition-colors">{link}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] text-white/35 tracking-[0.14em] uppercase font-mono mb-5">Resources</h5>
            <ul className="space-y-2.5">
              {[
                { name: 'Expert Insights', path: '/insights' },
                { name: 'Guides & Claims', path: '/guides' },
                { name: 'Risk Management', path: '/knowledge' }
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/45 hover:text-gold-light text-[13.5px] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] text-white/35 tracking-[0.14em] uppercase font-mono mb-5">Contact</h5>
            <ul className="space-y-2.5">
              <li><a href="tel:+60179835873" className="text-white/45 hover:text-gold-light text-[13.5px] transition-colors">+6017-983 5873</a></li>
              <li><a href="mailto:karwairisks@gmail.com" className="text-white/45 hover:text-gold-light text-[13.5px] transition-colors">karwairisks@gmail.com</a></li>
              <li><a href="mailto:yuming@wkwconsultancy.com" className="text-white/45 hover:text-gold-light text-[13.5px] transition-colors">yuming@wkwconsultancy.com</a></li>
              <li><a href="https://wa.me/60179835873" target="_blank" rel="noopener noreferrer" className="text-white/45 hover:text-gold-light text-[13.5px] transition-colors">WhatsApp Us</a></li>
              <li className="pt-4"><a href="/#contact" className="text-gold-light hover:text-white text-[13.5px] transition-colors flex items-center gap-1.5">Get a Free Quote <ChevronRight className="w-4 h-4" /></a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-[10px] text-white/20 leading-relaxed max-w-4xl italic">
            Regulatory Disclosure: Karwai Risk Management is a licensed insurance agent appointed with GEGM, MSIG, Generali, CHUBB, Etiqa, HLA, and HLMT. We act as independent insurance advisors to provide the most suitable market solutions.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-7 gap-4">
          <p className="text-xs text-white/20">© 2026 Karwai Risk Management. All rights reserved. · <Link to="/privacy-policy" className="hover:text-white/40 transition-colors">Privacy Policy</Link></p>
          <div className="flex gap-4">
            <span className="text-[10px] text-white/20 px-3 py-1 rounded-full border border-white/10 tracking-widest">Est. 1997</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
