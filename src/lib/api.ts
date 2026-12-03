// Strapi API fetch helpers (Strapi v5 compatible with i18n locale & graceful fallback)
import { formatStrapiLocales, LocaleOption } from '@/lib/i18n';

export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_URL = `${STRAPI_URL}/api`;

export function getStrapiMediaUrl(media: { url?: string } | null | undefined): string | undefined {
  if (!media?.url) return undefined;
  if (media.url.startsWith('http')) return media.url;
  return `${STRAPI_URL}${media.url}`;
}

async function fetchAPI<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T | null> {
  try {
    const url = new URL(`${STRAPI_API_URL}${endpoint}`);
    Object.entries(params).forEach(([key, value]) =>
      url.searchParams.append(key, value)
    );

    const res = await fetch(url.toString(), {
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    if (!res.ok) {
      return null;
    }

    return (await res.json()) as T;
  } catch {
    return null;
  }
}

// ── LOCALES (DYNAMIC FROM STRAPI i18n) ───────────────────────

export async function getLocales(): Promise<LocaleOption[]> {
  const res = await fetchAPI<Array<{ code: string; name?: string }>>('/i18n/locales');
  return formatStrapiLocales(res);
}

// ── SINGLE TYPES ─────────────────────────────────────────────

export async function getHomePage(locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any> }>('/home-page', {
    populate: '*',
    locale,
  });
  if (!res?.data && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any> }>('/home-page', {
      populate: '*',
      locale: 'en',
    });
  }
  return res?.data ?? null;
}

export async function getAboutPage(locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any> }>('/about-page', {
    populate: '*',
    locale,
  });
  if (!res?.data && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any> }>('/about-page', {
      populate: '*',
      locale: 'en',
    });
  }
  return res?.data ?? null;
}

export async function getGlobalSettings(locale = 'en') {
  const params = {
    'populate[menu_items][populate]': 'children',
    'populate[footer_columns][populate]': 'links',
    'populate[logo]': 'true',
    'populate[report_cover]': 'true',
    'populate[report_pdf]': 'true',
    'populate[executive_summary_file]': 'true',
    'populate[data_tables_csv]': 'true',
    locale,
  };
  let res = await fetchAPI<{ data: Record<string, any> }>('/global-setting', params);
  if (!res?.data && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any> }>('/global-setting', {
      ...params,
      locale: 'en',
    });
  }
  return res?.data ?? null;
}

// ── COLLECTION TYPES ─────────────────────────────────────────

export async function getCustomPage(slug: string, locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/pages', {
    'filters[slug][$eq]': slug,
    'populate[sections][populate]': '*',
    locale,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/pages', {
      'filters[slug][$eq]': slug,
      'populate[sections][populate]': '*',
      locale: 'en',
    });
  }
  return res?.data?.[0] ?? null;
}

export async function getStories(params?: Record<string, string>, locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/stories', {
    populate: '*',
    sort: 'createdAt:desc',
    locale,
    ...params,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/stories', {
      populate: '*',
      sort: 'createdAt:desc',
      locale: 'en',
      ...params,
    });
  }
  return res?.data ?? [];
}

export async function getStory(slug: string, locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/stories', {
    'filters[slug][$eq]': slug,
    populate: '*',
    locale,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/stories', {
      'filters[slug][$eq]': slug,
      populate: '*',
      locale: 'en',
    });
  }
  return res?.data?.[0] ?? null;
}

export async function getPartners(params?: Record<string, string>, locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/partners', {
    populate: '*',
    sort: 'name:asc',
    locale,
    ...params,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/partners', {
      populate: '*',
      sort: 'name:asc',
      locale: 'en',
      ...params,
    });
  }
  return res?.data ?? [];
}

export async function getPartner(slug: string, locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/partners', {
    'filters[slug][$eq]': slug,
    populate: '*',
    locale,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/partners', {
      'filters[slug][$eq]': slug,
      populate: '*',
      locale: 'en',
    });
  }
  return res?.data?.[0] ?? null;
}

export async function getFindings(stage?: string, locale = 'en') {
  const params: Record<string, string> = {
    populate: '*',
    sort: 'pathway_stage:asc',
    locale,
  };
  if (stage) {
    params['filters[pathway_stage][$eq]'] = stage;
  }
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/findings', params);
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/findings', { ...params, locale: 'en' });
  }
  return res?.data ?? [];
}

export async function getCaseStudies(locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/case-studies', {
    populate: '*',
    sort: 'title:asc',
    locale,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/case-studies', {
      populate: '*',
      sort: 'title:asc',
      locale: 'en',
    });
  }
  return res?.data ?? [];
}

export async function getCaseStudy(slug: string, locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/case-studies', {
    'filters[slug][$eq]': slug,
    populate: '*',
    locale,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/case-studies', {
      'filters[slug][$eq]': slug,
      populate: '*',
      locale: 'en',
    });
  }
  return res?.data?.[0] ?? null;
}

export async function getPolicies(locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/policies', {
    populate: '*',
    sort: 'audience:asc',
    locale,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/policies', {
      populate: '*',
      sort: 'audience:asc',
      locale: 'en',
    });
  }
  return res?.data ?? [];
}

export async function getWhatWorks(locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/what-works', {
    populate: '*',
    locale,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/what-works', {
      populate: '*',
      locale: 'en',
    });
  }
  return res?.data ?? [];
}

export async function getRecommendations(locale = 'en') {
  let res = await fetchAPI<{ data: Record<string, any>[] }>('/recommendations', {
    populate: '*',
    sort: 'order:asc',
    locale,
  });
  if ((!res?.data || res.data.length === 0) && locale !== 'en') {
    res = await fetchAPI<{ data: Record<string, any>[] }>('/recommendations', {
      populate: '*',
      sort: 'order:asc',
      locale: 'en',
    });
  }
  return res?.data ?? [];
}
