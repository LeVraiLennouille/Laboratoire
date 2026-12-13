import fr from './fr.json';

export type Dict = typeof fr;

export interface ToolMeta {
  name: string;
  shortDesc: string;
}

const toolDict = fr.tools as Record<string, { name: string; shortDesc?: string }>;

function getNested(obj: unknown, keyPath: string): unknown {
  if (!obj || typeof obj !== 'object') return undefined;
  let curr: unknown = obj;
  for (const part of keyPath.split('.')) {
    if (!curr || typeof curr !== 'object' || !(part in curr)) return undefined;
    curr = (curr as Record<string, unknown>)[part];
  }
  return curr;
}

export function titleCaseSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => {
      if (/^(pdf|csv|tsv|json|yaml|xml|html|css|js|sql|svg|png|jpg|webp|avif|gif|ico|bmp|url|jwt|ip|ipv6|cidr|utm|http|api|totp|rsa|ssh|qr|ean|upc|dpi|bmi|roi|roas|cpc|cpm|ctr|emi|cagr|sip|vat|exif|mp3|wav)$/i.test(word)) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export function translate(key: string, vars?: Record<string, string | number>): string {
  const raw = getNested(fr, key);
  if (typeof raw !== 'string') return key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k: string) =>
    vars[k] !== undefined ? String(vars[k]) : `{${k}}`
  );
}

export function translateList(key: string): string[] {
  const raw = getNested(fr, key);
  return Array.isArray(raw) ? (raw as string[]) : [];
}

export function getToolMeta(slug: string): ToolMeta {
  const entry = toolDict[slug];
  const name = entry?.name || titleCaseSlug(slug);
  const shortDesc =
    entry?.shortDesc || `Utilisez ${name} localement dans votre navigateur, sans aucun envoi.`;
  return { name, shortDesc };
}

const api = { t: translate, toolMeta: getToolMeta };

export function useT() {
  return api;
}
