import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone, Mail, MessageSquare, MapPin, Clock, ArrowRight, ChevronDown,
  Scale, Handshake, FileCheck2, Layers, Check, HeartPulse, Shield, Activity, Briefcase,
} from 'lucide-react';
import { products } from '../data/products';
import { industries } from '../data/industries';
import { useSanityData } from '../context/SanityContext';
import { underwrittenCoverTitles, QUOTE_TURNAROUND } from '../data/quoteRequirements';

const WHATSAPP_NUMBER = '60179835873';

// Homepage wording for each cover. Written around what Malaysian businesses search for.
const businessCovers: { slug: string; title: string; desc: string }[] = [
  { slug: 'fire-insurance', title: 'Fire Insurance', desc: 'Covers factories, warehouses, shops and offices against fire, lightning, flood and other perils, with optional business interruption cover.' },
  { slug: 'public-liability', title: 'Public Liability Insurance', desc: 'Pays for injury or property damage to customers and the public at your premises. Often required by mall and landlord tenancies.' },
  { slug: 'product-liability', title: 'Product Liability Insurance', desc: 'For manufacturers, importers and distributors facing claims over faulty products, including export sales.' },
  { slug: 'employee-benefits', title: 'Group Hospitalisation & Employee Benefits', desc: 'Group medical, surgical and personal accident cover for your staff, with cashless admission at panel hospitals.' },
  { slug: 'employee-liability', title: "Employer's Liability & Workmen's Compensation", desc: 'Protects your business when employees are injured at work and claim against the company.' },
  { slug: 'marine-insurance', title: 'Marine Cargo Insurance', desc: 'Covers imports, exports and inland transit by sea, air and road — for raw materials and finished goods.' },
  { slug: 'motor-vehicle-insurance', title: 'Commercial Vehicle & Fleet Insurance', desc: 'Lorries, vans and company cars under one policy, with help on renewals and accident claims.' },
  { slug: 'contractors-all-risk', title: 'Contractors All Risk (CAR)', desc: 'Covers construction works, materials and third-party liability for contractors and developers.' },
  { slug: 'erection-all-risk', title: 'Erection All Risk (EAR)', desc: 'For installing machinery, plant and production lines, from delivery to testing and handover.' },
  { slug: 'commercial-general-liability', title: 'Commercial General Liability', desc: 'Broad third-party liability cover for business operations, premises and completed work.' },
  { slug: 'professional-indemnity', title: 'Professional Indemnity Insurance', desc: 'For engineers, architects, consultants and other professionals facing negligence claims.' },
  { slug: 'directors-officers-liability', title: "Directors & Officers (D&O) Liability", desc: 'Protects company directors and managers personally against claims over management decisions.' },
];

const personalCovers: { slug?: string; title: string; desc: string }[] = [
  { slug: 'motor-vehicle-insurance', title: 'Car & Motorcycle Insurance', desc: 'Comprehensive or third-party cover, with renewal reminders and help when you need to claim.' },
  { slug: 'travel-insurance', title: 'Travel Insurance', desc: 'Medical emergencies, cancellations and lost baggage for holidays and business trips.' },
  { title: 'Houseowner & Householder Insurance', desc: 'Covers your home and belongings against fire, flood, burglary and other damage.' },
  { title: 'Personal Accident Insurance', desc: 'Lump-sum payouts and medical expenses after an accidental injury.' },
  { slug: 'pet-insurance', title: 'Pet Insurance', desc: 'Vet bills, surgery and third-party liability for your dog or cat.' },
];

const personalExtraOptions = ['Life Insurance / Takaful (HLA, HLMT)', 'Medical & Critical Illness'];

const generalInsurers = ['GEGM', 'MSIG', 'Generali', 'Chubb', 'Etiqa'];
const lifeInsurers = [
  { short: 'HLA', full: 'Hong Leong Assurance' },
  { short: 'HLMT', full: 'Hong Leong MSIG Takaful' },
];

export const homeFaqs: { q: string; a: string }[] = [
  {
    q: 'How much does business insurance cost in Malaysia?',
    a: 'It depends on what you are insuring: the type of business, the value of your building, stock and machinery, your location, how the premises are built, and your claims history. Because each insurer prices risk differently, we request quotes from several insurers on our panel and show you the options side by side.',
  },
  {
    q: 'What insurance does a factory in Malaysia need?',
    a: 'Most factories start with fire insurance (often with business interruption cover), machinery breakdown, public and product liability, and marine cargo for imports and exports. For staff, group hospitalisation and personal accident are common. The right mix depends on your operations, so we review your premises and contracts before recommending anything.',
  },
  {
    q: 'Do restaurants and F&B businesses need public liability insurance?',
    a: 'It is strongly recommended, and many shopping mall and landlord tenancies require it. It covers claims from customers who are injured or whose property is damaged at your premises — for example a slip on a wet floor. Most F&B owners also insure their kitchen equipment, renovation and stock under a fire or all-risks policy.',
  },
  {
    q: 'Should I buy insurance directly from the insurer or through an agent?',
    a: 'Buying direct means you only see one insurer\u2019s policy and handle everything yourself. Through us, you get options from five general insurers compared side by side, a clear explanation of what is and is not covered, renewal reminders, and help through the claim when something goes wrong.',
  },
  {
    q: 'What is the difference between an insurance agent and an insurance broker?',
    a: 'An insurance agent is appointed by specific insurance companies to arrange their policies. A broker is licensed by Bank Negara Malaysia to arrange insurance with any insurer on the client’s behalf. Karwai Risk Consultancy PLT is an appointed agent of GEGM, MSIG, Generali, Chubb and Etiqa, so we can compare cover across all five.',
  },
  {
    q: 'How long does it take to get a quote for professional indemnity or contractor insurance?',
    a: `Professional indemnity, commercial general liability, contractors all risk (CAR), erection all risk (EAR) and workmen's compensation are underwritten individually by the insurer. For standard risks, a quotation typically takes ${QUOTE_TURNAROUND.standard}; large or specialised projects typically take ${QUOTE_TURNAROUND.complex}. This is counted from the day we receive complete information, including the proposal form and the insurance clause from your contract. If your contract requires insurance, contact us when you tender rather than after the award.`,
  },
  {
    q: 'Can you help me make an insurance claim?',
    a: 'Yes. Claims support is part of our service. We help you notify the insurer, prepare the documents, deal with loss adjusters and follow up until the claim is settled.',
  },
  {
    q: 'Do you serve customers outside Penang?',
    a: 'Yes. We are based in Penang and serve businesses and individuals across Malaysia. Most quotes and renewals are handled by WhatsApp and email, and we visit premises when a site review is needed.',
  },
];

function FaqSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// Same output on the server and in the browser (avoids locale differences)
function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function iconFor(slug?: string) {
  const p = products.find((x) => x.slug === slug);
  if (!p) return null;
  return React.cloneElement(p.icon as React.ReactElement<{ className?: string }>, { className: 'w-5 h-5' });
}

function SectionHeading({ id, kicker, title, intro }: { id?: string; kicker: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl mb-10 sm:mb-12">
      <p className="text-navy-light font-semibold text-sm mb-2">{kicker}</p>
      <h2 id={id} className="font-serif text-3xl sm:text-4xl text-navy font-bold leading-tight">{title}</h2>
      {intro && <p className="text-slate text-base sm:text-lg leading-relaxed mt-4">{intro}</p>}
    </div>
  );
}

export default function Home() {
  const [customerType, setCustomerType] = useState<'business' | 'personal'>('business');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const [coverage, setCoverage] = useState('');
  const needsUnderwriting = underwrittenCoverTitles.includes(coverage);
  const { posts, loading: postsLoading } = useSanityData();
  const latestPosts = [...posts]
    .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''))
    .slice(0, 6);

  const coverageOptions = customerType === 'business'
    ? businessCovers.map((c) => c.title)
    : [...personalCovers.map((c) => c.title), ...personalExtraOptions];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const lines = [
      `*New Quote Enquiry (${customerType === 'business' ? 'Business' : 'Personal'})*`,
      '',
      `*Name:* ${d.get('name')}`,
      customerType === 'business' ? `*Company:* ${d.get('company') || 'N/A'}` : null,
      `*Phone:* ${d.get('phone')}`,
      `*Email:* ${d.get('email') || 'N/A'}`,
      `*Cover needed:* ${d.get('coverage')}`,
      d.get('startDate') ? `*Cover needed from:* ${d.get('startDate')}` : null,
      d.get('contractStatus') ? `*Contract status:* ${d.get('contractStatus')}` : null,
      `*Details:* ${d.get('message') || 'N/A'}`,
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    setSent(true);
    const w = window.open(url, '_blank');
    if (!w) window.location.href = url;
    form.reset();
    setCoverage('');
    setTimeout(() => setSent(false), 6000);
  };

  const inputClass = 'w-full bg-white border border-navy/20 text-ink px-4 py-3 rounded-md outline-none focus:border-navy-light focus:ring-2 focus:ring-navy-light/20 text-sm';
  const labelClass = 'block text-sm font-medium text-navy mb-1.5';


  return (
    <>
      <FaqSchema />

      {/* 1. Hero */}
      <section id="home" className="bg-cream border-b border-navy/10">
        <div className="max-w-7xl mx-auto px-[5%] pt-14 pb-12 sm:pt-20 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <p className="text-navy-light font-semibold text-sm sm:text-base mb-4">
              General insurance agent · Penang · Serving all of Malaysia
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] text-navy font-bold leading-[1.08] tracking-[-0.01em] mb-6">
              Business insurance in Malaysia, arranged properly.
            </h1>
            <p className="text-slate text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
              Fire, liability, marine cargo, employee benefits and fleet insurance for SMEs, factories and
              F&amp;B businesses — plus car, travel, home and life insurance for individuals. We compare cover
              across our insurers and stay with you when you claim.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#quote" className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-mid text-white font-semibold px-7 py-4 rounded-md transition-colors">
                Get a free quote <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Karwai Risk Consultancy, I would like to ask about insurance.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-navy/25 hover:border-navy bg-white/60 text-navy font-semibold px-7 py-4 rounded-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp us
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/images/hero-cargo-port.webp"
              alt="Container port with cargo ships and cranes"
              className="w-full h-60 sm:h-80 lg:h-[440px] object-cover rounded-lg"
              fetchPriority="high"
            />
          </div>
        </div>
        <div className="border-t border-navy/10 bg-white/50">
          <dl className="max-w-7xl mx-auto px-[5%] py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            {[
              ['27+ years', 'In business since 1997'],
              ['7 insurers', 'General, life insurance and takaful'],
              ['Nationwide', 'Penang office, clients across Malaysia'],
              ['Claims support', 'We handle the paperwork with you'],
            ].map(([t, sub]) => (
              <div key={t}>
                <dt className="font-semibold text-navy text-base">{t}</dt>
                <dd className="text-slate mt-0.5">{sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Business insurance */}
      <section id="business" className="bg-white px-[5%] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            kicker="Business insurance"
            title="Insurance for Malaysian businesses"
            intro="Commercial insurance for SMEs, manufacturers, contractors, F&B operators and professional firms. Tell us what you do and we will recommend the covers that actually apply to you."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/10 border border-navy/10 rounded-lg overflow-hidden">
            {businessCovers.map((c) => (
              <Link key={c.slug} to={`/product/${c.slug}`} className="group bg-white px-5 py-4 sm:p-7 hover:bg-warm-white transition-colors flex flex-col">
                <div className="flex items-center gap-3 sm:mb-3 text-navy-light">
                  {iconFor(c.slug)}
                  <h3 className="font-serif text-lg font-semibold text-navy leading-snug">{c.title}</h3>
                </div>
                <p className="hidden sm:block text-slate text-sm leading-relaxed flex-1">{c.desc}</p>
                <span className="hidden sm:inline-flex mt-4 items-center gap-1.5 text-sm font-semibold text-navy-light group-hover:text-navy">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
          <div id="industries" className="mt-8 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 scroll-mt-24">
            <p className="text-navy font-semibold shrink-0">Industries we insure:</p>
            <ul className="flex flex-wrap gap-x-1 gap-y-1 text-sm">
              {industries.map((i, idx) => (
                <li key={i.slug} className="text-slate">
                  <Link to={`/industry/${i.slug}`} className="text-navy-light hover:text-navy hover:underline">{i.title}</Link>
                  {idx < industries.length - 1 && <span className="mx-1.5 text-navy/30">·</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Personal insurance */}
      <section id="personal" className="bg-cream px-[5%] py-16 sm:py-24 border-y border-navy/10">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-lg overflow-hidden mb-8 sm:mb-10">
            <img
              src="/images/personal-penang-bridge.webp"
              alt="Cars crossing the Penang Second Bridge"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-[center_70%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/60 to-navy/5" />
            <div className="relative px-6 py-12 sm:px-10 sm:py-16 lg:py-20 max-w-2xl">
              <p className="text-gold-light font-semibold text-sm mb-2">Personal insurance</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold leading-tight">
                Car, travel, home and life insurance for individuals
              </h2>
              <p className="text-white/85 text-base sm:text-lg leading-relaxed mt-4">
                We look after business owners' families and individual customers too, with the same help at claim time.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {personalCovers.map((c) => {
              const inner = (
                <>
                  <h3 className="font-serif text-base font-semibold text-navy mb-2 leading-snug">{c.title}</h3>
                  <p className="text-slate text-sm leading-relaxed flex-1">{c.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-light">
                    {c.slug ? 'Learn more' : 'Ask for a quote'} <ArrowRight className="w-4 h-4" />
                  </span>
                </>
              );
              const cls = 'bg-white border border-navy/10 rounded-lg p-5 flex flex-col hover:border-navy/30 transition-colors';
              return c.slug ? (
                <Link key={c.title} to={`/product/${c.slug}`} className={cls}>{inner}</Link>
              ) : (
                <a key={c.title} href="#quote" onClick={() => { setCustomerType('personal'); setCoverage(''); }} className={cls}>{inner}</a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Life insurance & takaful */}
      <section id="life" className="bg-white px-[5%] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <img
            src="/images/life-three-generations.webp"
            alt="Three generations of a family sitting together outdoors"
            loading="lazy"
            className="w-full h-72 sm:h-96 lg:h-[500px] object-cover rounded-lg order-1 lg:order-none"
          />
          <div>
            <p className="text-navy-light font-semibold text-sm mb-2">Life insurance &amp; takaful</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy font-bold leading-tight mb-4">
              Life insurance and takaful for you and your family
            </h2>
            <p className="text-slate text-base sm:text-lg leading-relaxed mb-8">
              We started in 1997 as a life insurance agency and still look after thousands of families today.
              As an authorised agent of Hong Leong Assurance (HLA) and Hong Leong MSIG Takaful (HLMT), we help you
              choose the right protection and keep it up to date as your life changes.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {[
                { icon: <Shield className="w-5 h-5" />, t: 'Life protection', d: 'A lump sum for your family if you pass away or become disabled.' },
                { icon: <HeartPulse className="w-5 h-5" />, t: 'Medical card', d: 'Hospital and surgical bills covered, with cashless admission.' },
                { icon: <Activity className="w-5 h-5" />, t: 'Critical illness', d: 'A payout on diagnosis of cancer, heart attack, stroke and other illnesses.' },
                { icon: <Briefcase className="w-5 h-5" />, t: 'Business owner protection', d: 'Keyman cover and succession funding for partners and directors.' },
              ].map((x) => (
                <li key={x.t} className="flex gap-3">
                  <span className="shrink-0 w-10 h-10 rounded-md bg-cream text-navy-light flex items-center justify-center">{x.icon}</span>
                  <div>
                    <p className="font-semibold text-navy">{x.t}</p>
                    <p className="text-slate text-sm leading-relaxed mt-0.5">{x.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/life-insurance" className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-mid text-white font-semibold px-6 py-3.5 rounded-md transition-colors">
                Life insurance &amp; takaful <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#quote" onClick={() => { setCustomerType('personal'); setCoverage(''); }} className="inline-flex items-center justify-center gap-2 border border-navy/25 hover:border-navy text-navy font-semibold px-6 py-3.5 rounded-md transition-colors">
                Ask about a plan
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4b. Latest articles from Sanity */}
      <section id="insights" className="bg-cream px-[5%] py-16 sm:py-24 border-y border-navy/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-3xl">
              <p className="text-navy-light font-semibold text-sm mb-2">Latest insights</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy font-bold leading-tight">Insurance news and guides for Malaysian businesses</h2>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-light hover:text-navy whitespace-nowrap">
              View all articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {latestPosts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestPosts.map((post) => {
                const img = post.mainImage?.url || post.mainImage?.asset?.url;
                return (
                  <Link key={post._id || post.slug.current} to={`/blog/${post.slug.current}`} className="group bg-white border border-navy/10 rounded-lg overflow-hidden hover:border-navy/30 transition-colors flex flex-col">
                    {img ? (
                      <img src={`${img}?w=800&h=450&fit=crop&auto=format`} alt="" loading="lazy" className="w-full aspect-[16/9] object-cover" />
                    ) : (
                      <div className="w-full aspect-[16/9] bg-navy/5" />
                    )}
                    <div className="p-5 flex flex-col flex-1">
                      <p className="text-xs text-slate mb-2">
                        {post.category && <span className="font-semibold text-navy-light">{post.category}</span>}
                        {post.category && post.publishedAt && <span className="mx-1.5">·</span>}
                        {post.publishedAt && formatDate(post.publishedAt)}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-navy leading-snug group-hover:text-navy-light">{post.title}</h3>
                      {post.excerpt && <p className="text-slate text-sm leading-relaxed mt-2 line-clamp-3">{post.excerpt}</p>}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="text-slate">{postsLoading ? 'Loading articles…' : 'Articles will appear here soon.'}</p>
          )}
        </div>
      </section>

      {/* 5. Why use an agent */}
      <section id="why" className="bg-navy text-white px-[5%] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold-light font-semibold text-sm mb-2">Why use an insurance agent</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight mb-5">
              One adviser, five insurers, and someone on your side at claim time.
            </h2>
            <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-8">
              Buying straight from one insurance company means you only see that company's policy. As an appointed
              agent of five general insurers, we can put options side by side and explain the differences.
            </p>
            <ul className="space-y-5">
              {[
                { icon: <Layers className="w-5 h-5" />, t: 'Compare across five insurers', s: 'GEGM, MSIG, Generali, Chubb and Etiqa — we show you the differences in cover, not just price.' },
                { icon: <Scale className="w-5 h-5" />, t: 'Only the cover you need', s: 'We review your risks first and will tell you when a cover is not worth buying.' },
                { icon: <FileCheck2 className="w-5 h-5" />, t: 'Help when you claim', s: 'We prepare the documents with you and follow up with the insurer and loss adjuster.' },
                { icon: <Handshake className="w-5 h-5" />, t: 'One contact for every policy', s: 'Fire, liability, staff and vehicle policies in one place, with renewal reminders.' },
              ].map((p) => (
                <li key={p.t} className="flex gap-4">
                  <span className="shrink-0 w-10 h-10 rounded-md bg-white/10 text-gold-light flex items-center justify-center">{p.icon}</span>
                  <div>
                    <p className="font-semibold">{p.t}</p>
                    <p className="text-white/65 text-sm leading-relaxed mt-0.5">{p.s}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <img
            src="/images/warehouse-racking.webp"
            alt="Warehouse aisle with stock stored on racking"
            loading="lazy"
            className="w-full h-72 sm:h-96 lg:h-[520px] object-cover rounded-lg"
          />
        </div>
      </section>

      {/* 6. Insurers */}
      <section id="insurers" className="bg-white px-[5%] py-14 border-b border-navy/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-navy font-bold mb-8">Authorised agent of</h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-slate mb-3">General insurance</p>
              <ul className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {generalInsurers.map((n) => (
                  <li key={n} className="border border-navy/10 rounded-md py-5 text-center text-navy font-bold text-lg tracking-wide">{n}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-slate mb-3">Life insurance &amp; takaful</p>
              <ul className="grid grid-cols-2 gap-3">
                {lifeInsurers.map((n) => (
                  <li key={n.short} className="border border-navy/10 rounded-md py-3 px-2 text-center">
                    <span className="block text-navy font-bold text-lg tracking-wide">{n.short}</span>
                    <span className="block text-slate text-[11px] leading-tight mt-0.5">{n.full}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="bg-cream px-[5%] py-16 sm:py-24">
        <div className="max-w-3xl mx-auto">
          <SectionHeading kicker="Questions" title="Frequently asked questions about general insurance" />
          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {homeFaqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={open}
                  >
                    <h3 className="font-semibold text-navy text-base sm:text-lg">{f.q}</h3>
                    <ChevronDown className={`w-5 h-5 shrink-0 text-navy-light transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <p className={`text-slate leading-relaxed pb-5 ${open ? 'block' : 'hidden'}`}>{f.a}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Quote + contact */}
      <section id="contact" className="bg-white px-[5%] py-16 sm:py-24 border-t border-navy/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-navy-light font-semibold text-sm mb-2">Get a quote</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy font-bold leading-tight mb-4">
              Tell us what you need covered.
            </h2>
            <p className="text-slate leading-relaxed mb-8">
              Free quotes and advice, with no obligation. We reply within one working day.
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3"><Phone className="w-5 h-5 text-navy-light shrink-0" /><a href="tel:+60179835873" className="text-navy font-medium hover:underline">+6017-983 5873</a></li>
              <li className="flex gap-3"><MessageSquare className="w-5 h-5 text-navy-light shrink-0" /><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-navy font-medium hover:underline">WhatsApp +6017-983 5873</a></li>
              <li className="flex gap-3"><Mail className="w-5 h-5 text-navy-light shrink-0" />
                <span className="flex flex-col">
                  <a href="mailto:yuming@wkwconsultancy.com" className="text-navy font-medium hover:underline">yuming@wkwconsultancy.com</a>
                  <a href="mailto:karwairisks@gmail.com" className="text-navy font-medium hover:underline">karwairisks@gmail.com</a>
                </span>
              </li>
              <li className="flex gap-3"><MapPin className="w-5 h-5 text-navy-light shrink-0" /><span className="text-navy">Penang, Malaysia — serving clients nationwide</span></li>
              <li className="flex gap-3"><Clock className="w-5 h-5 text-navy-light shrink-0" /><span className="text-navy">Monday – Friday, 8:30am – 5:30pm</span></li>
            </ul>
          </div>

          <div id="quote" className="lg:col-span-7 bg-warm-white border border-navy/10 rounded-lg p-6 sm:p-9 scroll-mt-24">
            <h3 className="font-serif text-2xl text-navy font-bold mb-5">Request a free quote</h3>
            <div className="grid grid-cols-2 gap-2 p-1 bg-cream rounded-md mb-6" role="tablist" aria-label="Type of insurance">
              {(['business', 'personal'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={customerType === t}
                  onClick={() => { setCustomerType(t); setCoverage(''); }}
                  className={`py-2.5 rounded text-sm font-semibold transition-colors ${customerType === t ? 'bg-navy text-white' : 'text-navy hover:bg-white'}`}
                >
                  {t === 'business' ? 'For my business' : 'For myself / family'}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="q-name" className={labelClass}>Your name *</label>
                  <input id="q-name" name="name" required className={inputClass} placeholder="e.g. Ahmad bin Razak" />
                </div>
                {customerType === 'business' ? (
                  <div>
                    <label htmlFor="q-company" className={labelClass}>Company name</label>
                    <input id="q-company" name="company" className={inputClass} placeholder="e.g. ABC Trading Sdn Bhd" />
                  </div>
                ) : (
                  <div className="hidden sm:block" />
                )}
                <div>
                  <label htmlFor="q-phone" className={labelClass}>Phone / WhatsApp *</label>
                  <input id="q-phone" name="phone" type="tel" required className={inputClass} placeholder="e.g. 012-345 6789" />
                </div>
                <div>
                  <label htmlFor="q-email" className={labelClass}>Email</label>
                  <input id="q-email" name="email" type="email" className={inputClass} placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="q-cover" className={labelClass}>What do you need covered? *</label>
                <div className="relative">
                  <select id="q-cover" name="coverage" required value={coverage} onChange={(e) => setCoverage(e.target.value)} className={`${inputClass} appearance-none pr-10`}>
                    <option value="" disabled>Select a cover</option>
                    {coverageOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                    <option value="Not sure — please advise">Not sure — please advise</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
              {needsUnderwriting && (
                <>
                  <p className="text-sm text-navy bg-cream border border-navy/10 rounded-md px-4 py-3 leading-relaxed">
                    This cover is underwritten individually by the insurer. Quotations typically take {QUOTE_TURNAROUND.standard} for
                    standard risks and {QUOTE_TURNAROUND.complex} for large projects, from the day we receive complete information.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="q-start" className={labelClass}>When do you need cover to start? *</label>
                      <input id="q-start" name="startDate" type="date" required className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="q-contract" className={labelClass}>Contract status *</label>
                      <div className="relative">
                        <select id="q-contract" name="contractStatus" required defaultValue="" className={`${inputClass} appearance-none pr-10`}>
                          <option value="" disabled>Select</option>
                          <option value="Still tendering">Still tendering</option>
                          <option value="Contract awarded">Contract awarded</option>
                          <option value="Work already started">Work already started</option>
                          <option value="Not linked to a contract">Not linked to a contract</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </>
              )}
              <div>
                <label htmlFor="q-msg" className={labelClass}>Anything else we should know?</label>
                <textarea
                  id="q-msg"
                  name="message"
                  rows={3}
                  className={inputClass}
                  placeholder={customerType === 'business' ? 'e.g. type of business, location, number of staff, renewal date' : 'e.g. car model and renewal date, travel dates, property address'}
                />
              </div>
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-mid text-white font-semibold py-4 rounded-md transition-colors">
                {sent ? <><Check className="w-4 h-4" /> Opening WhatsApp…</> : <>Send via WhatsApp <ArrowRight className="w-4 h-4" /></>}
              </button>
              <p className="text-xs text-slate text-center">
                Your details are sent to us on WhatsApp and handled under our{' '}
                <Link to="/privacy-policy" className="underline text-navy">Privacy Policy</Link>.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
