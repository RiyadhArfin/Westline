export interface LandscapeService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export const companyInfo = {
  name: 'WESTLINE PROPERTY MANAGEMENT LLC',
  shortName: 'WESTLINE',
  email: 'info@westlinepros.com',
  domain: 'westlinepros.com',
  address: '1050 W AVENUE J14, LANCASTER, CA 93534',
  cityStateZip: 'Lancaster, CA 93534',
  serviceRegion: 'Lancaster, Palmdale & Greater Antelope Valley',
  hours: 'Monday – Friday: 9:00 AM – 5:00 PM (Closed Weekends)',
  license: 'Licensed & Insured California Landscaping & Grounds Care',
  tagline: 'Reliable residential & commercial lawn care and grounds maintenance across Lancaster and the Antelope Valley.',
};

export const lawnCareServices: LandscapeService[] = [
  {
    id: 'lawn-mowing',
    title: 'Precision Mowing & Edging',
    tagline: 'Consistent weekly & bi-weekly turf care',
    description: 'Clean mowing, crisp sidewalk edging, and full clipping blow-off to keep residential and HOA lawns sharp.',
    highlights: ['Uniform cut height', 'Curb & walkway edging', 'Full hardscape blow-off', 'Green-waste haul away'],
  },
  {
    id: 'shrub-pruning',
    title: 'Hedge, Shrub & Tree Trimming',
    tagline: 'Healthy shaping and canopy clearance',
    description: 'Seasonal pruning for ornamental shrubs, privacy hedges, and low-hanging branches.',
    highlights: ['Ornamental shrub shaping', 'Deadwood removal', 'Walkway & roof clearance', 'Green-waste removal'],
  },
  {
    id: 'weed-fertilization',
    title: 'Weed Control & Fertilization',
    tagline: 'Proactive seasonal turf nutrition',
    description: 'Targeted pre-emergent and post-emergent weed control paired with balanced California lawn fertilization.',
    highlights: ['Pre-emergent barrier', 'Broadleaf weed treatment', 'Seasonal turf feeding', 'Bed weeding'],
  },
  {
    id: 'sod-mulch',
    title: 'Sod Installation & Mulching',
    tagline: 'Instant curb-appeal upgrades',
    description: 'Fresh drought-tolerant sod installation, soil prep, and protective wood mulch or bark ground cover.',
    highlights: ['Soil grading & prep', 'Fresh turf roll installation', 'Moisture-retaining mulch', 'Clean bed borders'],
  },
];

export const serviceAreas = [
  {
    name: 'Lancaster & Quartz Hill',
    areas: 'Lancaster • Quartz Hill • Westside • Eastside • Fox Field Corridor',
  },
  {
    name: 'Palmdale & Surrounding',
    areas: 'Palmdale • Rancho Vista • Anaverde • Leona Valley • Lake Los Angeles',
  },
  {
    name: 'High Desert Communities',
    areas: 'Rosamond • Littlerock • Pearblossom • Sun Village • Acton',
  },
  {
    name: 'Expanded Antelope Valley',
    areas: 'Mojave • Agua Dulce • Surrounding North LA & Kern County areas',
  },
];
