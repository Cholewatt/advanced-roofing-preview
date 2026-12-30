export type PageId =
  | 'home'
  | 'services'
  | 'drone'
  | 'reviews'
  | 'about'
  | 'contact';

export const SITE = {
  businessName: 'Advanced Roofing & Building',
  ownerName: 'Robert Strudwick',
  structure: 'Sole trader',
  area: 'Woking and Guildford',
  email: 'advancedroofing79@gmail.com',
  checkatradeRating: 10,
  checkatradeMax: 10,
  checkatradeReviews: 132,
  checkatradeSince: 'June 2020',
  mailtoBase: 'mailto:advancedroofing79@gmail.com',
} as const;

export interface NavItem {
  id: PageId;
  label: string;
  shortLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home' },
  { id: 'services', label: 'Services', shortLabel: 'Services' },
  { id: 'drone', label: 'Drone Inspections', shortLabel: 'Drones' },
  { id: 'reviews', label: 'Reviews', shortLabel: 'Reviews' },
  { id: 'about', label: 'About', shortLabel: 'About' },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact' },
];

export const SERVICE_OPTIONS = [
  'Roof repairs',
  'Re-roofs',
  'Chimneys',
  'Leadwork',
  'Free drone inspection',
  'General roofing enquiry',
] as const;

export const MARQUEE_FACTS = [
  'Advanced Roofing & Building',
  'Robert Strudwick · Sole trader',
  'Serving Woking and Guildford',
  'Checkatrade 10/10 rating',
  '132 Checkatrade reviews',
  'Checkatrade member since June 2020',
  'Roof repairs · Re-roofs · Chimneys · Leadwork',
  'Free drone inspections',
];

export function buildMailtoUrl(params: {
  subject?: string;
  body?: string;
}): string {
  const query = new URLSearchParams();
  if (params.subject) {
    query.set('subject', params.subject);
  }
  if (params.body) {
    query.set('body', params.body);
  }
  const qs = query.toString().replace(/\+/g, '%20');
  return qs ? `${SITE.mailtoBase}?${qs}` : SITE.mailtoBase;
}

export const PHOTOS = {
  rooftops: {
    src: '/src/assets/images/uk_rooftops_hero_1798653330870.jpg',
    alt: 'Traditional English brick suburban houses with pitched slate and terracotta clay roofs and chimney stacks',
    caption: 'Illustrative photo · Pitched slate and clay rooftops',
  },
  repairs: {
    src: '/src/assets/images/roof_repairs_work_1798653330084.jpg',
    alt: 'Close-up of gloved hands aligning a dark slate tile on a pitched residential roof',
    caption: 'Illustrative photo · Slate roof tile repair work',
  },
  reroof: {
    src: '/src/assets/images/reroof_battens_tiles_1798653330651.jpg',
    alt: 'Pitched roof replacement showing timber battens, breathable underlay membrane, and newly laid terracotta clay tiles',
    caption: 'Illustrative photo · Timber battens, underlay, and clay tiles',
  },
  chimney: {
    src: '/src/assets/images/brick_chimney_pots_1798653331558.jpg',
    alt: 'Weathered red-brick chimney stack with terracotta pots, flaunching, and stepped lead flashing on a slate roof',
    caption: 'Illustrative photo · Brick chimney stack, pots, and lead flashing',
  },
  leadwork: {
    src: '/src/assets/images/lead_flashing_valley_1798653331894.jpg',
    alt: 'Close-up of grey stepped lead flashing and a lead valley channel beside warm clay roof tiles',
    caption: 'Illustrative photo · Stepped lead flashing and valley channel',
  },
  drone: {
    src: '/src/assets/images/drone_roof_inspection_1798653332425.jpg',
    alt: 'Compact grey inspection drone hovering above a pitched slate and clay-tiled residential roof with brick chimney',
    caption: 'Illustrative photo · Aerial drone inspection of a residential roof',
  },
} as const;

