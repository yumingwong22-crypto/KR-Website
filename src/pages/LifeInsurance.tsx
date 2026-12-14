import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Users, Stethoscope, Building2, 
  HeartOff, Activity, Sunrise, LogOut,
  ChevronRight, ArrowLeft, ShieldCheck,
  Briefcase, GraduationCap, TrendingUp
} from 'lucide-react';

export default function LifeInsurance() {
  return (
    <div className="bg-cream min-h-screen">
      {/* PAGE HERO */}
      <section className="relative py-16 md:py-24 px-[5%] overflow-hidden min-h-[60vh] flex items-center bg-[#f0f4f8] border-b border-navy/5">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column: Copy Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/#products" className="inline-flex items-center gap-2 text-gold text-xs font-bold tracking-widest uppercase mb-8 hover:text-navy transition-colors">
                <ArrowLeft size={14} /> Back to Products
              </Link>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-[1px] bg-gold/50" />
                <span className="text-gold font-mono text-[10px] tracking-[0.2em] uppercase italic">Corporate Governance & Continuity</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy mb-6 leading-[1.1]">
                Life & Business Insurance <br />
                <span className="text-gold">Solutions</span>
              </h1>
              <h2 className="text-xl md:text-2xl text-navy/90 font-medium mb-8 max-w-2xl">
                for Malaysian Business Owners & Professionals
              </h2>
              <p className="text-lg md:text-xl text-slate leading-relaxed max-w-2xl font-light">
                Beyond protecting physical assets, Karwai Risk Consultancy PLT helps business owners and senior professionals 
                use life insurance as a powerful tool for wealth creation, business continuity, and legacy planning — 
                areas often overlooked until it's too late.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Beautiful Family Image scaled horizontally with soft fade */}
          <div className="lg:col-span-5 relative flex items-center justify-center w-full h-[320px] md:h-[400px] lg:h-[480px]">
            <motion.div 
              className="w-full h-full bg-contain bg-center bg-no-repeat opacity-95"
              style={{ 
                backgroundImage: "url('https://i.ibb.co/Ld5qVqx2/image.png')", // Direct link for the family umbrella illustration
                maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 100%)'
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.95, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>

        </div>
      </section>

      {/* SECTION 1 — Business Succession Planning */}
      <section className="px-[5%] py-24 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-8">Business Succession Planning</h2>
              <div className="w-20 h-1 bg-gold mb-8" />
              <p className="text-slate text-lg leading-relaxed mb-6">
                For family businesses, professional practices, partnerships, and sole proprietors, the question is 
                never if a transition will happen — but when.
              </p>
              <p className="text-slate text-lg leading-relaxed">
                We help you identify the gaps in your business continuity plan and establish the right 
                insurance structures to protect business value, fund succession, and create legacy wealth 
                for the next generation.
              </p>
            </div>
            <div className="grid gap-6">
              {[
                { icon: <Users size={24} />, title: "Family-owned and closely held businesses" },
                { icon: <Stethoscope size={24} />, title: "Medical and non-medical professional practices" },
                { icon: <Building2 size={24} />, title: "Sole proprietors and business partnerships" }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="bg-white p-6 rounded-xl border border-navy/5 shadow-sm flex items-center gap-6"
                >
                  <div className="w-14 h-14 rounded-lg bg-cream flex items-center justify-center text-gold shrink-0">
                    {item.icon}
                  </div>
                  <h4 className="text-navy font-bold text-lg leading-snug">{item.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Exit Clause Planning */}
      <section className="px-[5%] py-24 bg-white border-y border-navy/5">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6">Planning for Every Exit Scenario</h2>
          <p className="text-slate text-lg leading-relaxed max-w-3xl mx-auto">
            Every business owner faces an eventual exit. Most don't plan for it until a crisis forces the decision. 
            We help you prepare for all four exit triggers:
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { 
              icon: <HeartOff size={32} />, 
              title: "Sudden Death", 
              desc: "Ensuring business continuity and fair value distribution to surviving partners or family members" 
            },
            { 
              icon: <Activity size={32} />, 
              title: "Critical Illness", 
              desc: "Funding a smooth transition when a key owner can no longer contribute to the business" 
            },
            { 
              icon: <Sunrise size={32} />, 
              title: "Retirement", 
              desc: "A structured exit with wealth already created through the right insurance tools" 
            },
            { 
              icon: <LogOut size={32} />, 
              title: "Voluntary Exit", 
              desc: "Protecting all shareholders when a partner or co-owner chooses to leave" 
            }
          ].map((card, idx) => (
            <div key={idx} className="bg-cream/50 p-8 rounded-2xl border border-navy/5 hover:border-gold transition-all group h-full">
              <div className="text-gold mb-6 group-hover:scale-110 transition-transform">{card.icon}</div>
              <h3 className="text-navy font-serif font-bold text-xl mb-4 leading-tight">{card.title}</h3>
              <p className="text-slate text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3 — Keyman Insurance */}
      <section className="px-[5%] py-24 bg-cream">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-navy/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                <ShieldCheck size={200} />
              </div>
              <TrendingUp className="text-gold mb-6" size={40} />
              <h2 className="text-3xl font-serif font-bold text-navy mb-8">Keyman Insurance</h2>
              <p className="text-slate text-lg leading-relaxed mb-6">
                Your most valuable business asset is not your building or equipment — it is your key people.
              </p>
              <p className="text-slate text-lg leading-relaxed">
                Keyman insurance protects the business against the financial impact of losing a critical owner or 
                senior manager, while simultaneously creating wealth for the individual through the insurance tool. 
                We cover business owners as keyman, senior management team members, and anyone whose contribution 
                is significant to the going concern of the business.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative">
              <span className="text-gold font-mono text-[10px] tracking-widest uppercase mb-4 block">Asset Protection</span>
              <h3 className="text-4xl font-serif font-bold text-navy mb-8 leading-tight">Protecting the Engine of Your Organisation</h3>
              <div className="space-y-4">
                {["Loss of Revenue Protection", "Creditor & Banking Stability", "Replacement & Recruitment Costs", "Shareholder Stability"].map((item, i) => (
                   <div key={i} className="flex items-center gap-3">
                     <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                     <span className="text-navy font-bold text-sm uppercase tracking-wider">{item}</span>
                   </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Employee Benefits */}
      <section className="px-[5%] py-24 bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-bg-grid opacity-10" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-8 leading-tight">
              Employee Benefits & Senior Management <br />
              <span className="text-gold-light">Deferred Compensation</span>
            </h2>
            <div className="w-20 h-1 bg-gold mb-12" />
            <p className="text-white/80 text-xl leading-relaxed mb-8">
              Good corporate governance means taking care of your human assets.
            </p>
            <p className="text-white/60 text-lg leading-relaxed mb-12">
              We structure employee benefit programmes and deferred compensation plans using life insurance as 
              a wealth creation tool — providing a meaningful payout or golden handshake when a senior manager 
              retires, exits due to health reasons, or reaches an agreed milestone. This demonstrates your 
              commitment to human capital and helps attract and retain senior talent for the long-term 
              going concern of your organisation.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                <Briefcase className="text-gold mb-4" />
                <h4 className="font-bold mb-2">Golden Handshake</h4>
                <p className="text-sm text-white/40">Structured retirement and milestone exits for senior management.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                <GraduationCap className="text-gold mb-4" />
                <h4 className="font-bold mb-2">Talent Retention</h4>
                <p className="text-sm text-white/40">Incentivise loyalty through long-term wealth creation tools.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — CTA */}
      <section className="px-[5%] py-32 bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 inline-block bg-navy/5 px-6 py-2 rounded-full border border-navy/10 text-navy/70 text-xs font-bold tracking-widest uppercase">
            Let's Start a Conversation
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-8">Not Sure Where to Start?</h2>
          <p className="text-slate text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            Business succession and keyman planning are complex. Let us guide you through the process 
            with a no-obligation consultation tailored to your business structure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contact" 
              className="bg-gold text-white px-10 py-5 rounded font-bold text-sm tracking-[0.2em] uppercase hover:bg-gold-light hover:-translate-y-1 transition-all"
            >
              Request a Free Consultation
            </Link>
            <a 
              href="https://wa.me/60179835873"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-navy/10 text-navy px-10 py-5 rounded font-bold text-sm tracking-[0.2em] uppercase hover:bg-white transition-all"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
