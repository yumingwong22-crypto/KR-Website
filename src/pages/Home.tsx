import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Phone, Mail, MessageSquare, MapPin, Clock, 
  ShieldCheck, ChevronRight, ArrowRight, Calendar, BookOpen,
  ChevronDown, ChevronUp, Sparkles, CheckCircle2, Lock
} from 'lucide-react';
import { products } from '../data/products';
import { industries } from '../data/industries';
import { client } from '../lib/sanity';
import ScrollytellingHero from '../components/ScrollytellingHero';
import WhyUsInteractive from '../components/WhyUsInteractive';

interface SanityBlogPost {
  _id: string;
  slug: { current: string };
  title: string;
  excerpt: string;
  publishedAt: string;
  author?: { name: string };
  category?: string;
  mainImage?: { url: string };
}

export default function Home() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [latestPosts, setLatestPosts] = useState<SanityBlogPost[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [showAllMobileProducts, setShowAllMobileProducts] = useState(false);

  useEffect(() => {
    setPostsLoading(true);
    client
      .fetch(`*[_type == "post"] | order(publishedAt desc)[0...3] {
        _id,
        title,
        slug,
        publishedAt,
        excerpt,
        "author": author->{name},
        category,
        "mainImage": mainImage.asset->{url}
      }`)
      .then((data) => {
        setLatestPosts(data || []);
        setPostsLoading(false);
      })
      .catch((err) => {
        console.error("Sanity fetch error on Home page:", err);
        setLatestPosts([]);
        setPostsLoading(false);
      });
  }, []);

  const skyColors = React.useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 8) { // Dawn
      return {
        stop1: "#4a6fa5",
        stop2: "#9b8bb9",
        stop3: "#f39c7d",
        stop4: "#ffcc80",
        label: "DAWN"
      };
    } else if (hour >= 8 && hour < 17) { // Day
      return {
        stop1: "#4fc3f7",
        stop2: "#29b6f6",
        stop3: "#03a9f4",
        stop4: "#0288d1",
        label: "DAYLIGHT"
      };
    } else if (hour >= 17 && hour < 19) { // Sunset
      return {
        stop1: "#ff7043",
        stop2: "#f4511e",
        stop3: "#d84315",
        stop4: "#bf360c",
        label: "SUNSET"
      };
    } else { // Night
      return {
        stop1: "#1a237e",
        stop2: "#121858",
        stop3: "#0d1240",
        stop4: "#050928",
        label: "NIGHT"
      };
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFormStatus('submitting');
    
    const formData = new FormData(form);
    const name = formData.get('name') as string;
    const company = formData.get('company') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const industry = formData.get('industry') as string;
    const coverage = formData.get('coverage') as string;
    const message = formData.get('message') as string;

    const text = `*New Quote Enquiry*

*Name:* ${name}
*Company:* ${company}
*Phone:* ${phone}
*Email:* ${email}
*Industry:* ${industry}
*Coverage:* ${coverage}
*Message:* ${message || 'N/A'}`;

    const whatsappUrl = `https://wa.me/60179835873?text=${encodeURIComponent(text)}`;

    // Set to submitted first to show the message
    setFormStatus('submitted');
    
    // Attempt to redirect immediately to avoid popup blockers
    // Using window.location.href can be more reliable on mobile for deep links
    try {
      const newWindow = window.open(whatsappUrl, '_blank');
      // If window.open was blocked (null or undefined), use location.href
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        window.location.href = whatsappUrl;
      }
    } catch (err) {
      window.location.href = whatsappUrl;
    }

    form.reset();
    
    // Reset status after a delay
    setTimeout(() => setFormStatus('idle'), 5000);
  };

  return (
    <>
      {/* Scroll-Driven Storytelling Hero Experience */}
      <section id="home">
        <ScrollytellingHero />
      </section>

      {/* About Section */}
      <section id="about" className="bg-cream px-[5%] py-12 sm:py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div className="relative">
          <div className="rounded-lg overflow-hidden shadow-2xl aspect-[16/9] bg-navy relative">
            <div className="w-full h-full bg-[#1a2a4a] relative overflow-hidden">
              <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <defs>
                  <linearGradient id="dynamicSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={skyColors.stop1} />
                    <stop offset="40%" stopColor={skyColors.stop2} />
                    <stop offset="70%" stopColor={skyColors.stop3} />
                    <stop offset="100%" stopColor={skyColors.stop4} />
                  </linearGradient>
                  <linearGradient id="seaSunset" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2c3e50" />
                    <stop offset="100%" stopColor="#1a2a4a" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <rect width="600" height="340" fill="url(#dynamicSky)" />
                <motion.g
                  animate={{ x: [-20, 20] }}
                  transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                >
                  <ellipse cx="100" cy="80" rx="60" ry="15" fill="white" opacity="0.1" />
                  <ellipse cx="300" cy="50" rx="80" ry="20" fill="white" opacity="0.05" />
                  <ellipse cx="500" cy="100" rx="70" ry="18" fill="white" opacity="0.08" />
                </motion.g>
                <path d="M0 240 L100 210 L200 230 L350 200 L500 225 L600 210 V240 H0 Z" fill="#2c3e50" opacity="0.4" />
                <rect x="0" y="240" width="600" height="100" fill="url(#seaSunset)" />
                <motion.g
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <line x1="50" y1="260" x2="150" y2="260" stroke="white" strokeWidth="0.5" opacity="0.2" />
                  <line x1="250" y1="280" x2="400" y2="280" stroke="white" strokeWidth="0.5" opacity="0.2" />
                  <line x1="100" y1="300" x2="300" y2="300" stroke="white" strokeWidth="0.5" opacity="0.2" />
                  <line x1="450" y1="310" x2="550" y2="310" stroke="white" strokeWidth="0.5" opacity="0.2" />
                </motion.g>
                <g transform="translate(0, 10)">
                  {[...Array(15)].map((_, i) => (
                    <rect key={i} x={100 + i * 35} y="225" width="6" height="25" fill="#1a2a4a" opacity="0.8" />
                  ))}
                  <path d="M0 230 Q300 215 600 230" fill="none" stroke="#2c3e50" strokeWidth="4" />
                  <g transform="translate(250, 0)">
                    {[0, 100].map((x, i) => (
                      <g key={i} transform={`translate(${x}, 0)`}>
                        <rect x="0" y="140" width="4" height="90" fill="#1a2a4a" />
                        <circle cx="2" cy="140" r="2" fill="#ff9800" filter="url(#glow)" />
                        <line x1="2" y1="140" x2="-50" y2="225" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                        <line x1="2" y1="140" x2="50" y2="225" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
                      </g>
                    ))}
                  </g>
                  {[...Array(30)].map((_, i) => (
                    <motion.circle
                      key={i}
                      cx={20 + i * 20}
                      cy={225 - Math.sin((i / 30) * Math.PI) * 10}
                      r="1"
                      fill="#fff9c4"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
                      filter="url(#glow)"
                    />
                  ))}
                  <motion.g
                    animate={{ x: [-600, 600] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  >
                    <text x="0" y="222" fontSize="12">🚗</text>
                  </motion.g>
                  <motion.g
                    animate={{ x: [600, -600] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  >
                    <text x="600" y="224" fontSize="12" style={{ transform: 'scaleX(-1)', transformOrigin: 'center' }}>🚗</text>
                  </motion.g>
                </g>
                <text x="300" y="320" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10" fill="white" opacity="0.4" letterSpacing="5">PENANG BRIDGE · {skyColors.label}</text>
              </svg>
            </div>
            <div className="absolute bottom-2 right-2 sm:bottom-[-16px] sm:right-[-16px] md:bottom-[-24px] md:right-[-24px] w-20 h-20 sm:w-28 sm:h-28 bg-gold rounded-full flex flex-col items-center justify-center shadow-xl border-2 sm:border-4 border-cream z-10">
              <strong className="font-serif text-xl sm:text-3xl text-navy font-bold leading-none">27+</strong>
              <span className="text-[8px] sm:text-[9px] text-navy font-bold tracking-wider text-center leading-tight mt-0.5 sm:mt-1">Years<br />Trusted</span>
            </div>
          </div>
        </div>

        <div className="max-w-xl">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[10.5px] text-gold tracking-[0.18em] uppercase mb-3 sm:mb-4">
              Corporate Governance & Risk Advisory
              <span className="w-6 h-px bg-gold" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-navy font-bold leading-tight mb-4 sm:mb-6">
              27+ Years of Institutional Trust & Protection
            </h2>
            <p className="text-navy font-serif text-sm sm:text-base md:text-lg font-bold italic border-l-4 border-gold pl-3 sm:pl-4 py-2 mb-4 sm:mb-6 bg-gold/10 rounded-r-lg">
              "We structure your protection correctly—never selling you things you don't need."
            </p>
            <p className="text-[#4A5568] text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
              At Karwai Risk Management, we believe that sound risk governance is the cornerstone of every resilient enterprise. Appointed across 7 of Malaysia's premier insurers, we provide independent, tailored risk advisory for Families, SMEs, and Listed Corporations nationwide.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a href="#products" className="inline-flex items-center justify-center bg-navy hover:bg-navy-light text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded transition-all shadow-md text-center">
                Explore Solutions
              </a>
              <a href="#contact" className="inline-flex items-center justify-center border border-navy/30 hover:border-navy text-navy font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded transition-all text-center">
                Contact Advisory Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Knowledge Hub - Latest Reports & Advisory Insights */}
      <section id="knowledge-hub" className="bg-[#f8f6f0] px-[5%] py-12 sm:py-16 md:py-20 border-t border-navy/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[10.5px] text-gold-dark tracking-[0.18em] uppercase mb-2 sm:mb-3">
              <BookOpen className="w-3.5 h-3.5 text-gold-dark" />
              Knowledge Hub & Insights
              <span className="w-6 h-px bg-gold-dark" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-navy font-bold leading-tight">
              Latest Advisory Reports
            </h3>
            <p className="text-slate text-xs sm:text-sm max-w-xl mt-2 leading-relaxed">
              In-depth analysis, regulatory updates, and practical guidance written by our risk advisory team.
            </p>
          </div>
          <Link 
            to="/knowledge" 
            className="inline-flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-widest text-navy font-bold hover:text-gold-dark transition-colors group bg-white px-5 py-3 rounded-md border border-navy/15 shadow-sm hover:border-gold-dark w-full sm:w-auto text-center"
          >
            Explore Knowledge Hub
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-gold-dark" />
          </Link>
        </div>

        {postsLoading ? (
          <div className="py-16 text-center bg-white rounded-xl border border-navy/5">
            <div className="animate-spin w-8 h-8 border-4 border-gold border-t-transparent rounded-full mx-auto mb-3" />
            <p className="text-navy/50 font-mono text-xs tracking-widest uppercase">Loading Latest Articles...</p>
          </div>
        ) : latestPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {latestPosts.slice(0, 3).map((post) => {
              const slugPath = post.slug?.current || post.slug || post._id;
              return (
                <Link 
                  key={post._id}
                  to={`/blog/${slugPath}`}
                  className="bg-white border border-navy/10 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-44 sm:h-48 overflow-hidden bg-navy/5">
                      {post.mainImage?.url ? (
                        <img 
                          src={post.mainImage.url} 
                          alt={post.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full bg-navy/90 flex items-center justify-center p-6 text-center">
                          <BookOpen className="w-10 h-10 text-gold/40" />
                        </div>
                      )}
                      <span className="absolute top-3 left-3 bg-navy/90 text-gold text-[10px] font-mono tracking-wider font-bold px-3 py-1 rounded-full uppercase shadow-md">
                        {post.category || 'Insight'}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-[11px] text-slate font-mono mb-3">
                        <Calendar className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                        <span>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recent'}</span>
                        <span>•</span>
                        <span className="text-navy/70 font-semibold truncate">{post.author?.name || 'Karwai Risk Management'}</span>
                      </div>
                      <h4 className="font-serif text-base sm:text-lg font-bold text-navy group-hover:text-gold-dark transition-colors leading-snug">
                        {post.title}
                      </h4>
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 pb-5 pt-1 flex items-center text-xs font-bold text-navy group-hover:text-gold-dark transition-colors border-t border-navy/5 mt-2">
                    Read Article <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-white p-6 sm:p-12 rounded-xl border border-navy/10 text-center max-w-2xl mx-auto shadow-sm">
            <BookOpen className="w-10 h-10 sm:w-12 sm:h-12 text-gold mx-auto mb-4 opacity-80" />
            <h4 className="font-serif text-lg sm:text-xl font-bold text-navy mb-2">Knowledge Hub & Risk Guides</h4>
            <p className="text-slate text-xs sm:text-sm mb-6 leading-relaxed">
              Explore our comprehensive guides, claims procedures, and market updates written by our risk advisory team.
            </p>
            <Link 
              to="/knowledge"
              className="inline-flex items-center justify-center gap-2 bg-navy text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded hover:bg-navy-light transition-all shadow-md w-full sm:w-auto"
            >
              Visit Knowledge Hub <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        )}
      </section>

      {/* Insurer Panel */}
      <div className="bg-white px-[5%] py-12 sm:py-16 md:py-20 border-y border-navy/10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-12">
          <div className="lg:w-1/4">
            <span className="text-[11px] text-slate tracking-[0.14em] uppercase font-mono block mb-2 sm:mb-4">Our Insurer Panel</span>
            <h3 className="font-serif text-xl sm:text-2xl text-navy font-bold leading-tight">Partnering with Malaysia's most trusted providers.</h3>
          </div>
          
          <div className="flex-1 w-full space-y-8 sm:space-y-12">
            {/* General Insurance */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-gold-dark tracking-widest uppercase bg-gold/10 px-3 py-1 rounded">General Insurance</span>
                <div className="h-px bg-navy/5 flex-1" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-0 border-y border-navy/5">
                {[
                  { name: 'GEGM', origin: 'Malaysia' },
                  { name: 'MSIG', origin: 'Japan' },
                  { name: 'Generali', origin: 'Italy' },
                  { name: 'CHUBB', origin: 'USA' },
                  { name: 'Etiqa', origin: 'Malaysia' }
                ].map((insurer, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center gap-1 p-4 sm:p-6 border-r border-b sm:border-b-0 border-navy/5 last:border-r-0 hover:bg-cream transition-all group">
                    <span className="text-base sm:text-xl font-bold text-navy tracking-widest group-hover:scale-105 transition-transform">{insurer.name}</span>
                    <span className="text-[8.5px] sm:text-[9px] text-slate tracking-widest uppercase">{insurer.origin}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Life Insurance */}
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-navy tracking-widest uppercase bg-navy/5 px-3 py-1 rounded">Life Insurance</span>
                <div className="h-px bg-navy/5 flex-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-y border-navy/5">
                {[
                  { name: 'HLA', fullName: 'Hong Leong Assurance', origin: 'Malaysia' },
                  { name: 'HLMT', fullName: 'Hong Leong MSIG Takaful', origin: 'Malaysia' }
                ].map((insurer, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 p-5 sm:p-8 border-r border-b sm:border-b-0 border-navy/5 last:border-r-0 hover:bg-cream transition-all group text-center sm:text-left">
                    <span className="text-xl sm:text-2xl font-bold text-navy tracking-widest">{insurer.name}</span>
                    <div className="flex flex-col items-center sm:items-start leading-none">
                      <span className="text-[10px] sm:text-[11px] font-bold text-navy/80 uppercase tracking-tight mb-1">{insurer.fullName}</span>
                      <span className="text-[8.5px] sm:text-[9px] text-slate tracking-widest uppercase">{insurer.origin}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section id="products" className="bg-white px-[5%] py-12 sm:py-16 md:py-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-6 mb-10 sm:mb-16">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[10.5px] text-gold tracking-[0.18em] uppercase mb-3 sm:mb-4">
              What We Offer
              <span className="w-6 h-px bg-gold" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-navy font-bold leading-tight">
              Access to a full range of general insurance<br className="hidden sm:inline" /> solutions across Malaysia.
            </h2>
          </div>
          <p className="text-slate text-xs sm:text-[14.5px] leading-relaxed max-w-[360px]">
            From specialized commercial risk to personal coverage, we source comprehensive insurance solutions through our extensive panel of leading insurers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-0 border-none md:border border-white/10">
          {products.map((product, idx) => {
            const isHiddenOnMobile = !showAllMobileProducts && idx >= 4;
            return (
              <motion.div 
                key={product.id || idx} 
                whileHover={{ scale: 1.02, zIndex: 10 }}
                className={`group relative p-6 sm:p-8 md:p-10 transition-all cursor-pointer bg-navy border border-white/10 md:border-white/5 rounded-xl md:rounded-none ${
                  product.featured ? 'lg:col-span-2' : ''
                } ${isHiddenOnMobile ? 'hidden md:block' : 'block'}`}
              >
                {product.isNew && (
                  <span className="absolute top-4 right-4 bg-gold text-navy text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">New</span>
                )}
                {product.isEmerging && (
                  <span className="absolute top-4 right-4 bg-gold-light text-navy text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">Emerging</span>
                )}
                
                <span className="font-mono text-[11px] tracking-widest mb-4 sm:mb-5 block text-gold-light">{product.id}</span>
                
                <motion.div 
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-5 sm:mb-6 transition-colors bg-white/10 group-hover:bg-gold group-hover:text-navy shadow-sm"
                >
                  {React.cloneElement(product.icon as React.ReactElement<{ className?: string }>, { 
                    className: "w-6 h-6 sm:w-7 sm:h-7 transition-colors text-gold-light group-hover:text-navy" 
                  })}
                </motion.div>
                
                <h3 className="font-serif text-lg sm:text-xl font-semibold mb-3 leading-tight text-white">{product.title}</h3>
                <p className="text-xs sm:text-[13.5px] leading-relaxed mb-6 text-white/60">{product.desc}</p>
                
                {product.tags && (
                  <div className="flex flex-wrap gap-2 mt-4 sm:mt-5">
                    {product.tags.map(tag => (
                      <span key={tag} className="text-[10px] sm:text-[11px] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border font-medium text-white/50 border-white/10">{tag}</span>
                    ))}
                  </div>
                )}

                <Link to={`/product/${product.slug}`} className="inline-flex items-center gap-2 mt-5 sm:mt-6 text-[12px] sm:text-[13px] font-semibold transition-all text-gold-light hover:text-white">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
                
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold scale-x-0 origin-left group-hover:scale-x-100 transition-transform" />
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Toggle Button for Summarized View */}
        <div className="mt-8 text-center md:hidden">
          <button
            type="button"
            onClick={() => setShowAllMobileProducts(!showAllMobileProducts)}
            className="inline-flex items-center justify-center gap-2.5 bg-navy text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl border border-gold/40 shadow-lg hover:bg-navy-light hover:border-gold transition-all w-full sm:w-auto group"
          >
            {showAllMobileProducts ? (
              <>
                <span>Show Famous Policies Only</span>
                <ChevronUp className="w-4 h-4 text-gold group-hover:-translate-y-0.5 transition-transform" />
              </>
            ) : (
              <>
                <span>Click for More Insurance Policies ({products.length - 4} More)</span>
                <ChevronDown className="w-4 h-4 text-gold animate-bounce" />
              </>
            )}
          </button>
        </div>
      </section>

      {/* Service Partnerships & Interactive Why Us Section */}
      <WhyUsInteractive />

      {/* Contact & Quote Section */}
      <section id="contact" className="relative bg-gradient-to-b from-slate-50 via-white to-blue-50/30 text-gray-900 px-[5%] py-14 sm:py-20 md:py-28 overflow-hidden border-t border-slate-200/80">
        {/* Soft Ambient Glow Elements */}
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-amber-100/40 rounded-full blur-[120px] pointer-events-none" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.03] pointer-events-none mix-blend-multiply" 
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600')` }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Value Prop & Direct Channels */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] text-navy-mid tracking-[0.2em] uppercase mb-3 sm:mb-4 font-bold bg-white border border-slate-200/90 px-3.5 py-1.5 rounded-full shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                GET IN TOUCH
              </div>
              
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-navy font-bold leading-[1.15] mb-4 tracking-tight">
                Ready to protect what<br />you've <span className="italic text-navy-light font-medium underline decoration-gold/50 decoration-wavy decoration-1 underline-offset-4">built</span>?
              </h2>
              
              {/* Integrity Value Proposition Banner */}
              <div className="relative overflow-hidden bg-gradient-to-r from-navy via-navy-mid to-navy text-white p-5 rounded-2xl shadow-md border border-gold/30 my-5">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/15 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-start gap-3.5 relative z-10">
                  <div className="w-9 h-9 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold shrink-0 mt-0.5 shadow-xs">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-serif text-sm sm:text-base font-bold text-white leading-snug">
                      As an agency who prioritises integrity: We only advise what is needed!
                    </p>
                    <p className="text-[12px] sm:text-[13px] text-white/80 mt-1 font-light">
                      No bloated insurance plans or pushy sales. Direct, transparent advisory tailored to your business risk.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Interactive Contact Cards */}
            <div className="flex flex-col gap-3 sm:gap-3.5">
              {[
                { 
                  icon: <Phone className="w-4 h-4" />, 
                  label: "Direct Phone Call", 
                  text: "+6017-983 5873", 
                  href: "tel:+60179835873" 
                },
                { 
                  icon: <MessageSquare className="w-4 h-4" />, 
                  label: "WhatsApp Fast Response", 
                  text: "+6017-983 5873", 
                  href: "https://wa.me/60179835873?text=Hi%20Karwai%20Risks%2C%20I%20would%20like%20to%20enquire%20about%20insurance%20coverage." 
                },
                { 
                  icon: <Mail className="w-4 h-4" />, 
                  label: "Email Advisory Desk", 
                  links: [
                    { text: "karwairisks@gmail.com", href: "mailto:karwairisks@gmail.com" },
                    { text: "yuming@wkwconsultancy.com", href: "mailto:yuming@wkwconsultancy.com" }
                  ],
                  href: null
                },
                { 
                  icon: <MapPin className="w-4 h-4" />, 
                  label: "Headquarters", 
                  text: "Penang Island, Malaysia (Serving Nationwide)", 
                  href: null 
                },
                { 
                  icon: <Clock className="w-4 h-4" />, 
                  label: "Consultation Hours", 
                  text: "Mon – Fri, 8:30am – 5:30pm (MYT)", 
                  href: null 
                }
              ].map((item, idx) => {
                const Content = (
                  <div className="flex items-center gap-3.5 text-gray-800 text-xs sm:text-sm font-medium bg-white border border-slate-200/90 p-3 sm:p-3.5 rounded-2xl shadow-xs hover:border-navy-light/60 hover:shadow-md transition-all group">
                    <div className="w-[38px] h-[38px] rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-navy-light group-hover:bg-navy group-hover:text-white group-hover:border-navy transition-colors shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-medium">{item.label}</span>
                      {'links' in item && item.links ? (
                        <div className="flex flex-col gap-0.5 mt-0.5">
                          {item.links.map((linkItem) => (
                            <a
                              key={linkItem.href}
                              href={linkItem.href}
                              className="font-semibold text-navy hover:text-navy-light hover:underline transition-colors truncate"
                            >
                              {linkItem.text}
                            </a>
                          ))}
                        </div>
                      ) : (
                        <span className="font-semibold text-navy group-hover:text-navy-light transition-colors truncate">{item.text}</span>
                      )}
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={idx} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                    {Content}
                  </a>
                ) : (
                  <div key={idx}>{Content}</div>
                );
              })}
            </div>
          </div>
          
          {/* Right Column: High-Converting, Bright Free Quote Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-9 md:p-10 shadow-xl shadow-slate-900/5 relative overflow-hidden">
            {/* Top Accent Gradient Ribbon */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-navy via-navy-light to-gold" />
            
            {/* Form Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-slate-100">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-mono font-bold text-navy-light uppercase tracking-wider mb-1.5">
                  <Clock className="w-3 h-3 text-navy-light" /> Quick Response
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-navy font-bold">Request a Free Quote</h3>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 font-bold bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/80 w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> 
                100% Free Advisory
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-700 tracking-wider uppercase font-mono font-bold flex items-center justify-between">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    required 
                    name="name" 
                    type="text" 
                    placeholder="e.g. Ahmad bin Razak" 
                    className="w-full bg-slate-50/70 border border-slate-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-navy-light focus:bg-white focus:ring-4 focus:ring-navy-light/10 transition-all placeholder:text-slate-400 text-xs sm:text-sm font-medium" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-700 tracking-wider uppercase font-mono font-bold flex items-center justify-between">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    required 
                    name="company" 
                    type="text" 
                    placeholder="e.g. ABC Trading Sdn Bhd" 
                    className="w-full bg-slate-50/70 border border-slate-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-navy-light focus:bg-white focus:ring-4 focus:ring-navy-light/10 transition-all placeholder:text-slate-400 text-xs sm:text-sm font-medium" 
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-700 tracking-wider uppercase font-mono font-bold flex items-center justify-between">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input 
                    required 
                    name="phone" 
                    type="tel" 
                    placeholder="e.g. 012-345 6789" 
                    className="w-full bg-slate-50/70 border border-slate-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-navy-light focus:bg-white focus:ring-4 focus:ring-navy-light/10 transition-all placeholder:text-slate-400 text-xs sm:text-sm font-medium" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-700 tracking-wider uppercase font-mono font-bold flex items-center justify-between">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input 
                    required 
                    name="email" 
                    type="email" 
                    placeholder="e.g. you@company.com" 
                    className="w-full bg-slate-50/70 border border-slate-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-navy-light focus:bg-white focus:ring-4 focus:ring-navy-light/10 transition-all placeholder:text-slate-400 text-xs sm:text-sm font-medium" 
                  />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[11px] text-slate-700 tracking-wider uppercase font-mono font-bold flex items-center justify-between">
                  Business Industry <span className="text-red-500">*</span>
                </label>
                <input 
                  required 
                  name="industry" 
                  type="text" 
                  placeholder="e.g. Manufacturing, Logistics, F&B, Retail, Healthcare..." 
                  className="w-full bg-slate-50/70 border border-slate-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-navy-light focus:bg-white focus:ring-4 focus:ring-navy-light/10 transition-all placeholder:text-slate-400 text-xs sm:text-sm font-medium" 
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[11px] text-slate-700 tracking-wider uppercase font-mono font-bold flex items-center justify-between">
                  Type of Coverage Required <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select 
                    required 
                    name="coverage" 
                    className="w-full bg-slate-50/70 border border-slate-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-navy-light focus:bg-white focus:ring-4 focus:ring-navy-light/10 transition-all appearance-none text-xs sm:text-sm font-medium cursor-pointer"
                  >
                    <option value="" disabled className="bg-white text-gray-900">Select primary coverage type</option>
                    {products.map(prod => (
                      <option key={prod.slug} value={prod.title} className="bg-white text-gray-900">
                        {prod.title}
                      </option>
                    ))}
                    <option value="Multiple / Not Sure" className="bg-white text-gray-900">Multiple / Comprehensive Audit Required</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
              
              <div className="space-y-1.5 pb-1">
                <label className="text-[11px] text-slate-700 tracking-wider uppercase font-mono font-bold">
                  Tell Us More <span className="text-slate-400 font-normal normal-case">(Optional)</span>
                </label>
                <textarea 
                  name="message" 
                  placeholder="Briefly describe your company size, main assets, or any particular risks you want advice on..." 
                  className="w-full bg-slate-50/70 border border-slate-200 text-gray-900 px-4 py-3 rounded-xl outline-none focus:border-navy-light focus:bg-white focus:ring-4 focus:ring-navy-light/10 transition-all placeholder:text-slate-400 min-h-[85px] resize-y text-xs sm:text-sm font-medium" 
                />
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-start gap-4 py-1 text-[11px] text-slate-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-navy-light" /> PDPA 2010 Protected
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> No hidden fees
                </span>
              </div>
              
              <button 
                type="submit" 
                disabled={formStatus !== 'idle'}
                className={`w-full py-4 rounded-xl font-bold text-xs sm:text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-2.5 shadow-lg group ${
                  formStatus === 'submitted' 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-gradient-to-r from-navy via-navy-mid to-navy hover:from-navy-mid hover:to-navy-light text-white shadow-navy/20 hover:shadow-xl hover:shadow-navy/30'
                }`}
              >
                {formStatus === 'idle' && (
                  <>
                    <span>Submit Free Quote Request</span>
                    <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                {formStatus === 'submitting' && "Sending Enquiry..."}
                {formStatus === 'submitted' && (
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-white" />
                      Redirecting to WhatsApp...
                    </div>
                    <span className="text-[10px] normal-case font-normal opacity-85 underline mt-1">
                      Click here if not redirected
                    </span>
                  </div>
                )}
              </button>

              <p className="text-[10.5px] text-slate-500 text-center leading-relaxed">
                By submitting this form, you agree to our <Link to="/privacy-policy" className="font-semibold text-navy hover:text-navy-light underline transition-colors">Privacy Policy</Link>. We never sell or share your personal data.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
