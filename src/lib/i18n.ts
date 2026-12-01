// Dynamic i18n configuration & UI translations
// Supports English ('en'), Hindi ('hi'), and any future locales added in Strapi

export interface LocaleOption {
  code: string;
  name: string;
  short: string;
}

export const DEFAULT_LOCALES: LocaleOption[] = [
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'hi', name: 'हिन्दी (Hindi)', short: 'HI' },
];

export function formatStrapiLocales(strapiLocales: Array<{ code: string; name?: string }> | null): LocaleOption[] {
  if (!strapiLocales || strapiLocales.length === 0) {
    return DEFAULT_LOCALES;
  }

  const mapped = strapiLocales.map((l) => {
    const known = DEFAULT_LOCALES.find((d) => d.code === l.code);
    if (known) return known;
    return {
      code: l.code,
      name: l.name || l.code.toUpperCase(),
      short: l.code.slice(0, 2).toUpperCase(),
    };
  });

  // Ensure 'hi' is always present alongside 'en' even before Strapi restart
  for (const def of DEFAULT_LOCALES) {
    if (!mapped.some((m) => m.code === def.code)) {
      mapped.push(def);
    }
  }

  return mapped;
}

const en = {
  draftBannerLead: 'Draft 1 for HNSA review',
  draftBannerMid: 'wireframe layout and content only, not the final design',
  draftBannerEnd: '[brackets] = content to come from partners',
  nav: {
    about: 'About the Study',
    findings: 'Pathways & Findings',
    findingsSub: {
      findings: 'Findings',
      whatWorks: 'What Works',
      recommendations: 'Key Recommendations',
    },
    approaches: 'Partner Approaches',
    approachesSub: {
      india: 'India — 4 partners',
      nepal: 'Nepal — 3 partners',
    },
    stories: 'Stories',
  },
  getHelp: 'Get help',
  quickExit: 'Quick exit ×',
  quickExitTitle: 'Leave this site quickly',
  home: {
    heroTitle: 'Understanding Safety & Agency among Home-Based Women Workers',
    heroSubtitle:
      'What changed for women home-based workers in five locations, how it happened, and what works to make home and work safer.',
    heroQuote: '[Direct quote from a home-based worker]',
    heroQuoteAuthor: 'Home-based worker, [location]',
    ctaPrimary: 'Explore the findings',
    ctaSecondary: 'Download the report',
    photoPlaceholder: 'Photo: an annotated interview here',
    stats: {
      locations: 'locations',
      partners: 'partner organisations',
      countries: 'countries',
      womenSurveyed: 'women surveyed',
    },
    pathwaysHeading: 'How change happens: Pathways to Change',
    pathwaysSubheading:
      'The data, listen to our digital stories or three-pager, measured against all five outcomes.',
    pathwaysLink: 'See the findings for India and Nepal →',
    stages: {
      awareness: { label: 'Awareness', desc: 'know their rights and where to get help' },
      confidence: { label: 'Confidence', desc: 'feel able to speak out about violence' },
      reporting: { label: 'Reporting', desc: 'disclosed or reported violence' },
      access_to_services: { label: 'Access to services', desc: 'accessed support services' },
      safety_agency: { label: 'Safety & agency', desc: 'safer at home and work' },
    },
    evidenceHeading: 'From evidence to action',
    evidenceCards: [
      {
        title: 'What Works',
        desc: 'Strategies that made home and work safer across seven partners.',
        link: '/findings/what-works',
        linkLabel: 'Read what works →',
      },
      {
        title: 'Policies',
        desc: 'Policy briefs for governments, brands and supply chains, and donors.',
        link: '/stories#policies',
        linkLabel: 'Download the briefs →',
      },
      {
        title: 'Key Recommendations',
        desc: 'What key groups need to do, grouped by who needs to act.',
        link: '/findings/recommendations',
        linkLabel: 'See the recommendations →',
      },
    ],
    partnerHeading: 'Partner approaches',
    partnerSubheading:
      'Seven partners, five locations. A different way of reaching women at home and at work.',
    mapPlaceholder: 'Map of India & Nepal · five locations',
    readLink: 'Read →',
    voicesHeading: 'Voices from the field',
    voicesSubheading:
      'In their own words: women home-based workers on what changed for them, at home and at work.',
    allStories: 'All stories',
    whoHeading: 'Who is this for?',
    whoCards: [
      {
        label: 'Donors & funders',
        description: 'Find out what works and the return on investment.',
        link: '/findings',
        linkLabel: 'Pathways & Findings →',
      },
      {
        label: 'Network members',
        description: 'See how partners used collective approaches.',
        link: '/approaches',
        linkLabel: 'Partner Approaches →',
      },
      {
        label: 'Researchers',
        description: 'Get the full methodology, data tables and report.',
        link: '/about',
        linkLabel: 'About the Study →',
      },
      {
        label: 'Master trainers',
        description: 'Download training guides and partner materials.',
        link: '/approaches',
        linkLabel: 'Partner materials →',
      },
    ],
  },
  footer: {
    tagline:
      "shares evidence from HomeNet South Asia's work with women home-based workers in India and Nepal.",
    columns: {
      explore: 'Explore',
      downloads: 'Downloads',
      about: 'About',
      trust: 'Trust & safety',
      help: 'Get help & contact',
    },
    backLink: 'Back to hnsatrust.org →',
  },
};

const hi: typeof en = {
  draftBannerLead: 'HNSA समीक्षा के लिए ड्राफ्ट 1',
  draftBannerMid: 'केवल वायरफ्रेम लेआउट और सामग्री, अंतिम डिज़ाइन नहीं',
  draftBannerEnd: '[कोष्ठक] = पार्टनर्स से आने वाली सामग्री',
  nav: {
    about: 'अध्ययन के बारे में',
    findings: 'रास्ते और निष्कर्ष',
    findingsSub: {
      findings: 'निष्कर्ष',
      whatWorks: 'क्या कारगर है',
      recommendations: 'मुख्य सिफारिशें',
    },
    approaches: 'पार्टनर दृष्टिकोण',
    approachesSub: {
      india: 'भारत — 4 पार्टनर',
      nepal: 'नेपाल — 3 पार्टनर',
    },
    stories: 'कहानियाँ',
  },
  getHelp: 'मदद लें',
  quickExit: 'त्वरित निकास ×',
  quickExitTitle: 'इस साइट को तुरंत छोड़ें',
  home: {
    heroTitle: 'घर-आधारित महिला कामगारों में सुरक्षा और सशक्तिकरण को समझना',
    heroSubtitle:
      'पाँच स्थानों पर घर-आधारित महिला कामगारों के लिए क्या बदला, यह कैसे हुआ, और घर व कार्यस्थल को सुरक्षित बनाने के लिए क्या कारगर है।',
    heroQuote: '[घर-आधारित महिला कामगार का सीधा उद्धरण]',
    heroQuoteAuthor: 'घर-आधारित कामगार, [स्थान]',
    ctaPrimary: 'निष्कर्ष देखें',
    ctaSecondary: 'रिपोर्ट डाउनलोड करें',
    photoPlaceholder: 'फ़ोटो: यहाँ एक साक्षात्कार चित्र',
    stats: {
      locations: 'स्थान',
      partners: 'पार्टनर संगठन',
      countries: 'देश',
      womenSurveyed: 'महिलाओं का सर्वेक्षण',
    },
    pathwaysHeading: 'बदलाव कैसे होता है: बदलाव के रास्ते',
    pathwaysSubheading:
      'पाँचों परिणामों के आधार पर मापा गया डेटा, हमारी डिजिटल कहानियाँ और मुख्य निष्कर्ष।',
    pathwaysLink: 'भारत और नेपाल के निष्कर्ष देखें →',
    stages: {
      awareness: { label: 'जागरूकता', desc: 'अपने अधिकारों और मदद के स्थानों को जानती हैं' },
      confidence: { label: 'आत्मविश्वास', desc: 'हिंसा के खिलाफ बोलने में सक्षम महसूस करती हैं' },
      reporting: { label: 'रिपोर्टिंग', desc: 'हिंसा की जानकारी दी या रिपोर्ट दर्ज की' },
      access_to_services: { label: 'सेवाओं तक पहुँच', desc: 'सहायता सेवाओं का लाभ उठाया' },
      safety_agency: { label: 'सुरक्षा और एजेंसी', desc: 'घर और कार्यस्थल पर अधिक सुरक्षित' },
    },
    evidenceHeading: 'साक्ष्य से कार्रवाई तक',
    evidenceCards: [
      {
        title: 'क्या कारगर है',
        desc: 'सात पार्टनर्स के अनुभव से घर और कार्यस्थल को सुरक्षित बनाने की रणनीतियाँ।',
        link: '/findings/what-works',
        linkLabel: 'क्या कारगर है पढ़ें →',
      },
      {
        title: 'नीतियाँ',
        desc: 'सरकारों, ब्रांड्स, सप्लाई चेन और दाताओं के लिए नीतिगत संक्षिप्त विवरण।',
        link: '/stories#policies',
        linkLabel: 'नीतियाँ डाउनलोड करें →',
      },
      {
        title: 'मुख्य सिफारिशें',
        desc: 'प्रमुख समूहों को क्या कदम उठाने चाहिए — भूमिका के अनुसार।',
        link: '/findings/recommendations',
        linkLabel: 'सिफारिशें देखें →',
      },
    ],
    partnerHeading: 'पार्टनर दृष्टिकोण',
    partnerSubheading:
      'सात पार्टनर, पाँच स्थान — घर और कार्यस्थल पर महिलाओं तक पहुँचने के अलग-अलग तरीके।',
    mapPlaceholder: 'भारत और नेपाल का मानचित्र · पाँच स्थान',
    readLink: 'पढ़ें →',
    voicesHeading: 'मैदान से आवाज़ें',
    voicesSubheading:
      'उनके अपने शब्दों में: घर और कार्यस्थल पर बदलाव के बारे में घर-आधारित महिला कामगारों के अनुभव।',
    allStories: 'सभी कहानियाँ',
    whoHeading: 'यह किसके लिए है?',
    whoCards: [
      {
        label: 'दाता और फंडर्स',
        description: 'जानें क्या कारगर रहा और निवेश का प्रभाव क्या है।',
        link: '/findings',
        linkLabel: 'रास्ते और निष्कर्ष →',
      },
      {
        label: 'नेटवर्क सदस्य',
        description: 'देखें पार्टनर्स ने सामूहिक तरीकों का उपयोग कैसे किया।',
        link: '/approaches',
        linkLabel: 'पार्टनर दृष्टिकोण →',
      },
      {
        label: 'शोधकर्ता',
        description: 'पूरी कार्यप्रणाली, डेटा तालिकाएँ और रिपोर्ट प्राप्त करें।',
        link: '/about',
        linkLabel: 'अध्ययन के बारे में →',
      },
      {
        label: 'मास्टर ट्रेनर्स',
        description: 'प्रशिक्षण मार्गदर्शिकाएँ और पार्टनर सामग्री डाउनलोड करें।',
        link: '/approaches',
        linkLabel: 'पार्टनर सामग्री →',
      },
    ],
  },
  footer: {
    tagline:
      'भारत और नेपाल में घर-आधारित महिला कामगारों के साथ होमनेट साउथ एशिया के कार्य के साक्ष्य साझा करता है।',
    columns: {
      explore: 'एक्सप्लोर करें',
      downloads: 'डाउनलोड्स',
      about: 'परिचय',
      trust: 'विश्वास और सुरक्षा',
      help: 'मदद और संपर्क',
    },
    backLink: 'hnsatrust.org पर वापस जाएं →',
  },
};

const dictionaries: Record<string, typeof en> = {
  en,
  hi,
};

export function getTranslations(locale: string): typeof en {
  return dictionaries[locale] || en;
}
