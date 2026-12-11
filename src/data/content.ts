export const OXIXO_MEDIA = {
  founderPortrait: {
    src: '/assets/aistudio/WhatsApp_Image_2026-10-07_at_2.27.22_PM_389c33d1.jpeg',
    alt: 'Sinan VK, Founder at OXIXO',
  },
} as const;

export const OXIXO_CONTACT = {
  brand: 'OXIXO',
  email: 'marketersinanvk@gmail.com',
  location: 'Kerala, India',
  serviceArea: 'Serving startups & local businesses across India',
  // Leave empty to open WhatsApp message composer with pre-filled details,
  // or insert your 12-digit business WhatsApp number (e.g. '919847012345').
  whatsappDigits: '',
  whatsappDisplayPlaceholder: '[Insert Number]',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Plans', href: '#plans' },
  { label: 'Why OXIXO', href: '#why-oxixo' },
  { label: 'FAQ', href: '#faq' },
];

export interface ComparisonRow {
  dimension: string;
  traditional: string;
  oxixo: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Monthly retainer',
    traditional: '₹35,000 – ₹80,000/month',
    oxixo: 'Transparent startup-friendly plans',
  },
  {
    dimension: 'Who does the work',
    traditional: 'Junior interns & middlemen',
    oxixo: 'Focused senior execution',
  },
  {
    dimension: 'Lock-in contracts',
    traditional: '6 to 12 months mandatory',
    oxixo: 'Month-to-month flexibility',
  },
  {
    dimension: 'Reporting',
    traditional: 'Vanity impressions & jargon',
    oxixo: 'Actual calls, WhatsApp leads & sales',
  },
];

export const TRADITIONAL_BENCHMARKS = [35000, 50000, 80000] as const;

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  inquiryValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Local & National SEO',
    description:
      'Rank on the first page of Google Search and Google Business Profile when nearby or national customers search for your service.',
    inquiryValue: 'Local & National SEO',
  },
  {
    number: '02.',
    title: 'Meta Ads (Instagram & Facebook)',
    description:
      'Targeted lead generation and sales campaigns optimized for Indian buying behavior and low cost-per-lead.',
    inquiryValue: 'Meta Ads (Instagram & Facebook)',
  },
  {
    number: '03.',
    title: 'Social Media Content & Reels',
    description:
      'Consistent posts, short-form videos, and clean brand storytelling tailored to your audience.',
    inquiryValue: 'Social Media Content & Reels',
  },
  {
    number: '04.',
    title: 'High-Converting Website & Landing Pages',
    description:
      'Fast, mobile-first, SEO-structured websites built to turn visitors into inquiries.',
    inquiryValue: 'High-Converting Website & Landing Pages',
  },
  {
    number: '05.',
    title: 'WhatsApp Lead Funnels',
    description:
      'Direct click-to-WhatsApp ad setups so customer inquiries land straight on your phone.',
    inquiryValue: 'WhatsApp Lead Funnels',
  },
  {
    number: '06.',
    title: 'Ad Creatives & Promo Videos',
    description:
      'Clean, persuasive ad graphics and short promotional videos built to stop the scroll.',
    inquiryValue: 'Ad Creatives & Promo Videos',
  },
];

export interface PricingPlan {
  id: 'starter' | 'growth' | 'scale';
  name: string;
  kicker: string;
  subtitle: string;
  monthlyPriceINR: number;
  featured: boolean;
  ctaLabel: string;
  inquiryValue: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Plan',
    kicker: 'Local shops & early startups',
    subtitle: 'Best for local shops & early startups',
    monthlyPriceINR: 4999,
    featured: false,
    ctaLabel: 'Select Starter Plan',
    inquiryValue: 'Starter Plan (₹4,999 / month)',
    features: [
      'Google Business Profile optimization',
      'Local SEO setup',
      '8 social media posts/reels',
      'Basic Meta ad setup',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Plan',
    kicker: 'Most chosen',
    subtitle: 'Complete digital presence',
    monthlyPriceINR: 9999,
    featured: true,
    ctaLabel: 'Select Growth Plan',
    inquiryValue: 'Growth Plan (₹9,999 / month)',
    features: [
      'Full On-Page & Off-Page SEO',
      'Meta Lead Ads management',
      '15 posts + 4 reels per month',
      'Bi-weekly lead & ROI report',
    ],
  },
  {
    id: 'scale',
    name: 'Scale Plan',
    kicker: 'Full market domination',
    subtitle: 'Full market domination',
    monthlyPriceINR: 14999,
    featured: false,
    ctaLabel: 'Select Scale Plan',
    inquiryValue: 'Scale Plan (₹14,999 / month)',
    features: [
      'Complete SEO',
      'Multi-campaign Meta & Google Ads',
      'Custom landing page optimization',
      'Video ad creatives',
      'Priority WhatsApp support',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'low-prices',
    question: 'How can OXIXO offer complete digital marketing at such low prices?',
    answer:
      'Most metro agencies charge ₹50,000+ to cover glass offices, large sales teams, and layers of account managers. We work as a lean, remote-first team out of Kerala with minimal overhead, so your flat monthly fee goes straight into SEO, ads, content, and reporting.',
  },
  {
    id: 'small-shop-startup',
    question: 'Is this right for a small local shop or a brand-new startup?',
    answer:
      'Yes. We built OXIXO specifically for local shops, clinics, cafes, service businesses, and bootstrapped Indian startups. You can begin with our Starter Plan to establish local search visibility and steady inquiries, and move up only when your revenue supports it.',
  },
  {
    id: 'how-soon-leads',
    question: 'How soon can I expect leads or Google ranking improvements?',
    answer:
      'Meta ads and click-to-WhatsApp lead funnels typically start bringing inquiries within 7 to 14 days of launch. Google Business Profile local map results usually show measurable movement in 4 to 8 weeks, while organic Google Search rankings compound steadily over 3 to 6 months.',
  },
  {
    id: 'long-term-contract',
    question: 'Do I have to sign a long-term contract?',
    answer:
      'Never. Every plan is month-to-month. You can pause, upgrade, or stop before the next billing cycle — we prefer to keep clients through consistent leads and honest work, not 12-month lock-ins.',
  },
];

export const INQUIRY_OPTIONS: string[] = [
  'Book a free call',
  'Starter Plan (₹4,999 / month)',
  'Growth Plan (₹9,999 / month)',
  'Scale Plan (₹14,999 / month)',
  'Local & National SEO',
  'Meta Ads (Instagram & Facebook)',
  'Social Media Content & Reels',
  'High-Converting Website & Landing Pages',
  'WhatsApp Lead Funnels',
  'Ad Creatives & Promo Videos',
  'Not sure yet — recommend a plan',
];
