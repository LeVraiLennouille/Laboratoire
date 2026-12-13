import type { CategoryId, ParsedRoute } from '../types/tool';

export const CATEGORY_IDS: readonly CategoryId[] = [
  'images',
  'pdf',
  'data',
  'developer',
  'text',
  'design',
  'files',
  'utilities',
  'media',
  'business',
  'security',
  'social'
] as const;

const CATEGORY_SET = new Set<string>(CATEGORY_IDS);

export function normalizePathname(raw: string): string {
  const withoutHash = raw.split('#')[0] || '/';
  const withoutQuery = withoutHash.split('?')[0] || '/';
  const ensuredLeading = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  const collapsed = ensuredLeading.replace(/\/{2,}/g, '/');
  if (collapsed === '/') return '/';
  return collapsed.endsWith('/') ? collapsed : `${collapsed}/`;
}

export function parseRoutePath(rawPath: string): ParsedRoute {
  const normalized = normalizePathname(rawPath);
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { kind: 'home' };
  }

  if (segments.length === 1) {
    const seg = segments[0];
    if (CATEGORY_SET.has(seg)) {
      return { kind: 'category', category: seg as CategoryId };
    }
    if (seg === 'recent') return { kind: 'recent' };
    if (seg === 'favorites') return { kind: 'favorites' };
    if (seg === 'career') return { kind: 'career' };
    if (seg === 'contact') return { kind: 'contact' };
    if (seg === 'privacy') return { kind: 'privacy' };
    if (seg === 'settings') return { kind: 'settings' };
  }

  if (segments.length === 2 && segments[0] === 'tools' && segments[1]) {
    return { kind: 'tool', slug: segments[1] };
  }

  return { kind: 'not-found', path: normalized };
}

export function buildRoutePath(canonicalRoute: string): string {
  return normalizePathname(canonicalRoute);
}

export function buildHref(canonicalRoute: string): string {
  return `#${buildRoutePath(canonicalRoute)}`;
}
