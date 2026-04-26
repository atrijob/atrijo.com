import { createClient } from '@sanity/client';

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET ?? 'production';
const token = import.meta.env.SANITY_TOKEN;

export const sanityConfigured = Boolean(projectId);

export const client = sanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-10-01',
      useCdn: !token,
      token: token || undefined,
    })
  : null;

export interface PostListItem {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
}

export interface PostFull extends PostListItem {
  body: any;
  coverImage?: { url: string; alt?: string };
}

const POST_LIST_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt
}`;

const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  body,
  "coverImage": { "url": coverImage.asset->url, "alt": coverImage.alt }
}`;

export async function getAllPosts(): Promise<PostListItem[]> {
  if (!client) return [];
  try {
    return await client.fetch(POST_LIST_QUERY);
  } catch (err) {
    console.warn('[sanity] getAllPosts failed:', (err as Error).message);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<PostFull | null> {
  if (!client) return null;
  try {
    return await client.fetch(POST_BY_SLUG_QUERY, { slug });
  } catch (err) {
    console.warn('[sanity] getPostBySlug failed:', (err as Error).message);
    return null;
  }
}
