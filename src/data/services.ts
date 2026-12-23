export interface Service {
  /** Filter key used by the service tabs */
  id: 'residential' | 'commercial' | 'interiors' | 'renovation';
  num: string;
  title: string;
  /** Value pre-filled in the quote form's service dropdown */
  quoteValue: string;
  image: string;
  alt: string;
  description: string;
  includes: string[];
  footnote: string;
}

export const services: Service[] = [
  {
    id: 'residential',
    num: '01',
    title: 'Residential Construction',
    quoteValue: 'Residential Construction',
    image: '/images/independent-house.jpg',
    alt: 'Modern two-storey independent house with landscaped entrance',
    description:
      'Independent houses, duplexes and villas built to your plan and budget — Vastu-aware layouts, approval drawings and structural design included.',
    includes: ['Plan & elevation design', 'RCC framed structure', 'Approvals support', 'Turnkey handover'],
    footnote: 'Homes built end to end',
  },
  {
    id: 'commercial',
    num: '02',
    title: 'Commercial Buildings',
    quoteValue: 'Commercial Building',
    image: '/images/commercial-building.webp',
    alt: 'Commercial office building under construction with glass facade',
    description:
      'Shops, offices, warehouses, clinics and mixed-use buildings engineered for load, parking, fire norms and future expansion.',
    includes: ['Structural design', 'Steel / RCC options', 'MEP & fire systems', 'Fast-track schedules'],
    footnote: 'Built for business',
  },
  {
    id: 'interiors',
    num: '03',
    title: 'Interiors & Fit-outs',
    quoteValue: 'Interiors',
    image: '/images/home-interiors.jpg',
    alt: 'Finished living room interior with wood panelling and marble flooring',
    description:
      'Modular kitchens, wardrobes, false ceilings, lighting and complete home or office interiors — designed in 3D before a single sheet is cut.',
    includes: ['3D design previews', 'Modular kitchen', 'Wardrobes & storage', 'Lighting & ceiling'],
    footnote: 'Design to finish',
  },
  {
    id: 'renovation',
    num: '04',
    title: 'Renovation & Repairs',
    quoteValue: 'Renovation',
    image: '/images/slab-work.jpg',
    alt: 'Workers guiding a concrete bucket on a building slab during construction',
    description:
      'Old-home makeovers, extra floors, waterproofing, crack and seepage repair, painting and structural strengthening — assessed by an engineer first.',
    includes: ['Structural assessment', 'Waterproofing', 'Floor addition', 'Painting & flooring'],
    footnote: 'Old home, new life',
  },
];
