export type ProjectStatus = 'done' | 'ongoing' | 'upcoming';

export interface Testimonial {
  /** e.g. "Client testimonial", "Client story · at handover" */
  label: string;
  quote: string;
  clientName: string;
  /** e.g. "Independent house · Add location" */
  clientMeta: string;
  /** Initials shown in the avatar circle until a client photo is added */
  initials: string;
  /** Optional client photo path, e.g. '/images/clients/arun.jpg' */
  clientPhoto?: string;
  /** Show the star rating (completed projects) */
  stars?: boolean;
  /** Show the "Watch the video testimonial" pill (opens the video slot dialog) */
  video?: boolean;
}

export interface Project {
  status: ProjectStatus;
  title: string;
  /** e.g. "Residential · Add location" */
  meta: string;
  image: string;
  alt: string;
  /** Lightbox heading */
  photoTitle: string;
  /** Small chips under the title (completed / upcoming) */
  chips?: string[];
  /** Progress for ongoing projects */
  progress?: { stage: string; percent: number };
  testimonial: Testimonial;
}

/**
 * Work Done deck — one entry per building, testimonial attached.
 * To add a building: copy an entry, change the fields, drop its photo in
 * public/images/. Move a project upcoming → ongoing → done by changing
 * `status` (and swapping `chips` / `progress` / the testimonial).
 *
 * Photos and testimonials below are placeholders until real project
 * media is added.
 */
export const projects: Project[] = [
  {
    status: 'done',
    title: 'Independent House',
    meta: 'Residential · Add location',
    image: '/images/independent-house.jpg',
    alt: 'Completed modern two-storey independent house',
    photoTitle: 'Independent house — completed',
    chips: ['G + 1', 'Add area', 'Handed over'],
    testimonial: {
      label: 'Client testimonial',
      quote: '“Add the client’s words here — how the build went, the quality, and the handover experience.”',
      clientName: 'Client name',
      clientMeta: 'Independent house · Add location',
      initials: 'C1',
      stars: true,
      video: true,
    },
  },
  {
    status: 'done',
    title: 'Home Interiors',
    meta: 'Interiors · Add location',
    image: '/images/home-interiors.jpg',
    alt: 'Completed living room interior with wood panelling',
    photoTitle: 'Home interiors — completed',
    chips: ['Living + kitchen', 'Wardrobes', 'Handed over'],
    testimonial: {
      label: 'Client testimonial',
      quote: '“Add the interiors client’s quote here, with their photo beside their name.”',
      clientName: 'Client name',
      clientMeta: 'Home interiors · Add location',
      initials: 'C2',
      stars: true,
    },
  },
  {
    status: 'ongoing',
    title: 'Commercial Building',
    meta: 'Commercial · Add location',
    image: '/images/hero-construction.jpg',
    alt: 'Commercial building structure under construction with cranes',
    photoTitle: 'Commercial building — structure in progress',
    progress: { stage: 'Structure stage', percent: 65 },
    testimonial: {
      label: 'Client story · at handover',
      quote: '“This space is reserved for the client’s testimonial — attached here the day we hand over the keys.”',
      clientName: 'Client name',
      clientMeta: 'Commercial building · In progress',
      initials: 'C3',
    },
  },
  {
    status: 'ongoing',
    title: 'Residential Project',
    meta: 'Residential · Add location',
    image: '/images/slab-work.jpg',
    alt: 'Workers casting a concrete slab on an ongoing residential site',
    photoTitle: 'Residential project — slab work in progress',
    progress: { stage: 'Slab work', percent: 40 },
    testimonial: {
      label: 'Client story · at handover',
      quote: '“Stage-wise photo updates go to this client now — their words join this card at handover.”',
      clientName: 'Client name',
      clientMeta: 'Residential project · In progress',
      initials: 'C4',
    },
  },
  {
    status: 'upcoming',
    title: 'Office Building',
    meta: 'Commercial · Add location',
    image: '/images/commercial-building.webp',
    alt: 'Office building design for an upcoming project',
    photoTitle: 'Office building — upcoming',
    chips: ['Design finalised', 'Starting soon'],
    testimonial: {
      label: 'Client story · reserved',
      quote: '“A new story begins here soon — the client’s testimonial will be attached to this building.”',
      clientName: 'Client name',
      clientMeta: 'Office building · Starting soon',
      initials: 'C5',
    },
  },
  {
    status: 'upcoming',
    title: 'Modern Duplex',
    meta: 'Residential · Add location',
    image: '/images/modern-duplex.jpg',
    alt: 'Modern duplex home facade for an upcoming project',
    photoTitle: 'Modern duplex — upcoming',
    chips: ['Plan approval', 'Starting soon'],
    testimonial: {
      label: 'Client story · reserved',
      quote: '“Plan approval first, then the build — and this family’s testimonial attached right here.”',
      clientName: 'Client name',
      clientMeta: 'Modern duplex · Starting soon',
      initials: 'C6',
    },
  },
];

export const statusLabels: Record<ProjectStatus, string> = {
  done: 'Completed',
  ongoing: 'Ongoing',
  upcoming: 'Upcoming',
};
