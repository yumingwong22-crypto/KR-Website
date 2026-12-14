import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, X, ChevronRight, Shield, FileText, Factory, 
  BookOpen, Sparkles, CornerDownLeft, ArrowUpDown, Tag
} from 'lucide-react';
import { products } from '../data/products';
import { industries } from '../data/industries';
import { blogPosts as localBlogPosts } from '../data/knowledge';
import { useSanityData } from '../context/SanityContext';

export type SearchCategoryFilter = 'all' | 'products' | 'articles' | 'industries';

export interface SearchResultItem {
  id: string;
  type: 'product' | 'article' | 'industry';
  title: string;
  subtitle: string;
  category: string;
  url: string;
  badgeLabel: string;
  tags?: string[];
  date?: string;
  author?: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_SUGGESTIONS = [
  { label: 'Contractors All Risk', query: 'Contractors All Risk' },
  { label: 'Commercial Fire', query: 'Commercial Fire' },
  { label: 'Public & Products Liability', query: 'Liability' },
  { label: 'Marine Cargo', query: 'Marine Cargo' },
  { label: 'Underinsured Risk', query: 'Underinsured' },
  { label: 'Employee Benefits', query: 'Employee Benefits' },
  { label: 'Manufacturing', query: 'Manufacturing' },
  { label: 'Life & Business', query: 'Life & Business' },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SearchCategoryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { posts: sanityPosts } = useSanityData();

  // Focus input whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveFilter('all');
      setSelectedIndex(0);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Combine and index all existing content
  const allSearchItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    // 1. Commercial Insurance Products
    products.forEach((p) => {
      items.push({
        id: `prod-${p.id}`,
        type: 'product',
        title: p.title,
        subtitle: p.desc,
        category: p.category,
        url: `/product/${p.slug}`,
        badgeLabel: 'Insurance Product',
        tags: [
          ...(p.tags || []),
          ...(p.whoNeedsIt || []),
          ...(p.whatItCovers || [])
        ],
      });
    });

    // Special Product: Life & Business Insurance
    items.push({
      id: 'prod-life-business',
      type: 'product',
      title: 'Life & Business Insurance Solutions',
      subtitle: 'Keyman insurance, buy-sell agreements, corporate continuity, and executive legacy planning.',
      category: 'Corporate Continuity',
      url: '/life-insurance',
      badgeLabel: 'Insurance Product',
      tags: ['Keyman', 'Buy-Sell', 'Life', 'Continuity', 'Executive', 'Partnership'],
    });

    // 2. Sanity Blog Posts & Articles
    const seenSlugs = new Set<string>();
    if (sanityPosts && sanityPosts.length > 0) {
      sanityPosts.forEach((post) => {
        const slug = post.slug?.current;
        if (slug) {
          seenSlugs.add(slug);
          items.push({
            id: `post-${post._id || slug}`,
            type: 'article',
            title: post.title,
            subtitle: post.excerpt || 'Practical insight on corporate insurance and risk advisory in Malaysia.',
            category: post.category || 'Article',
            url: `/blog/${slug}`,
            badgeLabel: 'Article & Insight',
            author: post.author?.name || 'Karwai Risk Consultancy PLT',
            date: post.publishedAt,
            tags: [post.category || 'Insights', 'Malaysia Insurance'],
          });
        }
      });
    }

    // 3. Fallback Knowledge Blog Posts
    localBlogPosts.forEach((post) => {
      if (!seenSlugs.has(post.slug)) {
        seenSlugs.add(post.slug);
        items.push({
          id: `local-post-${post.id}`,
          type: 'article',
          title: post.title,
          subtitle: post.excerpt,
          category: post.category,
          url: `/blog/${post.slug}`,
          badgeLabel: 'Buying Guide',
          author: post.author,
          date: post.date,
          tags: [post.category, 'Guide'],
        });
      }
    });

    // 4. Industry Solutions
    industries.forEach((ind) => {
      items.push({
        id: `ind-${ind.id}`,
        type: 'industry',
        title: ind.title,
        subtitle: ind.desc,
        category: 'Industry Advisory',
        url: `/industry/${ind.slug}`,
        badgeLabel: 'Industry Solution',
        tags: ind.recommendedCovers,
      });
    });

    return items;
  }, [sanityPosts]);

  // Filter and rank search results
  const filteredResults = useMemo(() => {
    let list = allSearchItems;

    // Filter by type tab if not 'all'
    if (activeFilter === 'products') {
      list = list.filter((i) => i.type === 'product');
    } else if (activeFilter === 'articles') {
      list = list.filter((i) => i.type === 'article');
    } else if (activeFilter === 'industries') {
      list = list.filter((i) => i.type === 'industry');
    }

    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return list;
    }

    const terms = trimmed.split(/\s+/).filter(Boolean);

    // Score items
    const scored = list
      .map((item) => {
        const titleLower = item.title.toLowerCase();
        const subtitleLower = item.subtitle.toLowerCase();
        const categoryLower = item.category.toLowerCase();
        const tagsJoined = (item.tags || []).join(' ').toLowerCase();

        let score = 0;
        let matchesAllTerms = true;

        for (const term of terms) {
          const inTitle = titleLower.includes(term);
          const inCategory = categoryLower.includes(term);
          const inSubtitle = subtitleLower.includes(term);
          const inTags = tagsJoined.includes(term);

          if (!inTitle && !inCategory && !inSubtitle && !inTags) {
            matchesAllTerms = false;
            break;
          }

          if (inTitle) {
            score += titleLower.startsWith(term) ? 100 : 50;
          }
          if (inCategory) score += 30;
          if (inTags) score += 20;
          if (inSubtitle) score += 10;
        }

        // Exact match bonus
        if (titleLower === trimmed) score += 200;

        return { item, score, matchesAllTerms };
      })
      .filter((res) => res.matchesAllTerms)
      .sort((a, b) => b.score - a.score)
      .map((res) => res.item);

    return scored;
  }, [allSearchItems, query, activeFilter]);

  // Counts for tabs
  const counts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const terms = trimmed.split(/\s+/).filter(Boolean);

    const matchesQuery = (item: SearchResultItem) => {
      if (terms.length === 0) return true;
      const titleLower = item.title.toLowerCase();
      const subtitleLower = item.subtitle.toLowerCase();
      const categoryLower = item.category.toLowerCase();
      const tagsJoined = (item.tags || []).join(' ').toLowerCase();

      return terms.every(
        (t) =>
          titleLower.includes(t) ||
          categoryLower.includes(t) ||
          subtitleLower.includes(t) ||
          tagsJoined.includes(t)
      );
    };

    const matching = allSearchItems.filter(matchesQuery);

    return {
      all: matching.length,
      products: matching.filter((i) => i.type === 'product').length,
      articles: matching.filter((i) => i.type === 'article').length,
      industries: matching.filter((i) => i.type === 'industry').length,
    };
  }, [allSearchItems, query]);

  // Reset selectedIndex when results or filter changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredResults, activeFilter]);

  // Handle item selection and navigation
  const handleSelect = (item: SearchResultItem) => {
    onClose();
    navigate(item.url);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length > 0 ? (prev + 1) % filteredResults.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length > 0
            ? (prev - 1 + filteredResults.length) % filteredResults.length
            : 0
        );
      } else if (e.key === 'Enter') {
        if (filteredResults.length > 0 && filteredResults[selectedIndex]) {
          e.preventDefault();
          handleSelect(filteredResults[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex]);

  // Scroll active item into view
  useEffect(() => {
    if (resultsContainerRef.current) {
      const activeEl = resultsContainerRef.current.querySelector(
        `[data-index="${selectedIndex}"]`
      ) as HTMLElement | null;
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[100] flex items-start justify-center pt-12 sm:pt-20 px-4 pb-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Search products and articles"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-[#060D19]/85 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-[#0D1F38] border border-gold/30 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Search Input Bar */}
          <div className="relative flex items-center px-5 py-4 border-b border-white/10 bg-navy/90">
            <Search className="w-5 h-5 text-gold flex-shrink-0 mr-3" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search insurance products, liability, marine, or blog posts..."
              className="w-full bg-transparent text-white placeholder-white/40 text-base sm:text-lg outline-none font-sans"
              spellCheck={false}
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 rounded-md text-white/40 hover:text-white hover:bg-white/10 transition-colors mr-2"
                aria-label="Clear search input"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-2 py-1 rounded bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 text-xs font-mono transition-colors"
            >
              ESC
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 px-5 py-2.5 bg-[#091526] border-b border-white/5 overflow-x-auto text-xs font-medium">
            <span className="text-white/40 text-[11px] uppercase tracking-wider font-mono mr-1 hidden sm:inline">
              Filter:
            </span>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeFilter === 'all'
                  ? 'bg-gold text-white font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>All</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeFilter === 'all' ? 'bg-navy/20 text-navy' : 'bg-white/10 text-white/60'
              }`}>
                {counts.all}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('products')}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeFilter === 'products'
                  ? 'bg-gold text-white font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Shield className="w-3 h-3" />
              <span>Products</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeFilter === 'products' ? 'bg-navy/20 text-navy' : 'bg-white/10 text-white/60'
              }`}>
                {counts.products}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('articles')}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeFilter === 'articles'
                  ? 'bg-gold text-white font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-3 h-3" />
              <span>Articles & Guides</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeFilter === 'articles' ? 'bg-navy/20 text-navy' : 'bg-white/10 text-white/60'
              }`}>
                {counts.articles}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('industries')}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeFilter === 'industries'
                  ? 'bg-gold text-white font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Factory className="w-3 h-3" />
              <span>Industries</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeFilter === 'industries' ? 'bg-navy/20 text-navy' : 'bg-white/10 text-white/60'
              }`}>
                {counts.industries}
              </span>
            </button>
          </div>

          {/* Results Container */}
          <div
            ref={resultsContainerRef}
            className="flex-1 overflow-y-auto px-3 py-3 divide-y divide-white/5"
            style={{ maxHeight: '52vh' }}
          >
            {/* Empty search: Popular queries suggestion */}
            {!query.trim() && (
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 text-gold font-mono text-[11px] tracking-widest uppercase mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Popular & Suggested Searches</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {POPULAR_SUGGESTIONS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setQuery(item.query);
                        inputRef.current?.focus();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-gold/50 hover:bg-white/10 text-white/80 hover:text-white text-xs font-medium transition-all text-left"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="text-white/40 text-[11px] font-mono uppercase tracking-wider mb-2">
                  Browse All Core Coverage
                </div>
              </div>
            )}

            {/* Results list */}
            {filteredResults.length > 0 ? (
              <div className="space-y-1">
                {filteredResults.map((item, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <div
                      key={item.id}
                      data-index={index}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`group flex items-start gap-3.5 p-3.5 rounded-xl cursor-pointer transition-all border ${
                        isSelected
                          ? 'bg-white/[0.08] border-gold/40 shadow-md translate-x-0.5'
                          : 'border-transparent hover:bg-white/[0.04]'
                      }`}
                    >
                      {/* Icon */}
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                          item.type === 'product'
                            ? isSelected
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-white/5 text-emerald-400/80 border border-white/10'
                            : item.type === 'article'
                            ? isSelected
                              ? 'bg-gold/20 text-gold-light border border-gold/40'
                              : 'bg-white/5 text-gold/80 border border-white/10'
                            : isSelected
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                            : 'bg-white/5 text-blue-400/80 border border-white/10'
                        }`}
                      >
                        {item.type === 'product' && <Shield className="w-4 h-4" />}
                        {item.type === 'article' && <FileText className="w-4 h-4" />}
                        {item.type === 'industry' && <Factory className="w-4 h-4" />}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span
                            className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              item.type === 'product'
                                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-700/40'
                                : item.type === 'article'
                                ? 'bg-amber-950/60 text-amber-300 border border-amber-700/40'
                                : 'bg-blue-950/60 text-blue-300 border border-blue-700/40'
                            }`}
                          >
                            {item.badgeLabel}
                          </span>
                          <span className="text-[11px] font-mono text-white/40">
                            {item.category}
                          </span>
                          {item.date && (
                            <span className="text-[10px] text-white/30 hidden sm:inline">
                              · {new Date(item.date).toLocaleDateString('en-MY', { month: 'short', year: 'numeric' })}
                            </span>
                          )}
                        </div>

                        <h4 className="text-white font-medium text-sm sm:text-base group-hover:text-gold-light transition-colors leading-snug">
                          {item.title}
                        </h4>

                        <p className="text-xs text-white/60 line-clamp-1 sm:line-clamp-2 mt-1 leading-relaxed">
                          {item.subtitle}
                        </p>

                        {/* Matching tags / keywords */}
                        {item.tags && item.tags.length > 0 && (
                          <div className="flex items-center gap-1.5 mt-2 overflow-hidden text-[10px] text-white/40">
                            <Tag className="w-3 h-3 flex-shrink-0 text-gold/60" />
                            <span className="truncate">
                              {item.tags.slice(0, 3).join(' · ')}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Action Chevron */}
                      <div className="flex-shrink-0 self-center pl-2">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                            isSelected
                              ? 'bg-gold text-white shadow-sm'
                              : 'text-white/20 group-hover:text-white/60'
                          }`}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 px-6">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3 text-white/30">
                  <Search className="w-5 h-5" />
                </div>
                <h4 className="text-white font-serif text-base mb-1">
                  No matches found for "{query}"
                </h4>
                <p className="text-xs text-white/50 max-w-sm mx-auto mb-5">
                  Try searching for a broader term like <span className="text-gold">"Fire"</span>, <span className="text-gold">"Liability"</span>, <span className="text-gold">"Cargo"</span>, or browse our knowledge guides.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate('/#products');
                    }}
                    className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-colors"
                  >
                    View All Products
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate('/knowledge');
                    }}
                    className="px-4 py-2 rounded-lg bg-gold hover:bg-gold-light text-white text-xs font-bold transition-colors"
                  >
                    Open Knowledge Hub
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer with keyboard hints */}
          <div className="px-5 py-3 bg-[#081322] border-t border-white/10 flex items-center justify-between text-[11px] text-white/40 font-mono">
            <div className="hidden sm:flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-white/70">
                  ↑
                </kbd>
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-white/70">
                  ↓
                </kbd>
                <span>navigate</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-white/70 flex items-center">
                  <CornerDownLeft className="w-3 h-3" />
                </kbd>
                <span>select</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-white/70">
                  ESC
                </kbd>
                <span>close</span>
              </span>
            </div>
            <div className="flex items-center gap-2 ml-auto text-gold/80">
              <Sparkles className="w-3 h-3" />
              <span>Karwai Risk Advisory Search</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
