// Strapi API fetch helpers (Strapi v5 compatible with graceful fallback)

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

// ── SINGLE TYPES ─────────────────────────────────────────────

export async function getHomePage() {
  const res = await fetchAPI<{ data: Record<string, any> }>('/home-page', {
    populate: '*',
  });
  return res?.data ?? null;
}

export async function getAboutPage() {
  const res = await fetchAPI<{ data: Record<string, any> }>('/about-page', {
    populate: '*',
  });
  return res?.data ?? null;
}

export async function getGlobalSettings() {
  const res = await fetchAPI<{ data: Record<string, any> }>('/global-setting', {
    populate: '*',
  });
  return res?.data ?? null;
}

// ── COLLECTION TYPES ─────────────────────────────────────────

export async function getCustomPage(slug: string) {
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/pages', {
    'filters[slug][$eq]': slug,
    'populate[sections][populate]': '*',
  });
  return res?.data?.[0] ?? null;
}

export async function getStories(params?: Record<string, string>) {
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/stories', {
    populate: '*',
    sort: 'createdAt:desc',
    ...params,
  });
  return res?.data ?? [];
}

export async function getStory(slug: string) {
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/stories', {
    'filters[slug][$eq]': slug,
    populate: '*',
  });
  return res?.data?.[0] ?? null;
}

export async function getPartners(params?: Record<string, string>) {
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/partners', {
    populate: '*',
    sort: 'name:asc',
    ...params,
  });
  return res?.data ?? [];
}

export async function getPartner(slug: string) {
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/partners', {
    'filters[slug][$eq]': slug,
    populate: '*',
  });
  return res?.data?.[0] ?? null;
}

export async function getFindings(stage?: string) {
  const params: Record<string, string> = {
    populate: '*',
    sort: 'pathway_stage:asc',
  };
  if (stage) {
    params['filters[pathway_stage][$eq]'] = stage;
  }
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/findings', params);
  return res?.data ?? [];
}

export async function getCaseStudies() {
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/case-studies', {
    populate: '*',
    sort: 'title:asc',
  });
  return res?.data ?? [];
}

export async function getPolicies() {
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/policies', {
    populate: '*',
    sort: 'audience:asc',
  });
  return res?.data ?? [];
}

export async function getWhatWorks() {
  const res = await fetchAPI<{ data: Record<string, any>[] }>('/what-works', {
    populate: '*',
  });
  return res?.data ?? [];
}
