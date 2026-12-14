import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export const SANITY_PROJECT_ID = 'xwrcowon';
export const SANITY_DATASET = 'production';
export const SANITY_API_VERSION = '2023-05-03';

export const client = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  useCdn: false,
  apiVersion: SANITY_API_VERSION,
});

const builder = createImageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}

export interface SanityPost {
  _id?: string;
  title: string;
  slug: { current: string; _type?: string };
  publishedAt: string;
  category?: string;
  excerpt?: string;
  author?: { name: string };
  mainImage?: { url: string; asset?: { url: string } };
  body?: any[];
}

export const ALL_POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt,
  category,
  excerpt,
  "author": author->{name},
  "mainImage": mainImage.asset->{url},
  body
}`;

export const SINGLE_POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  publishedAt,
  category,
  excerpt,
  "author": author->{name},
  "mainImage": mainImage.asset->{url},
  body
}`;
