import { SEED_POSTS, type BlogPost } from '@/data/posts';

/**
 * Sanity CMS data layer (GROQ-ready).
 * Set PUBLIC_SANITY_PROJECT_ID (and optional PUBLIC_SANITY_DATASET) in `.env`
 * to fetch live documents from Sanity's CDN API. When unset, returns the
 * strongly-typed local seed dataset with the exact same contract.
 */

export const ALL_POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc) {
  "slug": slug.current,
  category,
  titleEn,
  titleHi,
  excerptEn,
  excerptHi,
  author,
  readTimeMinutes,
  publishedAt,
  accentTheme
}`;

export const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0]`;

interface SanityConfig {
  projectId: string;
  dataset: string;
  apiVersion: string;
}

export function getSanityConfig(): SanityConfig | null {
  const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID as string | undefined;
  if (!projectId || !projectId.trim()) return null;
  return {
    projectId: projectId.trim(),
    dataset: (import.meta.env.PUBLIC_SANITY_DATASET as string | undefined) || 'production',
    apiVersion: (import.meta.env.PUBLIC_SANITY_API_VERSION as string | undefined) || '2025-01-01',
  };
}

export function isSanityConfigured(): boolean {
  return getSanityConfig() !== null;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const cfg = getSanityConfig();
  if (!cfg) {
    return SEED_POSTS;
  }

  try {
    const encoded = encodeURIComponent(ALL_POSTS_QUERY);
    const url = `https://${cfg.projectId}.api.sanity.io/v${cfg.apiVersion}/data/query/${cfg.dataset}?query=${encoded}`;
    const res = await fetch(url);
    if (!res.ok) return SEED_POSTS;
    const data = (await res.json()) as { result?: Array<Record<string, unknown>> };
    if (!Array.isArray(data.result) || data.result.length === 0) return SEED_POSTS;

    // Map live CMS documents into the app's strict BlogPost contract
    return data.result.map((doc) => {
      const fallback = SEED_POSTS.find((p) => p.slug === doc.slug) ?? SEED_POSTS[0];
      return {
        ...fallback,
        slug: String(doc.slug || fallback.slug),
        title: {
          en: String(doc.titleEn || fallback.title.en),
          hi: String(doc.titleHi || fallback.title.hi),
        },
        excerpt: {
          en: String(doc.excerptEn || fallback.excerpt.en),
          hi: String(doc.excerptHi || fallback.excerpt.hi),
        },
        author: String(doc.author || fallback.author),
        readTimeMinutes: Number(doc.readTimeMinutes || fallback.readTimeMinutes),
        publishedAt: String(doc.publishedAt || fallback.publishedAt).slice(0, 10),
      };
    });
  } catch {
    return SEED_POSTS;
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string, locale: 'en' | 'hi'): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}
