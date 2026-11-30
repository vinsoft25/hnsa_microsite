// VAW Microsite — Design Tokens & API Config
// HomeNet South Asia

export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
export const STRAPI_API_URL = `${STRAPI_URL}/api`;

export const SITE_NAME = 'VAW Microsite';
export const SITE_TAGLINE = 'Understanding Safety & Agency among Home-Based Women Workers';
export const ORG_NAME = 'HomeNet South Asia';

export const COLORS = {
  primary: '#C41E3A',      // HomeNet Red
  primaryDark: '#9E1830',  // Darker red for hover
  primaryLight: '#F5E6E9', // Very light red tint
  bg: '#F9F7F4',           // Warm off-white background
  bgCard: '#FFFFFF',       // Card background
  bgDark: '#1A1A1A',       // Footer dark background
  text: '#1A1A1A',         // Primary text
  textMuted: '#666666',    // Muted text
  textLight: '#999999',    // Light text
  border: '#E5E0D8',       // Border color
  borderLight: '#F0EDE8',  // Light border
  amber: '#F5A623',        // Draft notice amber
};

export const PARTNERS = {
  india: [
    { name: 'IASEW', location: 'Ahmedabad', state: 'Gujarat', slug: 'iasew' },
    { name: 'SEWA Bharat', location: 'Delhi', state: 'Delhi', slug: 'sewa-bharat-delhi' },
    { name: 'SEWA Bharat', location: 'Bihar', state: 'Bihar', slug: 'sewa-bharat-bihar' },
    { name: 'SAVE', location: 'Tiruppur', state: 'Tamil Nadu', slug: 'save' },
  ],
  nepal: [
    { name: 'SABAH Nepal', location: 'Kathmandu Valley', slug: 'sabah-nepal' },
    { name: 'SAATHI Nepal', location: 'Kathmandu Valley', slug: 'saathi-nepal' },
    { name: 'WHR Nepal', location: 'Kathmandu Valley', slug: 'whr-nepal' },
  ],
};

export const PATHWAY_STAGES = [
  { id: 'awareness', label: 'Awareness', number: 1 },
  { id: 'confidence', label: 'Confidence', number: 2 },
  { id: 'reporting', label: 'Reporting', number: 3 },
  { id: 'access_to_services', label: 'Access to services', number: 4 },
  { id: 'safety_agency', label: 'Safety & agency', number: 5 },
];

export const STATS = {
  womenSurveyed: 303,
  focusGroups: 7,
  inDepthInterviews: 30,
  keyInformantInterviews: '16–18',
  locations: 5,
  partners: 7,
  countries: 2,
};

export const NAV_LINKS = [
  { label: 'About the Study', href: '/about' },
  {
    label: 'Pathways & Findings',
    href: '/findings',
    children: [
      { label: 'Findings', href: '/findings' },
      { label: 'What Works', href: '/findings/what-works' },
      { label: 'Key Recommendations', href: '/findings/recommendations' },
    ],
  },
  {
    label: 'Partner Approaches',
    href: '/approaches',
    children: [
      { label: 'India — 4 partners', href: '/approaches/india' },
      { label: 'Nepal — 3 partners', href: '/approaches/nepal' },
    ],
  },
  { label: 'Stories', href: '/stories' },
];

export const FOOTER_LINKS = {
  explore: [
    { label: 'Home', href: '/' },
    { label: 'About the Study', href: '/about' },
    { label: 'Pathways & Findings', href: '/findings' },
    { label: 'Partner Approaches', href: '/approaches' },
    { label: 'Stories', href: '/stories' },
  ],
  downloads: [
    { label: 'Evaluation report', href: '/stories#full-report' },
    { label: 'Policy briefs', href: '/stories#policies' },
    { label: 'Partner materials', href: '/approaches' },
    { label: 'Case studies', href: '/stories#case-studies' },
  ],
  about: [
    { label: 'HomeNet South Asia', href: 'https://hnsatrust.org', external: true },
    { label: 'Implementing partners', href: '/approaches' },
    { label: 'Evaluation by BridgeBounds', href: '#' },
    { label: 'Supported by [DONOR NAME]', href: '#' },
  ],
  trust: [
    { label: 'Ethics & safeguarding', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Accessibility', href: '#' },
    { label: 'How to leave this site quickly', href: '#' },
  ],
  help: [
    { label: 'Helplines in India & Nepal', href: '#' },
    { label: 'Contact us', href: '#' },
    { label: 'Get updates by email', href: '#' },
  ],
};
