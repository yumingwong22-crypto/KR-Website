import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ShieldCheck, 
  Compass, 
  Award, 
  ArrowRight, 
  ChevronDown, 
  CheckCircle2, 
  Phone,
  Building2,
  Lock,
  Mountain,
  Sparkles
} from 'lucide-react';

import aerialForestImg from '../assets/images/aerial_forest_highway_1785134709422.jpg';
import oceanCargoShipImg from '../assets/images/ocean_cargo_ship_1785139818997.jpg';
import scenicCliffImg from '../assets/images/scenic_cliff_overlook_1785135216342.jpg';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollytellingHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  
  // Photorealistic Fullbleed Layer Refs
  const aerialLayerRef = useRef<HTMLDivElement>(null);
  const groundLayerRef = useRef<HTMLDivElement>(null);
  const cliffLayerRef = useRef<HTMLDivElement>(null);
  const sunflareRef = useRef<HTMLDivElement>(null);

  // Content panel refs
  const panel1Ref = useRef<HTMLDivElement>(null);
  const panel2Ref = useRef<HTMLDivElement>(null);
  const panel4Ref = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'instant' });
      window.history.pushState(null, '', `/#${targetId}`);
    }
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    const ctx = gsap.context(() => {
      if (!containerRef.current) return;

      // Master Timeline linked to scroll for 100% smooth scrub control
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=380%', // Smooth pin distance for story progression
          pin: true,
          scrub: 0.8, // Fluid scrub response
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.3) setActiveStep(0);
            else if (p < 0.65) setActiveStep(1);
            else setActiveStep(2);
          }
        }
      });

      // ==========================================
      // PHASE 1: AERIAL OVERLOOK & DESCENDING ONTO HIGHWAY
      // ==========================================
      // 1. Initial Hero Text Fades Out & Moves Up
      tl.to(heroTextRef.current, {
        opacity: 0,
        y: -70,
        scale: 1.05,
        duration: 1.2,
        ease: 'power1.out'
      }, 0);

      // 2. High Aerial Drone Layer Zooms in down towards the straight highway center
      tl.to(aerialLayerRef.current, {
        scale: 2.2,
        y: '12%',
        filter: 'brightness(1.1)',
        duration: 2.5,
        ease: 'power1.inOut'
      }, 0);

      // 3. Ground Level Straight Highway Fades in & scales seamlessly
      tl.fromTo(groundLayerRef.current,
        { opacity: 0, scale: 1.15 },
        { opacity: 1, scale: 1.0, duration: 1.4, ease: 'power1.inOut' },
        1.2
      );

      // ==========================================
      // PHASE 2: STRAIGHT FORWARD DRIVE ALONG HIGHWAY
      // ==========================================
      // Smooth continuous forward movement down one straight line
      tl.to(groundLayerRef.current, {
        scale: 1.35,
        y: '-4%',
        duration: 5.2,
        ease: 'none'
      }, 2.6);

      // Left Panel 01 - Fade & Slide In
      tl.fromTo(panel1Ref.current, 
        { opacity: 0, x: -60, scale: 0.95 },
        { opacity: 1, x: 0, scale: 1, duration: 1.0, ease: 'power2.out' },
        2.8
      );
      // Hold Panel 01
      tl.to(panel1Ref.current, { opacity: 1, duration: 1.2 }, 3.8);
      // Fade Panel 01 Out
      tl.to(panel1Ref.current, 
        { opacity: 0, x: -40, scale: 0.95, duration: 0.8, ease: 'power2.in' },
        5.0
      );

      // Left Panel 02 - Fade & Slide In
      tl.fromTo(panel2Ref.current,
        { opacity: 0, x: -60, scale: 0.95 },
        { opacity: 1, x: 0, scale: 1, duration: 1.0, ease: 'power2.out' },
        5.4
      );
      // Hold Panel 02
      tl.to(panel2Ref.current, { opacity: 1, duration: 1.2 }, 6.4);
      // Fade Panel 02 Out
      tl.to(panel2Ref.current,
        { opacity: 0, x: -40, scale: 0.95, duration: 0.8, ease: 'power2.in' },
        7.6
      );

      // ==========================================
      // PHASE 3: EMERGE AT MOUNTAIN CLIFF OVERLOOK
      // ==========================================
      // The highway opens up to a dramatic, breathtaking cliff overlook
      tl.fromTo(cliffLayerRef.current,
        { opacity: 0, scale: 1.2, y: '5%' },
        { opacity: 1, scale: 1.0, y: '0%', duration: 2.0, ease: 'power2.inOut' },
        7.8
      );

      // Warm sun flare illuminates over the mountain valley
      tl.to(sunflareRef.current, {
        opacity: 0.85,
        scale: 1.3,
        duration: 2.0,
        ease: 'power2.out'
      }, 8.2);

      // Final Summit Panel 04 (Right Side over the Cliff Overlook View)
      tl.fromTo(panel4Ref.current,
        { opacity: 0, x: 60, scale: 0.95 },
        { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'power2.out' },
        8.8
      );
      // Keep Panel 04 pinned until end of hero scroll
      tl.to(panel4Ref.current, { opacity: 1, duration: 2.0 }, 10.0);

    }, containerRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-screen overflow-hidden bg-[#06140d] text-white font-sans selection:bg-gold selection:text-navy"
    >
      {/* 1. PHOTOREALISTIC AERIAL DRONE LAYER (Fullbleed 100vw x 100vh) */}
      <div 
        ref={aerialLayerRef}
        className="absolute inset-0 z-0 origin-center bg-cover bg-center bg-no-repeat will-change-transform"
        style={{ 
          backgroundImage: `url(${aerialForestImg})`,
          transformOrigin: '50% 60%' 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#06140d]/40 via-transparent to-[#06140d]/70" />
      </div>

      {/* 2. PHOTOREALISTIC OCEAN CARGO SHIP LAYER (Fullbleed 100vw x 100vh) */}
      <div 
        ref={groundLayerRef}
        className="absolute inset-0 z-1 origin-center bg-cover bg-center bg-no-repeat opacity-0 will-change-transform"
        style={{ 
          backgroundImage: `url(${oceanCargoShipImg})`,
          transformOrigin: '50% 50%' 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#06140d]/80 via-transparent to-[#06140d]/30" />
      </div>

      {/* 3. PHOTOREALISTIC CLIFF OVERLOOK LAYER (Road ends at dramatic mountain summit) */}
      <div 
        ref={cliffLayerRef}
        className="absolute inset-0 z-2 origin-center bg-cover bg-center bg-no-repeat opacity-0 will-change-transform"
        style={{ 
          backgroundImage: `url(${scenicCliffImg})`,
          transformOrigin: '50% 50%' 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#06140d]/90 via-transparent to-[#06140d]/20" />
      </div>

      {/* 4. ATMOSPHERIC SUNFLARE LIGHTING */}
      <div 
        ref={sunflareRef}
        className="absolute -top-10 -right-10 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(212,175,55,0.4)_0%,rgba(30,70,50,0.15)_45%,transparent_70%)] z-3 pointer-events-none opacity-0 transition-opacity"
      />

      {/* Edge Vignette Gradients */}
      <div className="absolute inset-x-0 top-0 h-28 z-3 pointer-events-none bg-gradient-to-b from-[#06140d]/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 z-3 pointer-events-none bg-gradient-to-t from-[#06140d]/95 to-transparent" />

      {/* 5. CONTENT LAYER: Interactive Floating Information Cards & Hero Title */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col justify-between py-6 sm:py-8 pointer-events-none">
        
        {/* Top Header Bar */}

        {/* --- INITIAL HERO OVERLAY (Centered Title) --- */}
        <div 
          ref={heroTextRef}
          className="my-auto text-center max-w-4xl mx-auto pointer-events-auto flex flex-col items-center justify-center pt-2 sm:pt-4 px-2 sm:px-4"
        >
          <div className="inline-flex items-center gap-1.5 sm:gap-2 text-gold font-mono text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-4 sm:mb-6 bg-[#06140d]/90 backdrop-blur-xl px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-gold/30 shadow-lg">
            <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold shrink-0" />
            <span>Trusted Corporate & Personal Risk Advisory</span>
          </div>

          <h1 className="font-serif text-lg sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.35] text-white tracking-tight mb-6 sm:mb-8 drop-shadow-2xl">
            Karwai Risks is a Penang-based general insurance agency providing fire, liability, and employee benefits coverage for <span className="italic text-gold">SMEs and manufacturers across Malaysia</span>.
          </h1>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a 
              href="#contact" 
              onClick={(e) => handleJump(e, 'contact')}
              className="w-full sm:w-auto bg-gold text-white font-bold text-[11px] sm:text-xs tracking-widest uppercase px-6 sm:px-8 py-3.5 sm:py-4 rounded-full hover:bg-gold-light transition-all shadow-2xl hover:shadow-gold/30 flex items-center justify-center gap-2 group"
            >
              Consult An Advisor
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a 
              href="#about" 
              onClick={(e) => handleJump(e, 'about')}
              className="w-full sm:w-auto bg-[#06140d]/80 backdrop-blur-xl text-white border border-white/30 font-medium text-[11px] sm:text-xs tracking-widest uppercase px-6 sm:px-7 py-3.5 sm:py-4 rounded-full hover:border-gold hover:text-gold transition-all shadow-lg text-center"
            >
              Why Karwai Risks
            </a>
          </div>

          {/* Scroll Prompt */}
          <div className="mt-6 sm:mt-10 flex flex-col items-center gap-1.5 sm:gap-2 text-gold/90 text-[10px] sm:text-xs font-mono tracking-widest uppercase animate-bounce">
            <span>Scroll To Descend & Drive Down Highway</span>
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
          </div>
        </div>

        {/* --- FLOATING INFORMATION CARDS ALONG THE JOURNEY --- */}
        
        {/* Panel 1 (Left Side - Foundation) */}
        <div 
          ref={panel1Ref}
          className="absolute top-1/2 -translate-y-1/2 left-3 right-3 md:left-12 md:right-auto max-w-md mx-auto w-auto md:w-full pointer-events-auto opacity-0 max-h-[82vh] overflow-y-auto"
        >
          <div className="bg-[#06140d]/95 backdrop-blur-2xl border border-gold/40 p-5 sm:p-7 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <span className="font-mono text-[9px] sm:text-[10px] text-gold tracking-[0.2em] uppercase bg-gold/15 px-2.5 py-1 rounded-full border border-gold/30 font-bold">
                01 / OUR STORY
              </span>
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
              Independent Risk Advisory
            </h3>

            <p className="text-xs text-gold font-serif italic font-medium mb-2 sm:mb-3 border-l-2 border-gold pl-2.5 py-0.5">
              "We structure your protection correctly—never selling you things you don't need."
            </p>

            <p className="text-xs sm:text-sm text-emerald-100/85 font-light leading-relaxed mb-4 sm:mb-6">
              Founded in Penang and operating throughout Malaysia, we have grown to be appointed across multiple leading insurers. Built on integrity and accountability, we bring tailored clarity and protection to Families, SMEs, and Listed Corporations.
            </p>

            <div className="pt-3 sm:pt-4 border-t border-emerald-800/50 flex items-center justify-between text-[11px] sm:text-xs text-emerald-200/90 font-mono">
              <span className="flex items-center gap-1.5 sm:gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold shrink-0" />
                2,500+ Clients
              </span>
              <span className="text-gold font-bold">Est. 1997</span>
            </div>
          </div>
        </div>

        {/* Panel 2 (Left Side - Founder Qualifications & Licenses) */}
        <div 
          ref={panel2Ref}
          className="absolute top-1/2 -translate-y-1/2 left-3 right-3 md:left-12 md:right-auto max-w-md mx-auto w-auto md:w-full pointer-events-auto opacity-0 max-h-[82vh] overflow-y-auto"
        >
          <div className="bg-[#06140d]/95 backdrop-blur-2xl border border-gold/40 p-5 sm:p-7 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/15 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <span className="font-mono text-[9px] sm:text-[10px] text-gold tracking-[0.2em] uppercase bg-gold/15 px-2.5 py-1 rounded-full border border-gold/30 font-bold">
                02 / FOUNDER QUALIFICATIONS
              </span>
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 leading-tight">
              Licenses & Credentials
            </h3>

            <p className="text-xs text-gold font-medium mb-3 sm:mb-4">
              Held by our founder, <span className="font-bold underline decoration-gold/50">Karwai</span>
            </p>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5 mb-4 sm:mb-5 text-xs">
              <div className="bg-emerald-950/60 border border-emerald-800/60 p-2 sm:p-2.5 rounded-lg">
                <span className="inline-block bg-gold text-white text-[8.5px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded uppercase mb-1">CIMA</span>
                <p className="text-white font-medium text-[10px] sm:text-[11px] leading-tight">Management Accounting</p>
                <p className="text-[9px] sm:text-[10px] text-emerald-200/60 mt-0.5">Corporate Finance</p>
              </div>

              <div className="bg-emerald-950/60 border border-emerald-800/60 p-2 sm:p-2.5 rounded-lg">
                <span className="inline-block bg-gold text-white text-[8.5px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded uppercase mb-1">ChFC</span>
                <p className="text-white font-medium text-[10px] sm:text-[11px] leading-tight">Financial Advisory</p>
                <p className="text-[9px] sm:text-[10px] text-emerald-200/60 mt-0.5">Insurance & Planning</p>
              </div>

              <div className="bg-emerald-950/60 border border-emerald-800/60 p-2 sm:p-2.5 rounded-lg">
                <span className="inline-block bg-gold text-white text-[8.5px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded uppercase mb-1">RFP</span>
                <p className="text-white font-medium text-[10px] sm:text-[11px] leading-tight">Financial Planning</p>
                <p className="text-[9px] sm:text-[10px] text-emerald-200/60 mt-0.5">Wealth & Risk Mgmt</p>
              </div>

              <div className="bg-emerald-950/60 border border-emerald-800/60 p-2 sm:p-2.5 rounded-lg">
                <span className="inline-block bg-gold text-white text-[8.5px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded uppercase mb-1">CEPP</span>
                <p className="text-white font-medium text-[10px] sm:text-[11px] leading-tight">Estate Planning</p>
                <p className="text-[9px] sm:text-[10px] text-emerald-200/60 mt-0.5">Wills & Trusts</p>
              </div>
            </div>

            <div className="pt-3 border-t border-emerald-800/50 flex items-center justify-between text-[11px] sm:text-xs text-emerald-200/90 font-mono">
              <span className="flex items-center gap-1.5 text-[10px] sm:text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
                Licensed & Certified
              </span>
              <span className="text-gold font-bold text-[10px] sm:text-[11px]">27+ Yrs Expertise</span>
            </div>
          </div>
        </div>

        {/* Panel 4 (Right Side at Cliff Overlook Peak) */}
        <div 
          ref={panel4Ref}
          className="absolute top-1/2 -translate-y-1/2 left-3 right-3 md:left-auto md:right-12 max-w-md mx-auto w-auto md:w-full pointer-events-auto opacity-0 max-h-[82vh] overflow-y-auto"
        >
          <div className="bg-[#06140d]/95 backdrop-blur-2xl border-2 border-gold/60 p-5 sm:p-7 md:p-9 rounded-2xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gold/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <span className="font-mono text-[9px] sm:text-[10px] text-gold tracking-[0.2em] uppercase bg-gold/20 px-2.5 py-1 rounded-full border border-gold/40 font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                03 / CLAIMS ADVOCACY
              </span>
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
              Dedicated Claims Advocacy
            </h3>

            <p className="text-xs text-gold font-medium mb-3 sm:mb-4">
              End-to-End Support & Workflow Expertise
            </p>

            <p className="text-xs sm:text-sm text-emerald-100/90 font-light leading-relaxed mb-4 sm:mb-6">
              Unlike standard agencies that leave you to deal with insurance companies alone, our experienced team manages and follows up on your claims every step of the way. Our experience with insurer workflows ensures smooth processing and significantly better outcomes for your business when it matters most.
            </p>

            <div className="space-y-3 pt-2">
              <a 
                href="#contact" 
                onClick={(e) => handleJump(e, 'contact')}
                className="w-full bg-gold hover:bg-gold-light text-white font-bold text-xs tracking-widest uppercase py-3.5 px-6 rounded-lg transition-all shadow-xl flex items-center justify-center gap-2 group"
              >
                <Phone className="w-4 h-4 text-navy" />
                Speak With An Advisor
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="w-full flex justify-between items-center pt-4 border-t border-emerald-900/40 text-[10px] font-mono text-emerald-300/70 uppercase tracking-widest pointer-events-auto">
          <span>Karwai Risk Consultancy PLT</span>
          
          {/* Scroll Journey Steps Indicator */}
          <div className="hidden sm:flex items-center gap-3 bg-[#06140d]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-gold/30">
            {[
              { id: 0, label: '01 Overview' },
              { id: 1, label: '02 Credentials' },
              { id: 2, label: '03 Claims Advocacy' },
            ].map((step) => (
              <div 
                key={step.id} 
                className={`flex items-center gap-1.5 transition-all duration-300 ${
                  activeStep === step.id ? 'text-gold font-bold scale-105' : 'text-emerald-100/40'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${
                  activeStep === step.id ? 'bg-gold animate-pulse' : 'bg-emerald-800'
                }`} />
                <span>{step.label}</span>
              </div>
            ))}
          </div>

          <span className="text-gold font-bold">Serving the Malaysian Market</span>
        </div>

      </div>
    </div>
  );
}
