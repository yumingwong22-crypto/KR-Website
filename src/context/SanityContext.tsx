import React, { createContext, useContext, useState, useEffect } from 'react';
import { client, ALL_POSTS_QUERY, SanityPost } from '../lib/sanity';

interface SanityContextType {
  posts: SanityPost[];
  loading: boolean;
  error: string | null;
  getPostBySlug: (slug: string) => SanityPost | undefined;
  fetchSinglePost: (slug: string) => Promise<SanityPost | null>;
}

declare global {
  interface Window {
    __INITIAL_SANITY_DATA__?: SanityPost[];
  }
}

const SanityContext = createContext<SanityContextType>({
  posts: [],
  loading: false,
  error: null,
  getPostBySlug: () => undefined,
  fetchSinglePost: async () => null,
});

export function SanityDataProvider({
  children,
  initialPosts,
}: {
  children: React.ReactNode;
  initialPosts?: SanityPost[];
}) {
  // Read from window.__INITIAL_SANITY_DATA__ on client if available, or SSR initialPosts
  const [posts, setPosts] = useState<SanityPost[]>(() => {
    if (initialPosts && initialPosts.length > 0) {
      return initialPosts;
    }
    if (typeof window !== 'undefined' && window.__INITIAL_SANITY_DATA__) {
      return window.__INITIAL_SANITY_DATA__;
    }
    return [];
  });

  const [loading, setLoading] = useState<boolean>(() => {
    if (initialPosts && initialPosts.length > 0) return false;
    if (typeof window !== 'undefined' && window.__INITIAL_SANITY_DATA__) return false;
    return true;
  });

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If posts are already provided from initial render, we do not need to show loading
    if (posts.length === 0) {
      setLoading(true);
      client
        .fetch(ALL_POSTS_QUERY)
        .then((data) => {
          setPosts(data || []);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Sanity fetch error:', err);
          setError(err.message || 'Failed to fetch articles');
          setLoading(false);
        });
    }
  }, [posts.length]);

  const getPostBySlug = (slug: string): SanityPost | undefined => {
    return posts.find((p) => p.slug?.current === slug);
  };

  const fetchSinglePost = async (slug: string): Promise<SanityPost | null> => {
    const existing = getPostBySlug(slug);
    if (existing && existing.body) {
      return existing;
    }
    try {
      const data = await client.fetch(
        `*[_type == "post" && slug.current == $slug][0]{
          _id,
          title,
          slug,
          publishedAt,
          category,
          excerpt,
          "author": author->{name},
          "mainImage": mainImage.asset->{url},
          body
        }`,
        { slug }
      );
      if (data) {
        setPosts((prev) => {
          const idx = prev.findIndex((p) => p.slug?.current === slug);
          if (idx >= 0) {
            const updated = [...prev];
            updated[idx] = data;
            return updated;
          }
          return [...prev, data];
        });
      }
      return data;
    } catch (err) {
      console.error('Error fetching single post:', err);
      return null;
    }
  };

  return (
    <SanityContext.Provider
      value={{
        posts,
        loading,
        error,
        getPostBySlug,
        fetchSinglePost,
      }}
    >
      {children}
    </SanityContext.Provider>
  );
}

export function useSanityData() {
  return useContext(SanityContext);
}
