import { describe, expect, it } from 'vitest';
import { en } from '@/i18n/en';
import { hi } from '@/i18n/hi';
import { SEED_POSTS } from '@/data/posts';

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null) return [];
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => collectKeys(item, `${prefix}[${idx}]`));
  }
  return Object.entries(obj as Record<string, unknown>).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null) {
      return [next, ...collectKeys(value, next)];
    }
    return [next];
  });
}

describe('i18n parity (EN <-> HI)', () => {
  it('defines matching keys in English and Hindi dictionaries', () => {
    const enKeys = collectKeys(en).sort();
    const hiKeys = collectKeys(hi).sort();
    expect(hiKeys).toEqual(enKeys);
  });

  it('has bilingual titles, excerpts, and sections for every seed guide', () => {
    expect(SEED_POSTS.length).toBeGreaterThanOrEqual(4);
    for (const post of SEED_POSTS) {
      expect(post.title.en.length).toBeGreaterThan(5);
      expect(post.title.hi.length).toBeGreaterThan(5);
      expect(post.excerpt.en.length).toBeGreaterThan(10);
      expect(post.excerpt.hi.length).toBeGreaterThan(10);
      expect(post.sections.en.length).toBeGreaterThan(0);
      expect(post.sections.hi.length).toBeGreaterThan(0);
    }
  });
});
