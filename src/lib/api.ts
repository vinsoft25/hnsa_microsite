// Strapi API fetch helpers

const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_URL
  ? `${process.env.NEXT_PUBLIC_STRAPI_URL}/api`
  : 'http://localhost:1337/api';

async function fetchAPI<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  const url = new URL(`${STRAPI_API_URL}${endpoint}`);
  Object.entries(params).forEach(([key, value]) =>
    url.searchParams.append(key, value)
  );

  const res = await fetch(url.toString(), {
    headers: { 'Content-Type': 'application/json' },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getStories(params?: Record<string, string>) {
  return fetchAPI('/stories', {
    'populate': '*',
    'sort': 'createdAt:desc',
    ...params,
  });
}

export async function getStory(slug: string) {
  return fetchAPI('/stories', {
    'filters[slug][$eq]': slug,
    'populate': '*',
  });
}

export async function getPartners(params?: Record<string, string>) {
  return fetchAPI('/partners', {
    'populate': '*',
    'sort': 'name:asc',
    ...params,
  });
}

export async function getPartner(slug: string) {
  return fetchAPI('/partners', {
    'filters[slug][$eq]': slug,
    'populate': '*',
  });
}

export async function getFindings(stage?: string) {
  const params: Record<string, string> = {
    'populate': '*',
    'sort': 'pathway_stage:asc',
  };
  if (stage) {
    params['filters[pathway_stage][$eq]'] = stage;
  }
  return fetchAPI('/findings', params);
}

export async function getCaseStudies() {
  return fetchAPI('/case-studies', {
    'populate': '*',
    'sort': 'title:asc',
  });
}

export async function getPolicies() {
  return fetchAPI('/policies', {
    'populate': '*',
    'sort': 'audience:asc',
  });
}

export async function getWhatWorks() {
  return fetchAPI('/what-works', {
    'populate': '*',
  });
}
