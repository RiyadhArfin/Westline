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
  tagline: 'Reliable residential & commercial landscaping, desert-smart xeriscaping, and property grounds care across Lancaster and the Antelope Valley.',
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
    highlights: ['Ornamental shrub shaping', 'Deadwood removal', 'Walkway & roof clearance', 'Debris cleanup'],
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

export const desertIrrigationServices: LandscapeService[] = [
  {
    id: 'irrigation-repair',
    title: 'Sprinkler & Drip Repair',
    tagline: 'Stop leaks and dry spots fast',
    description: 'Diagnostics and repair for broken sprinkler heads, drip emitters, valves, and smart irrigation timers.',
    highlights: ['Drip line & emitter replacement', 'Valve & manifold repair', 'Smart controller setup', 'Coverage calibration'],
  },
  {
    id: 'xeriscape-design',
    title: 'Desert-Smart Xeriscaping',
    tagline: 'Built for the Antelope Valley climate',
    description: 'Low-water, heat-resilient landscaping featuring native California plants, ornamental grasses, and rockscapes.',
    highlights: ['Drought-tolerant plantings', 'Decomposed granite & river rock', 'Water-bill reduction', 'Low-maintenance layouts'],
  },
  {
    id: 'turf-conversion',
    title: 'Lawn-to-Rock Conversions',
    tagline: 'Clean modern desert curb appeal',
    description: 'Complete grass removal, commercial-grade weed fabric installation, and decorative gravel finishing.',
    highlights: ['Sod & root removal', 'Heavy-duty weed barrier', 'Custom gravel & boulders', 'Drip-ready plant pockets'],
  },
  {
    id: 'hardscape-borders',
    title: 'Walkways & Landscape Borders',
    tagline: 'Defined lines and clean transitions',
    description: 'Paver paths, concrete curbing, and stone edging that keep gravel, mulch, and turf neatly separated.',
    highlights: ['Stepping stone pathways', 'Steel & stone edging', 'Planter bed framing', 'Drainage grading'],
  },
];

export const cleanupMakeReadyServices: string[] = [
  'Overgrown Yard & Lot Clearing',
  'Fire-Code Weed & Brush Abatement',
  'Tree Limb & Storm Debris Haul-Away',
  'Drip & Sprinkler System Checkups',
  'Front & Backyard Curb-Appeal Refresh',
  'Decorative Rock & Mulch Top-Ups',
  'Gutter & Hardscape Blow-Off',
  'Vacant & Rental Property Grounds Upkeep',
  'Move-In / Move-Out Exterior Make-Ready',
  'Before & After Photo Documentation',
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
