import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ChevronRight, Calendar, User, 
  Tag, Search 
} from 'lucide-react';
import { useSanityData } from '../context/SanityContext';

export default function Blog() {
  const { posts, loading } = useSanityData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string | null>(null);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = !searchQuery || 
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCat || post.category === selectedCat;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero Header */}
      <section className="bg-navy py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 hero-bg-grid opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5 font-mono text-[10px] text-gold tracking-[0.18em] uppercase mb-6">
              <span className="w-8 h-px bg-gold" />
              Knowledge Hub
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-8 leading-tight">
              Insights &<br />
              <em className="italic text-gold-light not-italic">Expertise.</em>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
              Helping you navigate the complex world of insurance in Malaysia. From regulatory updates to risk management guides.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {loading && posts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="animate-spin w-8 h-8 border-4 border-gold border-t-transparent rounded-full mb-4" />
                <p className="text-navy/40 font-mono text-xs tracking-widest uppercase">Loading Articles...</p>
              </div>
            )}

            {!loading && filteredPosts.length === 0 && (
              <div className="text-center py-20 bg-white rounded-2xl border border-navy/5 p-10">
                <p className="text-navy/60 font-serif text-lg">No articles found matching your criteria.</p>
                {selectedCat && (
                  <button 
                    onClick={() => setSelectedCat(null)} 
                    className="mt-4 text-xs font-mono text-gold font-bold uppercase tracking-widest hover:underline"
                  >
                    Clear Filter
                  </button>
                )}
              </div>
            )}

            {filteredPosts.map((post, idx) => (
              <motion.article 
                key={post._id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden border border-navy/5 shadow-sm hover:shadow-xl transition-all group"
              >
                {post.mainImage?.url && (
                  <div className="aspect-[2/1] overflow-hidden">
                    <img 
                      src={post.mainImage.url} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
                <div className="p-6 md:p-10">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-mono text-gold tracking-widest uppercase mb-6">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} /> 
                      {new Date(post.publishedAt).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    {post.category && (
                      <span className="flex items-center gap-1.5"><Tag size={12} /> {post.category}</span>
                    )}
                    {post.author?.name && (
                      <span className="flex items-center gap-1.5"><User size={12} /> {post.author.name}</span>
                    )}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy mb-4 group-hover:text-gold transition-colors">
                    <Link to={`/blog/${post.slug.current}`}>{post.title}</Link>
                  </h2>
                  {post.excerpt && (
                    <p className="text-slate leading-relaxed mb-8">
                      {post.excerpt}
                    </p>
                  )}
                  <Link to={`/blog/${post.slug.current}`} className="inline-flex items-center gap-2 text-navy font-bold text-xs tracking-widest uppercase hover:text-gold transition-colors">
                    Read Full Article <ChevronRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="space-y-12">
            {/* Search */}
            <div className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-navy mb-6">Search Articles</h3>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-cream border border-navy/5 px-4 py-3 rounded-lg outline-none focus:border-gold transition-colors text-sm"
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-navy/20" size={18} />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white p-8 rounded-2xl border border-navy/5 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-navy mb-6">Categories</h3>
              <ul className="space-y-3">
                {['Claims', 'Explanation', 'Risk Alert', 'Buying Guide'].map(cat => {
                  const count = posts.filter(p => p.category === cat).length;
                  const isSelected = selectedCat === cat;
                  return (
                    <li key={cat}>
                      <button 
                        onClick={() => setSelectedCat(isSelected ? null : cat)}
                        className={`w-full text-sm flex items-center justify-between group transition-colors text-left ${isSelected ? 'text-gold font-bold' : 'text-slate hover:text-gold'}`}
                      >
                        {cat}
                        <span className={`text-[10px] px-2 py-0.5 rounded-full transition-colors ${isSelected ? 'bg-gold text-white font-bold' : 'bg-navy/5 text-navy/40 group-hover:bg-gold/10 group-hover:text-gold'}`}>
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="bg-navy p-10 rounded-2xl text-white">
              <h3 className="text-xl font-serif font-bold mb-4">Stay Informed</h3>
              <p className="text-white/60 text-sm mb-8 leading-relaxed">
                Get the latest insurance insights and regulatory updates delivered to your inbox.
              </p>
              <div className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded outline-none focus:border-gold transition-colors placeholder:text-white/20 text-sm"
                />
                <button className="w-full bg-gold text-white py-3.5 rounded font-bold text-xs tracking-widest uppercase hover:bg-gold-light transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
