// Server-side auto-translator with in-memory cache for any dynamic Strapi locale
import { getTranslations, hasStaticTranslations, TranslationDict } from '@/lib/i18n';

const dictCache = new Map<string, TranslationDict>();
const textCache = new Map<string, string>();

function normalizeLang(locale: string): string {
  const lower = locale.toLowerCase();
  if (lower === 'zh-cn' || lower === 'zh-tw') return lower;
  return lower.split('-')[0];
}

async function translateBatch(strings: string[], targetLang: string): Promise<string[]> {
  if (strings.length === 0 || targetLang === 'en') return strings;

  const joined = strings.join('\n');
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      joined
    )}&langpair=en|${encodeURIComponent(targetLang)}`;

    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) return strings;

    const data = await res.json();
    const translatedText: string | undefined = data?.responseData?.translatedText;
    if (translatedText && data?.responseStatus === 200) {
      const parts = translatedText.split('\n');
      if (parts.length === strings.length) {
        return parts.map((p, i) => {
          const clean = p.trim();
          if (clean) {
            textCache.set(`${targetLang}::${strings[i]}`, clean);
            return clean;
          }
          return strings[i];
        });
      }
    }
  } catch {
    // Fall back to English safely if offline/error
  }

  return strings;
}

export async function translateText(text: string, targetLocale: string): Promise<string> {
  const lang = normalizeLang(targetLocale);
  if (!text || lang === 'en') return text;

  const cached = textCache.get(`${lang}::${text}`);
  if (cached) return cached;

  const [result] = await translateBatch([text], lang);
  return result;
}

function collectStrings(val: unknown, out: string[]): void {
  if (typeof val === 'string') {
    if (!val.startsWith('/') && !val.startsWith('http') && !out.includes(val)) {
      out.push(val);
    }
    return;
  }
  if (Array.isArray(val)) {
    val.forEach((item) => collectStrings(item, out));
    return;
  }
  if (val && typeof val === 'object') {
    Object.entries(val).forEach(([k, v]) => {
      if (k !== 'link') collectStrings(v, out);
    });
  }
}

function applyTranslations(val: unknown, map: Map<string, string>): unknown {
  if (typeof val === 'string') {
    return map.get(val) ?? val;
  }
  if (Array.isArray(val)) {
    return val.map((item) => applyTranslations(item, map));
  }
  if (val && typeof val === 'object') {
    return Object.fromEntries(
      Object.entries(val).map(([k, v]) => [k, k === 'link' ? v : applyTranslations(v, map)])
    );
  }
  return val;
}

export async function getTranslationsAsync(locale: string): Promise<TranslationDict> {
  const baseLang = normalizeLang(locale);

  if (hasStaticTranslations(locale)) {
    return getTranslations(locale);
  }
  if (hasStaticTranslations(baseLang)) {
    return getTranslations(baseLang);
  }

  const cached = dictCache.get(baseLang);
  if (cached) return cached;

  const enDict = getTranslations('en');
  const allStrings: string[] = [];
  collectStrings(enDict, allStrings);

  // Chunk strings so each MyMemory GET request stays under ~400 chars
  const chunks: string[][] = [];
  let current: string[] = [];
  let currentLen = 0;

  for (const s of allStrings) {
    if (currentLen + s.length + 1 > 380 && current.length > 0) {
      chunks.push(current);
      current = [];
      currentLen = 0;
    }
    current.push(s);
    currentLen += s.length + 1;
  }
  if (current.length > 0) chunks.push(current);

  const translatedMap = new Map<string, string>();
  let anyChanged = false;

  // Run chunks in small batches of 3
  for (let i = 0; i < chunks.length; i += 3) {
    const group = chunks.slice(i, i + 3);
    const results = await Promise.all(group.map((chunk) => translateBatch(chunk, baseLang)));
    group.forEach((chunk, gIdx) => {
      chunk.forEach((orig, sIdx) => {
        const tr = results[gIdx][sIdx];
        translatedMap.set(orig, tr);
        if (tr !== orig) anyChanged = true;
      });
    });
  }

  const translatedDict = applyTranslations(enDict, translatedMap) as TranslationDict;
  if (anyChanged) {
    dictCache.set(baseLang, translatedDict);
  }
  return translatedDict;
}
