import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PortableText } from '@portabletext/react';
import { 
  ArrowLeft, Calendar, User, Tag, 
  ChevronRight 
} from 'lucide-react';
import { useSanityData } from '../context/SanityContext';
import { LogoMark } from '../components/BrandLogo';
import { ArticleSchema } from '../components/SchemaMarkup';
import { SanityPost, urlFor } from '../lib/sanity';

const portableTextComponents = {
  types: {
    image: ({ value }: { value: any }) => {
      if (!value?.asset) return null;
      const imageUrl = urlFor(value).auto('format').fit('max').width(1200).url();
      return (
        <figure className="my-8 rounded-xl overflow-hidden">
          <img
            src={imageUrl}
            alt={value.alt || 'Article illustration'}
            className="w-full h-auto rounded-xl"
            referrerPolicy="no-referrer"
          />
          {value.caption && (
            <figcaption className="text-center text-xs text-slate/70 mt-2 italic">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { getPostBySlug, fetchSinglePost } = useSanityData();

  // Try to find the post synchronously from SanityContext (populated in SSG or initial load)
  const initialFound = slug ? getPostBySlug(slug) : undefined;
  const [post, setPost] = useState<SanityPost | undefined>(initialFound);
  const [loading, setLoading] = useState<boolean>(!initialFound);

  useEffect(() => {
    if (!slug) return;
    const found = getPostBySlug(slug);
    if (found && found.body && found.body.length > 0) {
      setPost(found);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchSinglePost(slug)
      .then((data) => {
        if (data) setPost(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [slug, getPostBySlug, fetchSinglePost]);

  if (loading && !post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <div className="animate-spin w-8 h-8 border-4 border-gold border-t-transparent rounded-full mb-4" />
        <p className="text-navy/40 font-mono text-xs tracking-widest uppercase">Loading Article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-serif font-bold text-navy mb-4">Article Not Found</h1>
        <Link to="/knowledge" className="text-gold font-bold flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Knowledge Hub
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen">
      {/* Article Schema for Search Engines */}
      <ArticleSchema post={post} />

      {/* Hero Header */}
      <section className="bg-navy py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 hero-bg-grid opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <Link to="/knowledge" className="inline-flex items-center gap-2 text-gold-light text-xs font-bold tracking-widest uppercase mb-8 hover:text-white transition-colors">
              <ArrowLeft size={14} /> Back to Knowledge Hub
            </Link>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-mono text-gold tracking-widest uppercase mb-6">
              <span className="flex items-center gap-1.5">
                <Calendar size={12} /> {new Date(post.publishedAt).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
              <span className="flex items-center gap-1.5">
                <Tag size={12} /> {post.category || 'Insight'}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-8 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center p-2">
                <LogoMark variant="light" className="w-full h-full" />
              </div>
              <div className="text-sm text-white/70">By {post.author?.name || 'Karwai Risk Consultancy PLT'}</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 grid lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl overflow-hidden border border-navy/5 shadow-sm">
            {post.mainImage?.url && (
              <img 
                src={post.mainImage.url} 
                alt={post.title} 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            )}
            <div className="p-6 md:p-16">
              <div className="prose prose-lg max-w-none prose-navy prose-headings:font-serif prose-headings:font-bold prose-a:text-gold hover:prose-a:text-navy transition-colors">
                {post.body && <PortableText value={post.body} components={portableTextComponents} />}
              </div>
              
              <div className="mt-16 pt-10 border-t border-navy/5 flex flex-col md:flex-row justify-end items-center gap-6">
                <Link to="/knowledge" className="text-gold font-bold text-xs tracking-widest uppercase flex items-center gap-2 hover:text-navy transition-colors">
                  More Articles <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-12">
          {/* CTA */}
          <div className="bg-gold p-10 rounded-2xl text-white text-center sticky top-28">
            <h3 className="text-xl font-serif font-bold mb-4">Need Expert Advice?</h3>
            <p className="text-navy/70 text-sm mb-8 leading-relaxed">
              Our consultants are ready to help you navigate your specific risk profile.
            </p>
            <Link to="/#contact" className="block w-full bg-navy text-white py-3.5 rounded font-bold text-xs tracking-widest uppercase hover:bg-navy-mid transition-all">
              Request a Consultation
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
