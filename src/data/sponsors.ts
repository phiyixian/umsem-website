import type { ImageMetadata } from 'astro';
import spErs from '../assets/img/sp-ers.png';
import spRexcharge from '../assets/img/sp-rexcharge.png';
import spLizainal from '../assets/img/sp-lizainal.png';

export interface Sponsor {
  name: string;
  img: ImageMetadata;
  url?: string;
  category?: string;
}

export interface SponsorshipTier {
  id: 'gold' | 'platinum' | 'diamond' | 'premium';
  name: string;
  price: string;
  featured?: boolean;
  bullets: string[];
  spot?: string;
  zones: ('bumper' | 'sides' | 'rear')[];
  zoneSummary: string;
}

export type MatrixRow =
  | { section: string }
  | {
      benefit: string;
      premium: boolean;
      diamond: boolean;
      platinum: boolean;
      gold: boolean;
    };

export const sponsors: Sponsor[] = [
  {
    name: 'ERS Energy',
    img: spErs,
    url: 'https://ers.my/',
    category: 'Clean Energy Partner',
  },
  {
    name: 'RExcharge',
    img: spRexcharge,
    url: 'https://rexharge.com/',
    category: 'EV Charging Partner',
  },
  {
    name: 'Li-Zainal Consulting Engineers',
    img: spLizainal,
    url: 'https://www.li-zainal.com/',
    category: 'Engineering Partner',
  },
];

export const whyPartner = [
  {
    title: 'Community impact',
    body: 'Recognition from the university for backing education and the next generation of engineers.',
  },
  {
    title: 'Brand exposure',
    body: 'Your logo on the race car, at events and across our social media, plus talks for UM students.',
  },
  {
    title: 'Student talent',
    body: 'Meet driven engineering students early, with routes into internships.',
  },
  {
    title: 'Project involvement',
    body: 'Share expertise in energy efficiency, automotive engineering or e-mobility.',
  },
];

export const tiers: SponsorshipTier[] = [
  {
    id: 'gold',
    name: 'Gold',
    price: 'RM 5,000',
    bullets: [
      'Mention on publicity materials',
      'Logo on team T-shirt',
      'Logo on merchandise',
    ],
    zones: [],
    zoneSummary: 'Featured on team apparel, merchandise, flyers and social media (no car body placement).',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    price: 'RM 10,000',
    bullets: [
      'Everything in Gold',
      'Logo on the car body',
      'Invitations to special events',
    ],
    spot: '1 logo · 100–190 cm² · rear',
    zones: ['rear'],
    zoneSummary: '1 logo (100–190 cm²) placed on the rear tail section of the prototype.',
  },
  {
    id: 'diamond',
    name: 'Diamond',
    price: 'RM 15,000',
    bullets: [
      'Everything in Platinum',
      'Company talk, workshop or industrial visit',
    ],
    spot: '1–2 logos · up to 290 cm² · sides or rear',
    zones: ['sides', 'rear'],
    zoneSummary: '1–2 logos (up to 290 cm²) placed along the sides or rear of the prototype.',
  },
  {
    id: 'premium',
    name: 'Premium · Title',
    price: 'RM 30,000',
    featured: true,
    bullets: [
      "Your name in the car's official name",
      'Everything in Diamond',
      'Exclusive recruitment interviews',
      'Keynote at our vehicle launch',
    ],
    spot: '3–5 logos · up to 350 cm² · bumper, sides or rear',
    zones: ['bumper', 'sides', 'rear'],
    zoneSummary: '3–5 logos (up to 350 cm²) across the prime bumper nose zone, sides and rear.',
  },
];

export const benefitMatrix: MatrixRow[] = [
  { section: 'Publicity' },
  {
    benefit: 'Logo on the car body',
    premium: true,
    diamond: true,
    platinum: true,
    gold: false,
  },
  {
    benefit: 'Mention on flyers, newspapers and social media',
    premium: true,
    diamond: true,
    platinum: true,
    gold: true,
  },
  {
    benefit: "Title sponsorship: name in the car's official name",
    premium: true,
    diamond: false,
    platinum: false,
    gold: false,
  },
  { section: 'Student network' },
  {
    benefit: 'Company talk, workshop or industrial visit',
    premium: true,
    diamond: true,
    platinum: false,
    gold: false,
  },
  {
    benefit: 'Invitations to special events (launch, testing)',
    premium: true,
    diamond: true,
    platinum: true,
    gold: false,
  },
  {
    benefit: 'Exclusive recruitment interviews with members',
    premium: true,
    diamond: false,
    platinum: false,
    gold: false,
  },
  {
    benefit: 'Keynote speaker at major events',
    premium: true,
    diamond: false,
    platinum: false,
    gold: false,
  },
  { section: 'Printed materials' },
  {
    benefit: 'Logo on official team T-shirt',
    premium: true,
    diamond: true,
    platinum: true,
    gold: true,
  },
  {
    benefit: 'Logo on merchandise (keychains, goodie bags)',
    premium: true,
    diamond: true,
    platinum: true,
    gold: true,
  },
];

export const inKindCategories = [
  {
    title: 'Materials',
    items: ['Lithium batteries', 'DC motors', 'Aluminium', 'Carbon fibre and fibreglass'],
  },
  {
    title: 'Tools and services',
    items: ['Car body production', 'Special parts manufacturing', 'PCB fabrication'],
  },
  {
    title: 'Merchandise',
    items: ['T-shirts', 'Jackets', 'Keychains'],
  },
];

export const partnershipTypes = [
  {
    title: 'Knowledge partner',
    body: 'Advisory sessions, industry talks and workshops.',
  },
  {
    title: 'Technical partner',
    body: 'Design reviews, fabrication support and testing support.',
  },
  {
    title: 'Strategic partner',
    body: 'Long-term collaboration, ongoing mentorship and project support.',
  },
  {
    title: 'Media partner',
    body: 'Media coverage, photography, videography and content creation.',
  },
];
