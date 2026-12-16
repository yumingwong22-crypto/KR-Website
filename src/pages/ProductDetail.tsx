import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  CheckCircle2, AlertTriangle, HelpCircle, 
  ChevronRight, ArrowLeft, ShieldCheck, ClipboardList, Clock 
} from 'lucide-react';
import { products } from '../data/products';
import { FAQPageSchema } from '../components/SchemaMarkup';
import { quoteRequirements, QUOTE_TURNAROUND } from '../data/quoteRequirements';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find(p => p.slug === slug);
  const quoteInfo = slug ? quoteRequirements[slug] : undefined;

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-serif font-bold text-navy mb-4">Product Not Found</h1>
        <Link to="/" className="text-gold font-bold flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen">
      {/* FAQ Schema Markup for Search Engines */}
      {product.faqs && product.faqs.length > 0 && (
        <FAQPageSchema faqs={product.faqs} />
      )}
      {/* Hero Header */}
      <section className="bg-navy py-20 px-[5%] relative overflow-hidden">
        <div className="absolute inset-0 hero-bg-grid opacity-20" />
        <div className="relative z-10 max-w-4xl">
          <Link to="/#products" className="inline-flex items-center gap-2 text-gold-light text-xs font-bold tracking-widest uppercase mb-8 hover:text-white transition-colors">
            <ArrowLeft size={14} /> Back to Products
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center text-gold">
              {product.icon}
            </div>
            <span className="text-gold-light font-mono text-xs tracking-widest uppercase">{product.category}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            {product.title}
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
            {product.desc}
          </p>
        </div>
      </section>

      <div className="px-[5%] py-20 grid lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-16">
          {/* Explanation */}
          <section>
            <h2 className="text-2xl font-serif font-bold text-navy mb-6">Overview</h2>
            <p className="text-slate text-lg leading-relaxed">
              {product.explanation}
            </p>
          </section>

          {/* Who Needs It */}
          <section className="bg-white p-10 rounded-xl border border-navy/5 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-navy mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold text-sm font-sans">1</span>
              Who needs this?
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {product.whoNeedsIt.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* What it Covers / Not Covered */}
          <div className="grid md:grid-cols-2 gap-8">
            <section className="bg-green-50/50 p-8 rounded-xl border border-green-100">
              <h3 className="text-lg font-bold text-green-900 mb-6 flex items-center gap-2">
                <CheckCircle2 className="text-green-600" size={20} />
                What it covers
              </h3>
              <ul className="space-y-4">
                {product.whatItCovers.map((item, idx) => (
                  <li key={idx} className="text-sm text-green-800/80 leading-relaxed flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-green-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-red-50/50 p-8 rounded-xl border border-red-100">
              <h3 className="text-lg font-bold text-red-900 mb-6 flex items-center gap-2">
                <AlertTriangle className="text-red-600" size={20} />
                What is NOT covered
              </h3>
              <ul className="space-y-4">
                {product.whatIsNotCovered.map((item, idx) => (
                  <li key={idx} className="text-sm text-red-800/80 leading-relaxed flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-red-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* How to get a quote (covers that need full underwriting) */}
          {quoteInfo && (
            <section id="how-to-get-a-quote" className="bg-white p-8 md:p-10 rounded-xl border border-navy/10">
              <div className="flex items-center gap-3 mb-2">
                <ClipboardList className="text-navy-light" size={22} />
                <h2 className="text-2xl font-serif font-bold text-navy">How to get a quote</h2>
              </div>
              <p className="text-slate leading-relaxed mb-6">
                {product.title} is underwritten individually by the insurer, so we need a few details before we can
                request quotes. Sending everything at once is the fastest way to get your quote.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-navy mb-3">What to send us</h3>
                  <ul className="space-y-2.5">
                    {quoteInfo.documents.map((d) => (
                      <li key={d} className="flex gap-2.5 text-sm text-slate leading-relaxed">
                        <CheckCircle2 size={16} className="text-navy-light shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-navy mb-3 flex items-center gap-2"><Clock size={16} className="text-navy-light" /> How long it takes</h3>
                  <dl className="space-y-3 text-sm">
                    <div className="bg-cream rounded-md p-4">
                      <dt className="font-semibold text-navy">Standard risks</dt>
                      <dd className="text-slate mt-0.5">Quotation typically within {QUOTE_TURNAROUND.standard}</dd>
                    </div>
                    <div className="bg-cream rounded-md p-4">
                      <dt className="font-semibold text-navy">Large or specialised projects</dt>
                      <dd className="text-slate mt-0.5">Quotation typically within {QUOTE_TURNAROUND.complex}</dd>
                    </div>
                  </dl>
                  <p className="text-xs text-slate leading-relaxed mt-3">
                    Counted from the day we receive complete information. Final terms and acceptance are decided by the
                    insurer. If your contract has a start date, tell us early: the best time to contact us is when you
                    tender, not after the award.
                  </p>
                </div>
              </div>
              <a href="/#quote" className="mt-7 inline-flex items-center gap-2 bg-navy hover:bg-navy-mid text-white font-semibold px-6 py-3.5 rounded-md transition-colors">
                Request a quote <ChevronRight size={16} />
              </a>
            </section>
          )}

          {/* Disclaimer */}
          <div className="bg-gold/5 border border-gold/20 p-6 rounded-xl flex items-start gap-4">
            <AlertTriangle className="text-gold shrink-0 mt-0.5" size={18} />
            <p className="text-[13px] text-navy/70 leading-relaxed italic">
              <strong>Important Note:</strong> Coverage details, limits, and exclusions may vary depending on the specific policy terms, the insurer selected, and individual risk profiles. Always refer to the actual policy document for full terms and conditions.
            </p>
          </div>

          {/* Claim Scenario */}
          <section className="bg-navy p-10 rounded-xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <ShieldCheck size={120} />
            </div>
            <div className="relative z-10">
              <span className="text-gold font-mono text-[10px] tracking-widest uppercase mb-4 block">Common Claim Scenarios</span>
              <h2 className="text-2xl font-serif font-bold mb-4">{product.commonClaimScenarios.title}</h2>
              <p className="text-white/70 leading-relaxed italic">
                "{product.commonClaimScenarios.description}"
              </p>
            </div>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl font-serif font-bold text-navy mb-8 flex items-center gap-3">
              <HelpCircle className="text-gold" size={24} />
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {product.faqs.map((faq, idx) => (
                <details key={idx} className="group bg-white border border-navy/5 rounded-lg overflow-hidden">
                  <summary className="p-6 cursor-pointer font-bold text-navy flex items-center justify-between hover:bg-navy/5 transition-colors list-none">
                    {faq.question}
                    <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform text-gold" />
                  </summary>
                  <div className="px-6 pb-6 text-slate text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="bg-white p-8 rounded-xl border border-navy/5 shadow-lg sticky top-28">
            <h3 className="text-xl font-serif font-bold text-navy mb-6">Get a Tailored Quote</h3>
            <p className="text-slate text-sm mb-8 leading-relaxed">
              Every business is unique. Speak to our experts to get a program built around your actual risk profile.
            </p>
            <Link to="/#contact" className="block w-full bg-gold text-white text-center py-4 rounded font-bold text-xs tracking-widest uppercase hover:bg-gold-light transition-all mb-4">
              Request a Quote
            </Link>
            <a href="https://wa.me/60179835873" target="_blank" rel="noopener noreferrer" className="block w-full border border-navy/10 text-navy text-center py-4 rounded font-bold text-xs tracking-widest uppercase hover:bg-navy hover:text-white transition-all">
              WhatsApp Us
            </a>
            
            <div className="mt-10 pt-10 border-t border-navy/5">
              <h4 className="text-[10px] font-mono text-gold tracking-widest uppercase mb-4">Our Insurer Panel</h4>
              
              <div className="space-y-6">
                <div>
                  <span className="text-[9px] font-bold text-navy/30 uppercase tracking-widest mb-2 block">General Insurance</span>
                  <div className="grid grid-cols-2 gap-2">
                    {['GEGM', 'MSIG', 'Generali', 'CHUBB', 'Etiqa'].map(insurer => (
                      <div key={insurer} className="text-[11px] font-bold text-navy/40 uppercase tracking-widest bg-navy/5 p-2 rounded text-center">{insurer}</div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-navy/30 uppercase tracking-widest mb-2 block">Life Insurance</span>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { name: 'HLA', full: 'Hong Leong Assurance' },
                      { name: 'HLMT', full: 'Hong Leong MSIG Takaful' }
                    ].map(insurer => (
                      <div key={insurer.name} className="flex flex-col bg-navy/5 p-2 rounded text-center">
                        <span className="text-[11px] font-bold text-navy/40 uppercase tracking-widest">{insurer.name}</span>
                        <span className="text-[9px] text-navy/30 font-medium">{insurer.full}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-navy/5 space-y-4">
              <div className="flex gap-3">
                <div className="w-1 h-1 rounded-full bg-gold shrink-0 mt-1.5" />
                <p className="text-[11px] text-slate leading-relaxed">Information provided is for general informational purposes only</p>
              </div>
              <div className="flex gap-3">
                <div className="w-1 h-1 rounded-full bg-gold shrink-0 mt-1.5" />
                <p className="text-[11px] text-slate leading-relaxed">Subject to policy terms, conditions, and exclusions</p>
              </div>
              <div className="flex gap-3">
                <div className="w-1 h-1 rounded-full bg-gold shrink-0 mt-1.5" />
                <p className="text-[11px] text-slate leading-relaxed">Coverage varies by insurer</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Products */}
      <section className="px-[5%] py-24 bg-white border-t border-navy/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-navy mb-12">Other Insurance Solutions</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {products
              .filter(p => p.slug !== slug && p.category === product.category)
              .slice(0, 3)
              .concat(products.filter(p => p.slug !== slug && p.category !== product.category).slice(0, 3))
              .slice(0, 3)
              .map(related => (
                <Link 
                  key={related.id} 
                  to={`/product/${related.slug}`}
                  className="group bg-cream p-8 rounded-xl border border-navy/5 hover:border-gold transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-white transition-colors">
                    {related.icon}
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-2">{related.title}</h3>
                  <p className="text-sm text-slate line-clamp-2 mb-4">{related.desc}</p>
                  <span className="text-xs font-bold text-gold uppercase tracking-widest flex items-center gap-2">
                    Learn More <ChevronRight size={14} />
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
