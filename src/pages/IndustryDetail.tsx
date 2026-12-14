import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, ChevronRight, Building2, 
  ShieldCheck, AlertTriangle, CheckCircle2 
} from 'lucide-react';
import { industries } from '../data/industries';
import { LogoMark } from '../components/BrandLogo';

export default function IndustryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const industry = industries.find(i => i.slug === slug);

  if (!industry) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-serif font-bold text-navy mb-4">Industry Not Found</h1>
        <Link to="/" className="text-gold font-bold flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero Header */}
      <section className="bg-navy py-20 px-[5%] relative overflow-hidden">
        <div className="absolute inset-0 hero-bg-grid opacity-20" />
        <div className="relative z-10 max-w-4xl">
          <Link to="/#industries" className="inline-flex items-center gap-2 text-gold-light text-xs font-bold tracking-widest uppercase mb-8 hover:text-white transition-colors">
            <ArrowLeft size={14} /> Back to Industries
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center text-gold">
              {industry.icon}
            </div>
            <span className="text-gold-light font-mono text-xs tracking-widest uppercase">Industry Sector</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            {industry.title}
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
            {industry.desc}
          </p>
        </div>
      </section>

      <div className="px-[5%] py-20 grid lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-16">
          {/* Risk Profile */}
          <section className="bg-white p-10 rounded-xl border border-navy/5 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-navy mb-6 flex items-center gap-3">
              <AlertTriangle className="text-gold" size={24} />
              Risk Profile
            </h2>
            <p className="text-slate text-lg leading-relaxed">
              {industry.riskProfile}
            </p>
          </section>

          {/* Recommended Covers */}
          <section>
            <h2 className="text-2xl font-serif font-bold text-navy mb-8 flex items-center gap-3">
              <CheckCircle2 className="text-gold" size={24} />
              Recommended Covers
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {industry.recommendedCovers.map((cover, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg border border-navy/5 flex items-center justify-between group hover:border-gold transition-colors">
                  <span className="text-navy font-bold text-sm tracking-tight">{cover}</span>
                  <ChevronRight className="text-gold-light group-hover:text-gold transition-colors" size={16} />
                </div>
              ))}
            </div>
          </section>

          {/* Why Karwai */}
          <section className="bg-navy p-10 rounded-xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <ShieldCheck size={120} />
            </div>
            <div className="relative z-10">
              <span className="text-gold font-mono text-[10px] tracking-widest uppercase mb-4 block">Why Karwai for {industry.title}</span>
              <h2 className="text-2xl font-serif font-bold mb-6">Expertise that matters.</h2>
              <p className="text-white/70 leading-relaxed text-lg">
                {industry.whyKarwai}
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gold p-12 rounded-xl text-white text-center">
            <h2 className="text-3xl font-serif font-bold mb-4">Ready to secure your {industry.title} business?</h2>
            <p className="text-navy/70 mb-8 max-w-xl mx-auto">
              If you are in {industry.title}, here is the risk profile, the recommended covers, and why Karwai is the right partner.
            </p>
            <Link to="/#contact" className="inline-block bg-navy text-white px-10 py-4 rounded font-bold text-xs tracking-widest uppercase hover:bg-navy-mid transition-all">
              Request a Tailored Program
            </Link>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="bg-white p-8 rounded-xl border border-navy/5 shadow-lg sticky top-28">
            <h3 className="text-xl font-serif font-bold text-navy mb-6">Industry Specialist</h3>
            <p className="text-slate text-sm mb-8 leading-relaxed">
              Our industry specialists have hands-on experience in the {industry.title} sector. We don't just sell insurance; we understand your business.
            </p>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center p-2.5">
                <LogoMark variant="dark" className="w-full h-full" />
              </div>
              <div>
                <div className="text-sm font-bold text-navy">Karwai Risk Consultancy PLT</div>
                <div className="text-[11px] text-slate uppercase tracking-widest">Industry Lead</div>
              </div>
            </div>
            <Link to="/#contact" className="block w-full bg-gold text-white text-center py-4 rounded font-bold text-xs tracking-widest uppercase hover:bg-gold-light transition-all mb-4">
              Speak to a Specialist
            </Link>
          </div>
        </aside>
      </div>

      {/* Related Industries */}
      <section className="px-[5%] py-24 bg-white border-t border-navy/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-navy mb-12">Explore Other Industries</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {industries
              .filter(i => i.slug !== slug)
              .slice(0, 3)
              .map(related => (
                <Link 
                  key={related.id} 
                  to={`/industry/${related.slug}`}
                  className="group bg-cream p-8 rounded-xl border border-navy/5 hover:border-gold transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-white transition-colors">
                    {related.icon}
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-2">{related.title}</h3>
                  <p className="text-sm text-slate line-clamp-2 mb-4">{related.desc}</p>
                  <span className="text-xs font-bold text-gold uppercase tracking-widest flex items-center gap-2">
                    View Sector <ChevronRight size={14} />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
