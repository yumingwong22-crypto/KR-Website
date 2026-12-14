import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Filter, Calendar, User, ChevronRight, 
  ArrowRight, BookOpen, ShieldCheck, 
  FileText, MessageSquare, Phone, Mail, Clock, CheckCircle2
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useSanityData } from '../context/SanityContext';
import { claimsProcess } from '../data/knowledge';

export type SanityBlogPost = {
  _id?: string;
  slug: { current: string };
  title: string;
  excerpt?: string;
  publishedAt: string;
  author?: { name: string };
  category?: string;
  mainImage?: { url: string };
};

export default function KnowledgeHub() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'insights' | 'guides'>('insights');
  const { posts: blogPosts, loading, error } = useSanityData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Explanation', 'Risk Alert', 'Buying Guide', 'Claims'];

  useEffect(() => {
    if (location.pathname === '/insights') {
      setActiveTab('insights');
      setSelectedCategory('All');
    } else if (location.pathname === '/guides' || location.pathname === '/claims') {
      setActiveTab('guides');
      setSelectedCategory('All');
    } else if (location.pathname === '/blog' || location.pathname === '/knowledge') {
      setActiveTab('insights');
    }
    
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    if (cat && categories.includes(cat)) {
      setSelectedCategory(cat);
    }
  }, [location.pathname, location.search]);

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    
    let matchesTab = true;
    if (activeTab === 'insights') {
      // In Expert Insights, we show all categories as requested
      matchesTab = true;
    } else {
      // Guides & Claims Articles (currently hidden in JSX)
      matchesTab = post.category === 'Buying Guide' || post.category === 'Claims';
    }

    return matchesSearch && matchesCategory && matchesTab;
  });

  return (
    <div className="bg-cream min-h-screen w-full max-w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-navy py-12 md:py-24 relative overflow-hidden w-full">
        <div className="absolute inset-0 hero-bg-grid opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12">
          <div className="w-full">
            <div className="flex items-center gap-2.5 font-mono text-[10px] text-gold tracking-[0.18em] uppercase mb-6">
              <span className="w-8 h-px bg-gold" />
              Knowledge Hub v1.2 (Configured: xwrcowon)
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-8 leading-tight">
              Presenting Claims Scenarios and<br className="hidden sm:block" />
              <em className="italic text-gold-light not-italic"> Current Market Conditions.</em>
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
              Stay informed about the factors that may affect insurers and your coverage. We provide real-world scenarios and expert analysis to help you navigate the complex insurance landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="sticky top-[72px] z-30 bg-white border-b border-navy/5 shadow-sm overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="flex gap-4 sm:gap-8 justify-start sm:justify-center overflow-x-auto scrollbar-hide py-0">
            <button 
              onClick={() => setActiveTab('insights')}
              className={`py-6 text-sm font-bold tracking-widest uppercase transition-all relative ${activeTab === 'insights' ? 'text-navy' : 'text-navy/40 hover:text-navy/60'}`}
            >
              Expert Insights
              {activeTab === 'insights' && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />
              )}
            </button>
            <button 
              onClick={() => setActiveTab('guides')}
              className={`py-6 text-sm font-bold tracking-widest uppercase transition-all relative ${activeTab === 'guides' ? 'text-navy' : 'text-navy/40 hover:text-navy/60'}`}
            >
              Guides & Claims
              {activeTab === 'guides' && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 py-12 md:py-16">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col lg:grid lg:grid-cols-3 gap-16"
          >
              {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-16">
              {activeTab === 'guides' ? (
                <div className="space-y-20 pb-16">
                  {/* How to Notify */}
                  <section>
                    <h2 className="text-3xl font-serif font-bold text-navy mb-10">How to Notify a Claim</h2>
                    <div className="space-y-8">
                      {claimsProcess.steps.map((step, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row gap-4 sm:gap-6 group">
                          <div className="w-12 h-12 rounded-full bg-white border-2 border-gold flex items-center justify-center text-white font-serif font-bold text-xl shrink-0 group-hover:bg-gold transition-colors">
                            {idx + 1}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-navy mb-2">{step.title}</h3>
                            <p className="text-slate leading-relaxed">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Document Checklist */}
                  <section className="bg-white p-6 md:p-12 rounded-2xl border border-navy/5 shadow-sm">
                    <h2 className="text-3xl font-serif font-bold text-navy mb-10 flex items-center gap-4">
                      <FileText className="text-gold" size={32} />
                      What Documents to Prepare
                    </h2>
                    <div className="grid md:grid-cols-2 gap-10">
                      {claimsProcess.documents.map((category, idx) => (
                        <div key={idx}>
                          <h3 className="text-lg font-bold text-navy mb-4 border-b border-navy/5 pb-2">{category.type}</h3>
                          <ul className="space-y-3">
                            {category.docs.map((doc, dIdx) => (
                              <li key={dIdx} className="text-sm text-slate flex items-start gap-2">
                                <CheckCircle2 className="text-gold-light mt-0.5" size={14} />
                                {doc}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              ) : (
                /* Articles Section - Only in Insights Tab */
                <div className="space-y-12">
                  {/* Search & Filter */}
                  <div className="flex flex-col md:flex-row gap-6 bg-white p-4 sm:p-6 rounded-xl border border-navy/5 shadow-sm">
                    <div className="relative flex-1">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30" size={18} />
                      <input 
                        type="text" 
                        placeholder={`Search ${activeTab === 'insights' ? 'insights' : 'guides'}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-cream/50 border border-navy/5 rounded-lg focus:outline-none focus:border-gold transition-colors text-sm"
                      />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide max-w-full">
                      {categories.map(cat => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-navy text-white' : 'bg-cream text-navy/60 hover:bg-navy/5'}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Post Grid */}
                  <div className="grid gap-12">
                    {loading ? (
                      <div className="text-center py-20">
                        <div className="animate-spin w-8 h-8 border-4 border-gold border-t-transparent rounded-full mx-auto mb-4" />
                        <p className="text-navy/40 font-mono text-xs tracking-widest uppercase">Loading Articles...</p>
                      </div>
                    ) : error ? (
                      <div className="text-center py-20 bg-white rounded-2xl border border-red-100 p-10">
                        <ShieldCheck className="mx-auto text-red-400 mb-4" size={48} />
                        <h3 className="text-xl font-serif font-bold text-navy">
                          {error === 'CORS_ERROR' ? 'CORS Configuration Required' : 'Connection Error'}
                        </h3>
                        <p className="text-slate mt-2 max-w-md mx-auto">
                          {error === 'CORS_ERROR' 
                            ? 'Your Sanity project needs to allow requests from this domain.' 
                            : `Error: ${error}`}
                        </p>
                        
                        {error === 'CORS_ERROR' && (
                          <div className="mt-8 p-6 bg-cream rounded-xl text-left border border-navy/5">
                            <p className="text-xs font-bold text-navy uppercase tracking-widest mb-4">How to fix this:</p>
                            <ol className="text-xs text-slate space-y-3 list-decimal pl-4">
                              <li>Log in to <a href="https://www.sanity.io/manage" target="_blank" rel="noopener noreferrer" className="text-gold font-bold hover:underline">sanity.io/manage</a></li>
                              <li>Select your project (<strong>xwrcowon</strong>)</li>
                              <li>Go to <strong>API</strong> settings tab</li>
                              <li>Under <strong>CORS Origins</strong>, click "Add CORS origin"</li>
                              <li>Add these two URLs (allow credentials):
                                <div className="mt-2 p-2 bg-white rounded border border-navy/5 font-mono text-[10px] break-all select-all">
                                  https://ais-dev-ba7lgofpxzqecuz77n74k5-624022208111.asia-east1.run.app
                                </div>
                                <div className="mt-1 p-2 bg-white rounded border border-navy/5 font-mono text-[10px] break-all select-all">
                                  https://ais-pre-ba7lgofpxzqecuz77n74k5-624022208111.asia-east1.run.app
                                </div>
                              </li>
                            </ol>
                          </div>
                        )}
                      </div>
                    ) : filteredPosts.length > 0 ? (
                      filteredPosts.map((post) => (
                        <motion.article 
                          key={post._id}
                          layout
                          className="group bg-white rounded-2xl overflow-hidden border border-navy/5 shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                          <Link to={`/blog/${post.slug.current}`} className="block">
                            <div className="aspect-[21/9] overflow-hidden relative">
                              <img 
                                src={post.mainImage?.url || `https://picsum.photos/seed/${post._id}/800/400`} 
                                alt={post.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-6 left-6">
                                <span className={`text-white text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-full uppercase shadow-lg ${
                                  post.category === 'Buying Guide' || post.category === 'Claims' ? 'bg-white' : 'bg-gold'
                                }`}>
                                  {post.category || 'Insight'}
                                </span>
                              </div>
                            </div>
                            <div className="p-6 md:p-10">
                              <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-6 gap-y-3 text-[11px] font-mono text-navy/40 uppercase tracking-widest mb-6">
                                <span className="flex items-center gap-2"><Calendar size={14} className="text-gold" /> {new Date(post.publishedAt).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                <span className="flex items-center gap-2"><User size={14} className="text-gold" /> {post.author?.name || 'Karwai Risk Consultancy PLT'}</span>
                              </div>
                              <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy mb-4 group-hover:text-gold transition-colors leading-tight">
                                {post.title}
                              </h2>
                              <p className="text-slate leading-relaxed mb-8 line-clamp-2">
                                {post.excerpt}
                              </p>
                              <div className="flex items-center gap-2 text-navy font-bold text-xs tracking-widest uppercase group-hover:gap-4 transition-all">
                                Read Full Insight <ArrowRight size={16} className="text-gold" />
                              </div>
                            </div>
                          </Link>
                        </motion.article>
                      ))
                    ) : (
                      <div className="text-center py-20 bg-white rounded-2xl border border-navy/5">
                        <BookOpen className="mx-auto text-navy/10 mb-4" size={48} />
                        <h3 className="text-xl font-serif font-bold text-navy">No articles found</h3>
                        <p className="text-slate mt-2">Try adjusting your search or category filter.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Column */}
            <aside className="space-y-12">
              {activeTab === 'guides' ? (
                <div className="bg-navy p-10 rounded-2xl text-white sticky top-28">
                  <h3 className="text-2xl font-serif font-bold mb-8">Contact Us Any Time</h3>
                  <p className="text-white/60 text-sm mb-10 leading-relaxed">
                    We will respond as soon as possible. If you are our client, we will help out to the best of our ability. We have faced countless claims cases and our experience is valuable to anybody.
                  </p>
                  <div className="space-y-6">
                    <a href="https://wa.me/60179835873" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all">
                        <MessageSquare size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-widest text-white/40">WhatsApp Hotline</div>
                        <div className="text-lg font-bold">+6017-983 5873</div>
                      </div>
                    </a>
                    <a href="tel:+60179835873" className="flex items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all">
                        <Phone size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-widest text-white/40">Direct Call</div>
                        <div className="text-lg font-bold">+6017-983 5873</div>
                      </div>
                    </a>
                    <div className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold shrink-0">
                        <Mail size={20} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Email Advisory</div>
                        <a href="mailto:karwairisks@gmail.com" className="block text-sm font-bold text-white hover:text-gold transition-colors truncate">
                          karwairisks@gmail.com
                        </a>
                        <a href="mailto:yuming@wkwconsultancy.com" className="block text-sm font-bold text-white/80 hover:text-gold transition-colors truncate mt-0.5">
                          yuming@wkwconsultancy.com
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="mt-12 pt-12 border-t border-white/10">
                    <h4 className="text-[10px] font-mono text-gold tracking-widest uppercase mb-6">Claims Advocacy</h4>
                    <p className="text-xs text-white/40 leading-relaxed">
                      We act as your advocate, not the insurer's. We ensure that your claim is processed fairly and that you receive the maximum settlement you are entitled to under your policy.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-white p-10 rounded-2xl border border-navy/5 shadow-sm sticky top-28">
                  <h3 className="text-lg font-serif font-bold text-navy mb-6">Recent Articles</h3>
                  <div className="space-y-6">
                    {blogPosts.slice(0, 5).map(article => (
                      <Link 
                        key={article._id} 
                        to={`/blog/${article.slug.current}`}
                        className="block group"
                      >
                        <h4 className="text-sm font-bold text-navy group-hover:text-gold transition-colors leading-tight mb-1">
                          {article.title}
                        </h4>
                        <div className="text-[10px] text-navy/40 uppercase tracking-widest flex items-center gap-2">
                          Read Story <ChevronRight size={10} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
